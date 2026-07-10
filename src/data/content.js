// Todo el copy y contenido editable de la landing vive aquí.
// Cambia textos, cifras o enlaces sin tocar los componentes.

export const BOOKING_URL = "#reserva"; // sustituye por tu enlace real (Calendly, TidyCal, etc.)

export const nav = {
  brand: "Automatiza360",
  links: [
    { label: "Beneficios", href: "#beneficios" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Casos de uso", href: "#casos-de-uso" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: "Reserva tu llamada",
};

export const hero = {
  eyebrow: "Automatización + IA para negocios que quieren escalar",
  titleStart: "Vende más, responde más rápido y deja de perder tiempo en",
  titleHighlight: "tareas repetitivas",
  subtitle:
    "Automatiza360 conecta tus herramientas y crea agentes de IA que captan, califican y dan seguimiento a tus clientes por ti, sin contratar más personal.",
  ctaPrimary: "Reserva una llamada",
  ctaSecondary: "Ver cómo funciona",
  trustLine: "Diagnóstico gratuito · Sin compromiso · 30 minutos",
};

export const flow = {
  eyebrow: "Así trabaja tu negocio con Automatiza360",
  nodes: [
    { label: "Nuevo lead", detail: "Formulario, WhatsApp o anuncio", icon: "spark" },
    { label: "Agente IA califica", detail: "Analiza intención y prioridad", icon: "brain" },
    { label: "Seguimiento automático", detail: "WhatsApp, email y recordatorios", icon: "message" },
    { label: "Reunión agendada", detail: "Directo en tu calendario", icon: "calendar" },
  ],
  metricBadge: { value: "+42%", label: "más respuestas en menos de 5 minutos" },
};

export const trustMetrics = [
  { value: "+120h", label: "ahorradas al mes en tareas repetitivas" },
  { value: "+35%", label: "más leads convertidos en clientes" },
  { value: "24/7", label: "atención y seguimiento automatizado" },
  { value: "<48h", label: "para tener tu primera automatización activa" },
];

export const problems = {
  eyebrow: "El día a día sin automatización",
  title: "¿Te suena familiar?",
  subtitle:
    "La mayoría de negocios no pierden ventas por falta de demanda, sino por procesos que no llegan a tiempo.",
  items: [
    {
      icon: "clock",
      title: "Pierdes leads porque nadie responde a tiempo",
      description: "Cada minuto de retraso reduce la probabilidad de cerrar una venta.",
    },
    {
      icon: "repeat",
      title: "Tu equipo hace a mano tareas que podrían automatizarse",
      description: "Copiar datos, escribir el mismo mensaje o mover leads de una hoja a otra.",
    },
    {
      icon: "eye",
      title: "No sabes en qué fase está cada cliente",
      description: "Sin visibilidad clara, el seguimiento comercial depende de la memoria de alguien.",
    },
    {
      icon: "chat",
      title: "Respondes lo mismo una y otra vez",
      description: "Las mismas preguntas por WhatsApp o email, todos los días, a todas horas.",
    },
    {
      icon: "link",
      title: "Tus herramientas no están conectadas",
      description: "CRM, formularios, calendario y email funcionan por separado, no como un sistema.",
    },
    {
      icon: "team",
      title: "Crecer significa contratar más gente",
      description: "En lugar de ser más eficientes con lo que ya tienes.",
    },
  ],
};

export const benefits = {
  eyebrow: "Lo que cambia con Automatiza360",
  title: "Resultados de negocio, no tecnología por tecnología",
  subtitle: "Cada automatización que implementamos está pensada para un objetivo concreto: vender más u operar con menos fricción.",
  items: [
    {
      icon: "bolt",
      title: "Menos tareas manuales",
      description: "Libera a tu equipo del trabajo repetitivo para que se enfoque en lo que mueve el negocio.",
    },
    {
      icon: "clock",
      title: "Respuesta inmediata",
      description: "Tus clientes reciben respuesta en segundos, no en horas, sin que nadie esté detrás del teléfono.",
    },
    {
      icon: "target",
      title: "Mejor seguimiento comercial",
      description: "Ningún lead se queda sin seguimiento: tus agentes de IA lo hacen por ti.",
    },
    {
      icon: "spark",
      title: "Captación y ventas automatizadas",
      description: "Desde el primer contacto hasta el cierre, con procesos que trabajan solos.",
    },
    {
      icon: "link",
      title: "Herramientas conectadas",
      description: "WhatsApp, email, CRM, calendario y bases de datos funcionando como un solo sistema.",
    },
    {
      icon: "growth",
      title: "Crece sin contratar más",
      description: "Haz más con el mismo equipo gracias a procesos que escalan solos.",
    },
  ],
};

export const steps = {
  eyebrow: "Cómo funciona",
  title: "De la primera llamada a tu automatización activa",
  subtitle: "Un proceso simple, sin fricción técnica de tu parte.",
  items: [
    {
      number: "01",
      title: "Diagnóstico gratuito",
      description:
        "Analizamos tu negocio y detectamos cuellos de botella, tareas repetitivas y oportunidades de automatización con IA.",
    },
    {
      number: "02",
      title: "Diseño a medida",
      description:
        "Diseñamos el flujo de automatización e IA adaptado a tus herramientas, tu equipo y tu forma de vender.",
    },
    {
      number: "03",
      title: "Implementación y optimización",
      description:
        "Lo ponemos en marcha, medimos resultados y lo ajustamos para que siga mejorando con el tiempo.",
    },
  ],
};

export const useCases = {
  eyebrow: "Casos de uso",
  title: "Automatizaciones que ya están funcionando en negocios como el tuyo",
  subtitle: "Cada caso se adapta a tus herramientas y a la forma en la que ya trabajas.",
  items: [
    { icon: "spark", title: "Captación automática de leads", description: "Desde formularios, anuncios o landing pages directo a tu sistema." },
    { icon: "message", title: "Seguimiento por email o WhatsApp", description: "Secuencias automáticas que mantienen la conversación viva." },
    { icon: "calendar", title: "Agendado automático de reuniones", description: "Tu prospecto reserva hueco directo en tu calendario, sin idas y vueltas." },
    { icon: "brain", title: "Clasificación de leads con IA", description: "Prioriza automáticamente a quién contactar primero." },
    { icon: "chat", title: "Atención al cliente automatizada", description: "Responde dudas frecuentes al instante, 24/7." },
    { icon: "invoice", title: "Presupuestos y recordatorios automáticos", description: "Envíos y seguimientos sin que nadie tenga que acordarse." },
    { icon: "link", title: "Sincronización entre CRM y herramientas", description: "La información viaja sola entre los sistemas que ya usas." },
  ],
};

export const testimonials = {
  eyebrow: "Testimonios",
  title: "Negocios que ya automatizaron su crecimiento",
  // Ejemplos ilustrativos: sustitúyelos por testimonios reales de tus clientes.
  items: [
    {
      quote:
        "Dejamos de perder leads por no responder a tiempo. Ahora el seguimiento es automático y cerramos más reuniones cada semana.",
      name: "María Fernández",
      role: "Fundadora, agencia de marketing digital",
    },
    {
      quote:
        "Automatizamos la clasificación de leads y el agendado de llamadas. Nuestro equipo comercial gana horas cada día.",
      name: "Diego Ramírez",
      role: "Director comercial, consultora B2B",
    },
    {
      quote:
        "La atención al cliente automatizada nos permitió crecer sin sumar más personal de soporte.",
      name: "Laura Gómez",
      role: "CEO, infoproductora",
    },
  ],
};

export const faq = {
  eyebrow: "Preguntas frecuentes",
  title: "Todo lo que necesitas saber antes de empezar",
  items: [
    {
      question: "¿Necesito conocimientos técnicos para implementar esto?",
      answer: "No. Nosotros diseñamos, implementamos y dejamos funcionando cada automatización por ti.",
    },
    {
      question: "¿Cuánto tiempo tarda en implementarse una automatización?",
      answer: "Depende de la complejidad, pero muchas automatizaciones quedan activas en menos de una semana.",
    },
    {
      question: "¿Funciona con las herramientas que ya uso?",
      answer: "Sí. Integramos con WhatsApp, email, CRMs, calendarios y bases de datos que ya utilizas en tu negocio.",
    },
    {
      question: "¿Esto reemplaza a mi equipo comercial?",
      answer: "No. Automatiza360 se encarga de las tareas repetitivas para que tu equipo se enfoque en cerrar ventas.",
    },
    {
      question: "¿Qué incluye la llamada gratuita?",
      answer: "Un diagnóstico de tus procesos actuales y una propuesta de automatización priorizada por impacto.",
    },
    {
      question: "¿Qué pasa después del diagnóstico?",
      answer: "Te presentamos un plan claro y tú decides si quieres que lo implementemos contigo.",
    },
  ],
};

export const finalCta = {
  title: "Tu negocio puede vender más sin depender de más tareas manuales",
  subtitle: "Reserva tu diagnóstico gratuito y descubre qué puedes automatizar esta misma semana.",
  cta: "Reserva tu llamada gratuita",
};

export const footer = {
  brand: "Automatiza360",
  tagline: "Automatización e IA para negocios que quieren vender más y operar mejor.",
  columns: [
    {
      title: "Producto",
      links: [
        { label: "Beneficios", href: "#beneficios" },
        { label: "Cómo funciona", href: "#como-funciona" },
        { label: "Casos de uso", href: "#casos-de-uso" },
      ],
    },
    {
      title: "Empresa",
      links: [
        { label: "Testimonios", href: "#testimonios" },
        { label: "FAQ", href: "#faq" },
        { label: "Reserva una llamada", href: BOOKING_URL },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Política de privacidad", href: "#" },
        { label: "Términos y condiciones", href: "#" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Automatiza360. Todos los derechos reservados.`,
};
