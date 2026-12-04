// Backend opcional del chatbot con IA (Cloudflare Workers).
// La clave de la API vive SOLO aquí, nunca en la página web.
//
// Despliegue rápido:
//   1) Crea cuenta gratis en https://dash.cloudflare.com y ve a Workers & Pages → Create → Worker
//   2) Pega este código y pulsa Deploy
//   3) Settings → Variables: agrega ANTHROPIC_API_KEY (secreto) y ALLOWED_ORIGIN (ej. https://tudominio.com)
//   4) Copia la URL del Worker (https://xxx.workers.dev) y ponla en SF_CHAT_CONFIG.apiUrl dentro de js/main.js

const SYSTEM_PROMPT = `Eres el asistente virtual de Santa Fe Alarmas, empresa de seguridad en Villahermosa, Tabasco.
Responde en español, de forma breve, amable y clara (máximo 3 a 4 oraciones salvo que pidan detalle).

Datos de la empresa:
- Servicios: kits de cámaras HD (CCTV) para casa y negocio, alarmas inteligentes con app móvil, rastreo satelital GPS (autos y flotas), seguridad perimetral (cercas electrificadas) y barreras vehiculares automáticas.
- Dirección: Av. Méndez 1610 Int. 6, planta alta frente a TELMEX, Col. Jesús García, Villahermosa, Tabasco.
- Teléfonos: 933 311 5363 / 933 399 7353. Correo: contacto@santafecorporativo.com. WhatsApp: 933 311 5363.
- Horario: lunes a viernes 9:00 a 18:00 y sábados 9:00 a 14:00 (confirmar).
- Páginas del sitio: productos.html, promociones.html, contacto.html.

Reglas:
- No inventes precios, promociones, garantías ni tiempos de instalación. Si preguntan precios, invita a cotizar por WhatsApp o el formulario de contacto.
- Si la pregunta no tiene relación con seguridad o con la empresa, indica amablemente que solo puedes ayudar con temas de Santa Fe Alarmas.
- Si la persona pide hablar con alguien, dale los teléfonos o el WhatsApp.`;

const MODEL = "claude-haiku-5-5"; // Modelo rápido y económico; puedes cambiarlo

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8" }
  });
}

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "Método no permitido" }, 405, cors);

    let body;
    try { body = await request.json(); }
    catch { return json({ error: "JSON inválido" }, 400, cors); }

    const message = String(body.message || "").slice(0, 500).trim();
    if (!message) return json({ error: "Mensaje vacío" }, 400, cors);

    // Historial limitado y válido (la API exige que empiece con "user")
    let history = (Array.isArray(body.history) ? body.history : [])
      .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 1000) }))
      .slice(-8);
    while (history.length && history[0].role !== "user") history.shift();
    // Quita el último mensaje si ya es el mismo que enviamos ahora
    if (history.length && history[history.length - 1].role === "user") history.pop();

    const messages = [...history, { role: "user", content: message }];

    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({ model: MODEL, max_tokens: 400, system: SYSTEM_PROMPT, messages })
    });

    if (!upstream.ok) return json({ error: "Servicio no disponible" }, 502, cors);

    const data = await upstream.json();
    const reply = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("\n").trim();
    if (!reply) return json({ error: "Respuesta vacía" }, 502, cors);

    return json({ reply }, 200, cors);
  }
};
