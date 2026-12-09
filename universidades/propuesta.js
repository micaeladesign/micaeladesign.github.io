/* ============================================================
   PROPUESTA PARA UNIVERSIDADES

   La misma página se personaliza por carpeta (/universidades/palermo/) o con ?u= en la URL.
   Cada universidad tiene su nombre, sus citas públicas y una nota de fuente.
   Para sumar otra, copiá un bloque de UNIVERSIDADES y cambiá los datos.
   ============================================================ */


const UNIVERSIDADES = {

  // Versión genérica: citas de distintas universidades, sin nombrarlas
  generica: {
    nombre: null,
    asistente: "Asistente de alumnos",
    citas: [
      { texto: "Pagué la semana pasada y no me habilitan las materias, según ellos no les impacta el pago.", fuente: "Alumno, universidad privada" },
      { texto: "Hace 48 hs no puedo acceder al Canvas, ya agoté las vías de reclamo.", fuente: "Alumna, carrera a distancia, 2026" },
      { texto: "Cuando te responden (después de días) no es a lo que preguntaste.", fuente: "Alumno, reseña en Google Maps" }
    ],
    nota: "",
    // Dos tarjetas debajo de las métricas generales: la primera va resaltada
    datos: [
      { cifra: "60%", texto: "de las reseñas negativas de Google Maps hablan de atención y gestión: 110 de 182, leídas una por una en 10 universidades privadas." },
      { cifra: "10", texto: "sedes de universidades privadas relevadas en Google Maps" }
    ]
  },

  palermo: {
    nombre: "Universidad de Palermo",
    asistente: "Asistente Palermo",
    citas: [
      { texto: "Me quiero comunicar llamo me dejan en espera por 40 minutos, mandó WhatsApp no me contestan.", fuente: "Reseña negativa en Google Maps" },
      { texto: "Las tarifas cambian constantemente a costos más altos e inaccesibles y, además, nunca te notifican sobre los cambios.", fuente: "Reseña negativa en Google Maps" },
      { texto: "Ayer llamé 11 (once) veces y me contestaron solo una vez.", fuente: "Reseña negativa en Google Maps" }
    ],
    nota: "Reseñas públicas de Google Maps (sede Mario Bravo, 3,9 estrellas). Muestra: 43 reseñas negativas con experiencia de servicio.",
    datos: [
      { cifra: "10 de 43", texto: "reseñas negativas de Palermo en Google Maps hablan de aumentos de cuota y de cobros." },
      { cifra: "63%", texto: "de las reseñas negativas de Palermo en Google Maps hablan de atención y gestión: 27 de 43, leídas una por una." }
    ]
  },

  austral: {
    nombre: "Universidad Austral",
    asistente: "Asistente Austral",
    citas: [
      { texto: "Llamás por teléfono para hacer una consulta simple y no te atiende ni una máquina: directamente se corta la llamada.", fuente: "Reseña negativa en Google Maps" },
      { texto: "el numero de telefono esta de adorno", fuente: "Reseña negativa en Google Maps" },
      { texto: "Mandás mails y pasan los días sin respuesta de nadie.", fuente: "Reseña negativa en Google Maps" }
    ],
    nota: "Reseñas públicas de Google Maps (sede Buenos Aires, 4,4 estrellas). Muestra: 10 reseñas negativas con experiencia de servicio.",
    datos: [
      { cifra: "7 de 10", texto: "reseñas negativas de Austral en Google Maps cuentan teléfonos que nadie atiende o mails sin respuesta, aun con 4,4 estrellas de calificación." },
      { cifra: "80%", texto: "de las reseñas negativas de Austral en Google Maps hablan de atención y gestión: 8 de 10, leídas una por una." }
    ]
  },

  barcelo: {
    nombre: "Fundación Barceló",
    asistente: "Asistente Barceló",
    citas: [
      { texto: "Jamás me habilitaron el campus [...] y no me dan respuesta habiendo pagado 2 cuotas.", fuente: "Reseña de 1 estrella, sede Larrea" },
      { texto: "Publicidad engañosa y pésima atención administrativa.", fuente: "Reseña de 1 estrella, sede Larrea" },
      { texto: "No atienden el teléfono después de cursar 1 año, [...] pagando todos los meses la cuota que aumentó sin parar.", fuente: "Reseña de 1 estrella, sede Larrea" }
    ],
    nota: "Reseñas públicas de Google Maps (sede Larrea, 3,8 estrellas). Muestra: 25 reseñas negativas con experiencia de servicio.",
    datos: [
      { cifra: "6 de 25", texto: "reseñas negativas de Barceló en Google Maps cuentan teléfonos sin atender, mails sin respuesta o consultas que nadie resuelve." },
      { cifra: "60%", texto: "de las reseñas negativas de Barceló en Google Maps hablan de atención y gestión: 15 de 25, leídas una por una." }
    ]
  },

  usal: {
    nombre: "Universidad del Salvador",
    asistente: "Asistente USAL",
    citas: [
      { texto: "Administrativamente no te ayudan en nada, si uno no se comunica no sabe ni qué días cursa.", fuente: "Reseña de 1 estrella, Rectorado" },
      { texto: "Solicité plan de estudios [...] el año pasado, octubre 2023, hasta la fecha de hoy, abril 8 2024, no tengo respuesta.", fuente: "Reseña de 1 estrella, Rectorado" },
      { texto: "Yo soy la madre de dos alumnos que esperan hace un año el título. Solo respuestas dilatorias y mentiras.", fuente: "Reseña de 1 estrella, Rectorado" }
    ],
    nota: "Reseñas públicas de Google Maps (Rectorado, 3,6 estrellas). Muestra chica: 12 reseñas negativas con experiencia de servicio.",
    datos: [
      { cifra: "5 de 12", texto: "reseñas negativas de USAL en Google Maps cuentan que esperaron entre 6 meses y más de un año por un título, un plan de estudios o sus notas." },
      { cifra: "75%", texto: "de las reseñas negativas de USAL en Google Maps hablan de atención y gestión: 9 de 12, leídas una por una." }
    ]
  }

};


// La clave sale de la carpeta (la define cada página generada, ej. /universidades/palermo/) o de ?u= en la URL
const clave = window.UNIVERSIDAD || new URLSearchParams(location.search).get("u");
const uni = UNIVERSIDADES[clave] || UNIVERSIDADES.generica;


/* ---------- Personalización ---------- */

function personalizar() {

  if (uni.nombre) {
    document.title = `Asistente para alumnos de ${uni.nombre} — Propuesta de Micaela Cañal`;
    document.getElementById("hero-eyebrow").textContent = `Propuesta para ${uni.nombre}`;
    document.getElementById("quotes-title").textContent = `Lo que cuentan los alumnos de ${uni.nombre}`;

    const mail = document.getElementById("cta-mail");
    mail.href = `mailto:micaelacanal7@gmail.com?subject=${encodeURIComponent("Asistente para alumnos de " + uni.nombre)}`;
  }

  document.getElementById("phone-name").textContent = uni.asistente;
  document.getElementById("demo-name").textContent = uni.asistente;

  // Tarjetas de datos de Google Maps: la primera va resaltada
  document.getElementById("uni-data").innerHTML = uni.datos.map((d, i) => `
    <div class="stat${i === 0 ? " stat-accent" : ""}">
      <span class="stat-number">${d.cifra}</span>
      <span class="stat-label">${d.texto}</span>
    </div>`).join("");

  const contenedor = document.getElementById("quotes");

  uni.citas.forEach(cita => {
    const fig = document.createElement("figure");
    fig.className = "quote";

    const p = document.createElement("p");
    p.textContent = cita.texto;

    const pie = document.createElement("footer");
    pie.textContent = cita.fuente;

    fig.append(p, pie);
    contenedor.append(fig);
  });

  const nota = document.getElementById("quotes-note");
  nota.textContent = uni.nota;
  nota.hidden = !uni.nota;
}


/* ---------- Utilidades del chat ---------- */

const esperar = ms => new Promise(r => setTimeout(r, ms));
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

function burbuja(log, quien, html) {
  const div = document.createElement("div");
  div.className = `msg ${quien}`;
  div.innerHTML = html;
  log.append(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

async function escribiendo(log, ms) {
  const t = document.createElement("div");
  t.className = "typing";
  t.innerHTML = "<i></i><i></i><i></i>";
  log.append(t);
  log.scrollTop = log.scrollHeight;
  await esperar(sinMovimiento ? 0 : ms);
  t.remove();
}


/* ---------- Conversación del hero (en loop) ---------- */

const GUION_HERO = [
  ["user", "Hola, pagué la cuota ayer y no me deja inscribirme"],
  ["bot", "Hola, Sofía. Ya lo revisé: tu pago de la cuota 4 se acreditó hoy a las 9:12. <br><span class='tag'>Pago acreditado</span>"],
  ["bot", "La inscripción a finales cierra el viernes 20. ¿Te anoto en Derecho Civil II?"],
  ["user", "Sí, porfa"],
  ["bot", "Listo, quedaste inscripta. Te aviso por acá 48 horas antes de la mesa. <span class='tag'>Inscripción confirmada</span>"]
];

async function heroLoop() {
  const log = document.getElementById("hero-chat");

  while (true) {
    log.innerHTML = "";
    for (const [quien, texto] of GUION_HERO) {
      if (quien === "bot") await escribiendo(log, 1100);
      else await esperar(sinMovimiento ? 0 : 700);
      burbuja(log, quien, texto);
    }
    if (sinMovimiento) return;
    await esperar(5000);
  }
}


/* ---------- Demo interactiva ---------- */

const DEMO = {
  inicio: {
    bot: ["¡Hola! Soy el asistente virtual de la facu. Veo que sos alumna de Abogacía. ¿Cómo te ayudo?"],
    opciones: [
      ["¿Se acreditó mi pago?", "pago"],
      ["¿Cuándo me inscribo a finales?", "fechas"],
      ["Se cayó mi examen online", "examen"],
      ["¿Cómo va mi título?", "titulo"]
    ]
  },

  pago: {
    bot: [
      "Revisé tu cuenta. La cuota 4 ($ 185.400) se acreditó hoy a las 9:12. <br><span class='tag'>Al día</span>",
      "La próxima vence el 10 de enero. ¿Querés que te mande el cupón y un recordatorio 3 días antes?"
    ],
    opciones: [["Sí, mandame el recordatorio", "recordatorio"], ["Volver al inicio", "inicio"]]
  },

  recordatorio: {
    bot: ["Hecho. Te escribo el 7 de enero con el cupón y los medios de pago. <span class='tag'>Recordatorio activo</span>"],
    opciones: [["Volver al inicio", "inicio"]]
  },

  fechas: {
    bot: [
      "La inscripción a finales de diciembre cierra el viernes 20 a las 23:59.",
      "Según tu plan, podés rendir Derecho Civil II y Obligaciones. Ojo: Contratos todavía no, porque es correlativa de Obligaciones. ¿Te anoto?"
    ],
    opciones: [["Anotame en las dos", "anotar"], ["Volver al inicio", "inicio"]]
  },

  anotar: {
    bot: ["Listo, quedaste inscripta en Derecho Civil II (16/12) y Obligaciones (19/12). Te aviso 48 horas antes de cada mesa. <span class='tag'>Inscripción confirmada</span>"],
    opciones: [["Volver al inicio", "inicio"]]
  },

  examen: {
    bot: [
      "Lamento que te pase justo ahora. Registré el incidente: Parcial 2 de Obligaciones, hoy 10:42, error al iniciar sesión en la plataforma de examen. <span class='tag'>Caso #48213</span>",
      "Probá esto mientras tanto: cerrá otras pestañas, desactivá la VPN si usás una y volvé a entrar. ¿Funcionó?"
    ],
    opciones: [["Sí, ya pude entrar", "examen-ok"], ["No, sigue sin andar", "derivar"]]
  },

  "examen-ok": {
    bot: ["¡Bien! Dejé el caso registrado por si el tiempo perdido afecta tu nota. Mucha suerte."],
    opciones: [["Volver al inicio", "inicio"]]
  },

  derivar: {
    bot: [
      "Te paso con una persona de soporte técnico. Ya le mandé el caso #48213 con la hora y el error, así no tenés que contar todo de nuevo.",
      "Tiempo estimado de respuesta: 15 minutos. Tu docente ya fue avisado del incidente. <span class='tag'>Derivado con contexto</span>"
    ],
    opciones: [["Volver al inicio", "inicio"]]
  },

  titulo: {
    bot: [
      "Tu título está en la etapa 3 de 5: firma del rectorado. Lo iniciaste el 4 de septiembre.",
      "El plazo estimado para que esté listo es fines de febrero. Mientras tanto, podés descargar ya la constancia de título en trámite. ¿Te la mando?"
    ],
    opciones: [["Sí, mandámela", "constancia"], ["Volver al inicio", "inicio"]]
  },

  constancia: {
    bot: ["Te la mandé a tu mail institucional y te la dejo acá también: constancia-titulo-en-tramite.pdf <span class='tag'>Lista para descargar</span>"],
    opciones: [["Volver al inicio", "inicio"]]
  }
};


const demoLog = document.getElementById("demo-log");
const demoOpciones = document.getElementById("demo-opciones") || document.getElementById("demo-options");
let ocupado = false;

async function paso(nodo, textoUsuario) {
  if (ocupado) return;
  ocupado = true;
  demoOpciones.innerHTML = "";

  if (textoUsuario) {
    burbuja(demoLog, "user", textoUsuario);
    await esperar(sinMovimiento ? 0 : 300);
  }

  const n = DEMO[nodo];

  for (const texto of n.bot) {
    await escribiendo(demoLog, 800);
    burbuja(demoLog, "bot", texto);
  }

  n.opciones.forEach(([label, destino]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = label;
    b.addEventListener("click", () => paso(destino, label));
    demoOpciones.append(b);
  });

  ocupado = false;
}

document.getElementById("demo-reset").addEventListener("click", () => {
  if (ocupado) return;
  demoLog.innerHTML = "";
  paso("inicio");
});


/* ---------- Animación del gráfico al aparecer ---------- */

function animarGrafico() {
  const chart = document.querySelector(".chart");

  if (!("IntersectionObserver" in window)) {
    chart.classList.add("visible");
    return;
  }

  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        chart.classList.add("visible");
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });

  obs.observe(chart);
}


/* ---------- Arranque ---------- */

personalizar();
animarGrafico();
heroLoop();
paso("inicio");
