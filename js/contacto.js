// ===== CONFIGURACIÓN =====
// 1) Crea un formulario gratis en https://formspree.io (con tu correo de contacto)
// 2) Copia tu URL, por ejemplo: https://formspree.io/f/xabcdwyz
// 3) Pégala aquí reemplazando el texto de ejemplo.
const FORMSPREE_URL = "https://formspree.io/f/xjywnlza";
const WHATSAPP_NUMBER = "529333115363";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const submitBtn = form.querySelector(".btn-enviar-form");
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    status.style.cssText = "margin:12px 0 0;font-weight:600;text-align:center;";
    form.appendChild(status);

    const setStatus = (msg, ok) => {
        status.textContent = msg;
        status.style.color = ok ? "#1a7f37" : "#e60000";
    };

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const nombre = data.get("nombre") || "";
        const correo = data.get("correo") || "";
        const telefono = data.get("telefono") || "";
        const ciudad = data.get("ciudad") || "";
        const interes = data.get("interes") || "";

        // Campos extra que entiende Formspree
        data.append("_subject", "Nuevo contacto desde la web - Santa Fe Alarmas");
        data.append("_replyto", correo);

        // Si todavía no configuras Formspree, se abre WhatsApp con los datos ya escritos
        if (FORMSPREE_URL.includes("TU_CODIGO")) {
            console.warn("Formspree no configurado: revisa FORMSPREE_URL en js/contacto.js");
            const texto = `Hola, soy ${nombre}. Me interesa: ${interes}. Ciudad: ${ciudad}. Teléfono: ${telefono}. Correo: ${correo}`;
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank");
            setStatus("Abrimos WhatsApp para enviar tu solicitud.", true);
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando...";
        setStatus("", true);

        try {
            const res = await fetch(FORMSPREE_URL, {
                method: "POST",
                body: data,
                headers: { Accept: "application/json" }
            });
            if (res.ok) {
                form.reset();
                setStatus("¡Gracias! Recibimos tu solicitud y un asesor te contactará pronto.", true);
            } else {
                const json = await res.json().catch(() => ({}));
                const msg = json.errors
                    ? json.errors.map(err => err.message).join(", ")
                    : "No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.";
                setStatus(msg, false);
            }
        } catch (err) {
            setStatus("Sin conexión con el servidor. Intenta de nuevo o escríbenos por WhatsApp.", false);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Enviar";
        }
    });
});
