document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA DEL CARRUSEL AUTOMÁTICO DE PROMOCIONES ---
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsContainer = document.getElementById('carousel-dots');
    let currentIndex = 0;
    let slideInterval;

    if (dotsContainer && slides.length > 0) {
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `indicator-dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetTimer();
            });
            dotsContainer.appendChild(dot);
        });
    }

    function showSlide(index) {
        const dots = document.querySelectorAll('.indicator-dot');
        if (slides.length === 0) return;

        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        currentIndex = (index + slides.length) % slides.length;
        slides[currentIndex].classList.add('active');
        if (dots[currentIndex]) dots[currentIndex].classList.add('active');
    }

    function nextSlide() { showSlide(currentIndex + 1); }
    function prevSlide() { showSlide(currentIndex - 1); }
    function goToSlide(index) { showSlide(index); }

    function startTimer() { slideInterval = setInterval(nextSlide, 6000); }
    function resetTimer() { clearInterval(slideInterval); startTimer(); }

    const nextBtn = document.getElementById('next-slide');
    const prevBtn = document.getElementById('prev-slide');
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

    if (slides.length > 1) {
        startTimer();
    }

    // --- CARGAR MODELOS DINÁMICOS EN DETALLE.HTML ---
    const urlParams = new URLSearchParams(window.location.search);
    const catKey = urlParams.get('cat');
    if (catKey) {
        renderCategoryDetail(catKey);
    }
});

const categoryProductsData = {
    cctv: {
        title: "Kit de Cámaras (CCTV)",
        items: [
            {
                name: "Kit de Cámaras HD Residencial 4 Canales",
                desc: "Sistema de circuito cerrado con visualización en tiempo real desde tu celular y visión nocturna.",
                image: "images/camara1.jpg",
                whatsappText: "Hola, me interesa cotizar el Kit de Cámaras HD Residencial 4 Canales"
            },
            {
                name: "Kit de Videovigilancia 2MP ColorVu",
                desc: "Cámaras con visión a todo color incluso de noche, micrófono integrado y detección inteligente.",
                image: "images/camara2.jpg",
                whatsappText: "Hola, me interesa cotizar el Kit de Videovigilancia 2MP ColorVu"
            },
            {
                name: "Cámara PTZ IP de Vigilancia Pro 360°",
                desc: "Movimiento motorizado de 360 grados, zoom óptico avanzado y alta resistencia a exteriores.",
                image: "images/camara3.jpg",
                whatsappText: "Hola, me interesa cotizar la Cámara PTZ IP de Vigilancia Pro"
            }
        ]
    },
    alarmas: {
        title: "Alarmas Inteligentes",
        items: [
            {
                name: "Kit de Alarma AX PRO Hikvision",
                desc: "Seguridad avanzada con comunicación inalámbrica estable, detectores PIR y app móvil.",
                image: "images/alarma1.jpg",
                whatsappText: "Hola, me interesa cotizar el Kit de Alarma AX PRO Hikvision"
            },
            {
                name: "Alarma Antirrobo Residencial Básica",
                desc: "Sensores de apertura de puerta/ventana y sirena de alta potencia con batería de respaldo.",
                image: "images/alarma2.jpg",
                whatsappText: "Hola, me interesa cotizar la Alarma Antirrobo Residencial Básica"
            }
        ]
    },
    gps: {
        title: "Rastreo Satelital (GPS)",
        items: [
            {
                name: "GPS Vehicular para Autos Particulares",
                desc: "Localización en tiempo real, apagado de motor desde la app y alertas de movimiento.",
                image: "images/gps1.jpg",
                whatsappText: "Hola, me interesa cotizar el GPS Vehicular para Autos Particulares"
            },
            {
                name: "Rastreo Satelital para Flotas de Transporte",
                desc: "Plataforma web profesional para control de rutas, consumo de combustible y reportes detallados.",
                image: "images/gps2.jpg",
                whatsappText: "Hola, me interesa cotizar el Rastreo Satelital para Flotas"
            }
        ]
    },
    perimetral: {
        title: "Sistema de Seguridad Perimetral",
        items: [
            {
                name: "Cercas Electrificadas Residenciales",
                desc: "Alto voltaje disuasivo con respaldo de batería y alarma inmediata ante cortes o intrusión.",
                image: "images/perimetral1.jpg",
                whatsappText: "Hola, me interesa cotizar Cercas Electrificadas Perimetrales"
            }
        ]
    },
    barreras: {
        title: "Barreras Vehiculares",
        items: [
            {
                name: "Pluma Vehicular Automática Pro",
                desc: "Barrera automática de alta velocidad para control de acceso vehicular en fraccionamientos y estacionamientos.",
                image: "images/barrera1.jpg",
                whatsappText: "Hola, me interesa cotizar Barreras Vehiculares Automáticas"
            }
        ]
    }
};

function renderCategoryDetail(categoryKey) {
    const titleEl = document.getElementById('category-page-title');
    const gridEl = document.getElementById('full-page-grid');
    const data = categoryProductsData[categoryKey];

    if (!data || !titleEl || !gridEl) return;

    titleEl.textContent = data.title;
    gridEl.innerHTML = '';

    data.items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'subproduct-card';
        card.innerHTML = `
            <div class="subproduct-img" style="background-image: url('${item.image}'), url('https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80');"></div>
            <div class="subproduct-body">
                <h4>${item.name}</h4>
                <p>${item.desc}</p>
                <a href="https://wa.me/529333115363?text=${encodeURIComponent(item.whatsappText)}" target="_blank" class="btn-cotizar-item">
                    <i class="fa-brands fa-whatsapp"></i> Cotizar por WhatsApp
                </a>
            </div>
        `;
        gridEl.appendChild(card);
    });
}

// ===================== CHATBOT =====================
const SF_CHAT_CONFIG = {
    // Déjalo vacío ("") para usar el asistente local (sin IA).
    // Cuando tengas el backend de backend/chat-worker.js, pon aquí su URL.
    apiUrl: "",
    whatsapp: "529333115363",
    horario: "Lunes a viernes de 9:00 a. m. a 6:00 p. m. y sábados de 9:00 a. m. a 2:00 p. m." // VERIFICA que sea el horario real
};

// Cada intención tiene palabras clave y respuesta. Gana la que coincida con más palabras.
const SF_INTENTS = [
    { id: "saludo", keys: ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "saludos", "hey"],
      respuesta: "¡Hola! Soy el asistente virtual de Santa Fe Alarmas. Puedo ayudarte con servicios, promociones, horarios, ubicación o cotizaciones. ¿Qué necesitas?" },
    { id: "gracias", keys: ["gracias", "muchas gracias", "te agradezco"],
      respuesta: "¡Con gusto! ¿Hay algo más en lo que pueda ayudarte?" },
    { id: "despedida", keys: ["adios", "hasta luego", "bye", "nos vemos", "chao"],
      respuesta: "¡Hasta pronto! Si necesitas algo más, aquí estaré." },
    { id: "horario", keys: ["horario", "horarios", "hora", "abren", "cierran", "atienden", "abierto", "sabado", "domingo"],
      respuesta: () => `Nuestro horario de atención es: ${SF_CHAT_CONFIG.horario}` },
    { id: "promociones", keys: ["promocion", "promociones", "oferta", "ofertas", "descuento", "rebaja", "promo"],
      respuesta: "Puedes revisar nuestras promociones actuales en la sección de Promociones.",
      links: [{ label: "Ver promociones", href: "promociones.html" }] },
    { id: "camaras", keys: ["camara", "camaras", "cctv", "videovigilancia", "video", "grabar", "grabacion"],
      respuesta: "Tenemos kits de cámaras HD para casa y negocio, con visualización desde tu celular y visión nocturna. ¿Buscas un kit de 4 canales o una cámara PTZ 360°?",
      links: [{ label: "Ver cámaras", href: "productos.html" }] },
    { id: "alarmas", keys: ["alarma", "alarmas", "sirena", "sensor", "sensores", "intrusion", "robo", "antirrobo"],
      respuesta: "Ofrecemos alarmas inteligentes con detectores de movimiento, sensores de puertas y ventanas, y control desde app móvil. ¿Es para casa o para negocio?",
      links: [{ label: "Ver alarmas", href: "productos.html" }] },
    { id: "gps", keys: ["gps", "rastreo", "rastrear", "satelital", "vehiculo", "vehiculos", "auto", "carro", "flota", "flotilla", "ubicar", "localizar"],
      respuesta: "Tenemos rastreo satelital GPS para autos particulares y para flotas de transporte, con ubicación en tiempo real y alertas. ¿Es para un auto o para una flota?",
      links: [{ label: "Ver GPS", href: "productos.html" }] },
    { id: "perimetral", keys: ["perimetral", "cerca", "cercas", "electrificad", "electrica", "barda", "bardas", "malla"],
      respuesta: "Contamos con cercas electrificadas residenciales, con alarma inmediata ante intrusión o cortes de energía.",
      links: [{ label: "Ver perimetral", href: "productos.html" }] },
    { id: "barreras", keys: ["barrera", "barreras", "pluma", "estacionamiento", "fraccionamiento", "acceso vehicular", "portón", "porton"],
      respuesta: "Instalamos barreras vehiculares automáticas para fraccionamientos y estacionamientos.",
      links: [{ label: "Ver barreras", href: "productos.html" }] },
    { id: "servicios", keys: ["servicio", "servicios", "ofrecen", "venden", "tienen", "productos", "producto", "catalogo", "que hacen"],
      respuesta: "Ofrecemos: kits de cámaras HD (CCTV), alarmas inteligentes, rastreo satelital GPS, seguridad perimetral y barreras vehiculares. ¿Cuál te interesa?",
      links: [{ label: "Ver productos", href: "productos.html" }] },
    { id: "cotizar", keys: ["cotizar", "cotizacion", "cotiza", "precio", "precios", "costo", "costos", "cuanto cuesta", "cuanto cuestan", "presupuesto", "instalacion", "instalar"],
      respuesta: "Con gusto te damos una cotización. Escríbenos por WhatsApp indicando qué deseas proteger y tu ciudad, o llena el formulario de contacto.",
      links: [{ label: "Cotizar por WhatsApp", href: () => `https://wa.me/${SF_CHAT_CONFIG.whatsapp}?text=${encodeURIComponent("Hola, deseo una cotización.")}`, externo: true },
              { label: "Formulario de contacto", href: "contacto.html" }] },
    { id: "ubicacion", keys: ["ubicacion", "ubicados", "donde", "direccion", "llegar", "mapa", "oficina", "dirigen", "domicilio"],
      respuesta: "Estamos en Av. Méndez 1610 Int. 6, planta alta frente a TELMEX, Col. Jesús García, Villahermosa, Tabasco.",
      links: [{ label: "Ver mapa", href: "contacto.html" }] },
    { id: "contacto", keys: ["telefono", "telefonos", "llamar", "numero", "marcar", "correo", "email", "contacto", "whatsapp", "asesor", "humano", "persona", "comunicar"],
      respuesta: "Puedes comunicarte con nosotros al 933 311 5363 / 933 399 7353, a contacto@santafecorporativo.com o por WhatsApp.",
      links: [{ label: "Escribir por WhatsApp", href: () => `https://wa.me/${SF_CHAT_CONFIG.whatsapp}`, externo: true }] }
];

// Normaliza: minúsculas, sin acentos, sin signos
function sfNormalizar(texto) {
    return texto.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9ñ\s]/g, " ")
        .replace(/\s+/g, " ").trim();
}

// Busca palabras clave como palabra completa, aceptando plural simple (camara/camaras)
function sfCoincide(texto, clave) {
    const k = sfNormalizar(clave);
    const re = new RegExp(`(^| )${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(s|es)?( |$)`);
    return re.test(texto);
}

function sfRespuestaLocal(textoUsuario) {
    const texto = sfNormalizar(textoUsuario);
    let mejor = null, mejorPuntaje = 0;

    SF_INTENTS.forEach(intent => {
        const puntaje = intent.keys.reduce((n, k) => n + (sfCoincide(texto, k) ? k.split(" ").length : 0), 0); // frases largas pesan más
        if (puntaje > mejorPuntaje) { mejor = intent; mejorPuntaje = puntaje; }
    });

    if (!mejor) {
        return {
            texto: "No estoy seguro de haber entendido. Puedo ayudarte con servicios, promociones, horarios, ubicación o cotizaciones. ¿Qué te gustaría saber?",
            links: [{ label: "Hablar con un asesor", href: () => `https://wa.me/${SF_CHAT_CONFIG.whatsapp}`, externo: true }]
        };
    }
    const respuesta = typeof mejor.respuesta === "function" ? mejor.respuesta() : mejor.respuesta;
    return { texto: respuesta, links: mejor.links || [] };
}

// Llamada opcional al backend con IA. Si falla, se usa la respuesta local.
async function sfRespuestaIA(mensaje, historial) {
    const res = await fetch(SF_CHAT_CONFIG.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: mensaje, history: historial.slice(-8) })
    });
    if (!res.ok) throw new Error("Error del servidor");
    const data = await res.json();
    if (!data.reply) throw new Error("Respuesta vacía");
    return { texto: data.reply, links: [{ label: "Escribir por WhatsApp", href: () => `https://wa.me/${SF_CHAT_CONFIG.whatsapp}`, externo: true }] };
}

document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("sfChatbotToggle");
    const closeBtn = document.getElementById("sfChatbotClose");
    const chatWindow = document.getElementById("sfChatbotWindow");
    const messagesBox = document.getElementById("sfChatbotMessages");
    const quickReplies = document.getElementById("sfChatbotQuickReplies");
    const chatForm = document.getElementById("sfChatbotForm");
    const chatInput = document.getElementById("sfChatbotInput");

    if (!toggleBtn || !chatWindow || !messagesBox) return;

    const historial = []; // { role: "user" | "assistant", content }

    function agregarMensaje(texto, tipo, links = []) {
        const div = document.createElement("div");
        div.className = `sf-msg ${tipo}`;
        div.textContent = texto;
        links.forEach(l => {
            const a = document.createElement("a");
            a.className = "sf-chat-link";
            a.textContent = l.label;
            a.href = typeof l.href === "function" ? l.href() : l.href;
            if (l.externo) { a.target = "_blank"; a.rel = "noopener"; }
            div.appendChild(document.createElement("br"));
            div.appendChild(a);
        });
        messagesBox.appendChild(div);
        messagesBox.scrollTop = messagesBox.scrollHeight;
        return div;
    }

    function mostrarEscribiendo() {
        const div = agregarMensaje("Escribiendo…", "bot");
        div.classList.add("sf-typing");
        return div;
    }

    async function responder(textoUsuario) {
        agregarMensaje(textoUsuario, "user");
        historial.push({ role: "user", content: textoUsuario });

        const indicador = mostrarEscribiendo();
        let resp = null;

        if (SF_CHAT_CONFIG.apiUrl) {
            try { resp = await sfRespuestaIA(textoUsuario, historial); } catch (e) { resp = null; }
        }
        if (!resp) resp = sfRespuestaLocal(textoUsuario);

        indicador.remove();
        agregarMensaje(resp.texto, "bot", resp.links);
        historial.push({ role: "assistant", content: resp.texto });
    }

    // Mensaje inicial
    agregarMensaje("¡Hola! Soy el asistente virtual de Santa Fe Alarmas. ¿En qué te puedo ayudar hoy?", "bot");

    toggleBtn.addEventListener("click", () => {
        chatWindow.classList.toggle("open");
        if (chatWindow.classList.contains("open")) chatInput.focus();
    });

    closeBtn.addEventListener("click", () => chatWindow.classList.remove("open"));

    if (quickReplies) {
        quickReplies.addEventListener("click", (e) => {
            const btn = e.target.closest("button");
            if (!btn) return;
            responder(btn.textContent.trim());
        });
    }

    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const texto = chatInput.value.trim();
            if (!texto) return;
            chatInput.value = "";
            responder(texto);
        });
    }
});

// --- CONTROLES DE PLAY/PAUSA Y AUDIO EN TARJETAS REEL ---
    const reelCards = document.querySelectorAll('.reel-product-card');
    reelCards.forEach((card) => {
        const video = card.querySelector('.sf-reel-video');
        const playBtn = card.querySelector('.reel-play-btn');
        const muteBtn = card.querySelector('.reel-mute-btn');

        if (!video) return;

        if (playBtn) {
            playBtn.addEventListener('click', () => {
                const icon = playBtn.querySelector('i');
                if (video.paused) {
                    video.play();
                    if (icon) icon.className = 'fa-solid fa-pause';
                } else {
                    video.pause();
                    if (icon) icon.className = 'fa-solid fa-play';
                }
            });
        }

        if (muteBtn) {
            muteBtn.addEventListener('click', () => {
                const icon = muteBtn.querySelector('i');
                video.muted = !video.muted;
                if (icon) {
                    icon.className = video.muted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
                }
            });
        }
    });

    // --- FILTROS DE PROMOCIONES ---
    const filterButtons = document.querySelectorAll('#sfPromoFilters .sf-filter-btn');
    const promoCards = document.querySelectorAll('#sfPromoGrid .sf-promo-card');

    if (filterButtons.length && promoCards.length) {
        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const selected = btn.getAttribute('data-filter');

                filterButtons.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');

                promoCards.forEach((card) => {
                    const cat = card.getAttribute('data-category');
                    if (selected === 'all' || cat === selected) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    (function () {
    const header = document.querySelector('header');
    if (!header) return;

    const toggleHeaderScroll = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', toggleHeaderScroll, { passive: true });
    toggleHeaderScroll();
})();

(function () {
    const overlay = document.getElementById('sf-legal-modal');
    const titleEl = document.getElementById('sf-legal-title');
    const bodyEl = document.getElementById('sf-legal-body');
    const closeBtn = document.getElementById('sf-legal-close');
    const acceptBtn = document.getElementById('sf-legal-accept');
    const triggers = document.querySelectorAll('[data-legal-modal]');

    if (!overlay || !triggers.length) return;

    const legalDocs = {
        privacidad: {
            title: 'Aviso de Privacidad Integral',
            html: `
                <p><strong>Santa Fe Sistemas de Seguridad (“Santa Fe Alarmas”)</strong>, con domicilio en Av. Gregorio Méndez Magaña #1610 Int. 6 Planta Alta, Col. Jesús García, C.P. 86040, Villahermosa, Tabasco, es responsable del tratamiento y protección de los datos personales que nos proporcione.</p>
                <h4>1. Datos personales que recabamos</h4>
                <p>A través de nuestro sitio web, asistente virtual (Chatbot 24/7), líneas telefónicas o canal directo de WhatsApp, podremos solicitar únicamente datos de contacto básicos como nombre, número telefónico, correo electrónico y ubicación aproximada de instalación.</p>
                <h4>2. Finalidad del tratamiento</h4>
                <p>Sus datos se utilizan exclusivamente para elaborar cotizaciones personalizadas de sistemas de videovigilancia (CCTV), alarmas, rastreo GPS o radiocomunicación, agendar visitas técnicas y dar seguimiento comercial o de mantenimiento.</p>
                <h4>3. Protección y Derechos ARCO</h4>
                <p>No vendemos ni transferimos sus datos personales a terceros con fines publicitarios. Usted puede solicitar el acceso, rectificación, cancelación u oposición (Derechos ARCO) enviando un correo a <strong>contacto@santafecorporativo.com</strong> o comunicándose al <strong>933 311 5363</strong>.</p>
            `
        },
        terminos: {
            title: 'Términos y Condiciones de Uso',
            html: `
                <p>El acceso y navegación en el sitio web institucional de <strong>Santa Fe Alarmas</strong> se rige por los siguientes términos y condiciones:</p>
                <h4>1. Carácter informativo y cotizaciones</h4>
                <p>Los precios, paquetes promocionales y especificaciones técnicas mostrados en esta plataforma tienen carácter informativo y comercial. Las cotizaciones definitivas y tiempos de instalación se confirman directamente con un asesor de la empresa según las condiciones del inmueble o unidad vehicular.</p>
                <h4>2. Propiedad intelectual</h4>
                <p>Los logotipos, fotografías, videos demostrativos, textos y elementos gráficos pertenecen a Santa Fe Sistemas de Seguridad o se utilizan con autorización de sus respectivos fabricantes, quedando prohibida su reproducción no autorizada.</p>
                <h4>3. Contacto oficial</h4>
                <p>Para aclaraciones sobre garantías, cobertura en Tabasco o condiciones de servicio, contáctenos en <strong>contacto@santafecorporativo.com</strong> o en nuestras oficinas ubicadas frente a Telmex, Col. Jesús García, Villahermosa, Tabasco.</p>
            `
        }
    };

    const openModal = (type) => {
        const doc = legalDocs[type];
        if (!doc) return;
        titleEl.textContent = doc.title;
        bodyEl.innerHTML = doc.html;
        bodyEl.scrollTop = 0;
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
    };

    triggers.forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.dataset.legalModal));
    });

    closeBtn.addEventListener('click', closeModal);
    acceptBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
    });
})();