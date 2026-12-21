export const BRAND = {
  name: 'Vrante',
  tagline: 'Web & Automatización',
  headline: 'Webs que venden. Procesos que trabajan solos.',
  subheadline:
    'Diseñamos, gestionamos y automatizamos la presencia digital de negocios locales y pymes: reservas, WhatsApp, formularios y seguimiento funcionando 24/7 sin que tengas que tocar nada técnico.',
  location: 'Alicante · Servicio remoto en toda España',
  phoneDisplay: '722 184 575',
  phoneHref: 'tel:+34722184575',
  whatsappNumber: '34722184575',
  email: 'javier.dev.eng@gmail.com',
  emailHref: 'mailto:javier.dev.eng@gmail.com',
  whatsappUrl(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
} as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diseño y arquitectura a medida',
    description:
      'Construimos una web con identidad propia para tu sector, pensada primero para móvil, rápida y orientada a que el cliente reserve, llame o pida cita sin fricción.',
    deliverable: 'Web a medida · Móvil + Ordenador',
  },
  {
    step: '02',
    title: 'Automatización conectada',
    description:
      'Enlazamos formularios, WhatsApp, correo y calendario para que cada lead reciba respuesta inmediata, recordatorios de cita o documentación sin trabajo manual.',
    deliverable: 'WhatsApp · Email · Agenda automática',
  },
  {
    step: '03',
    title: 'Gestión completa continua',
    description:
      'Nos encargamos del dominio, servidor, seguridad, cambios de carta o tarifas y evolución técnica. Tú te centras en tu negocio; nosotros en que la web rinda.',
    deliverable: 'Mantenimiento · Cambios · Soporte directo',
  },
] as const;

export const FAQS = [
  {
    q: '¿Cuánto tardamos en lanzar la web y las automatizaciones?',
    a: 'Entre 7 y 14 días laborables desde que definimos servicios, fotos y flujo de contacto. Si no tienes fotografías ni textos definitivos, nos encargamos de estructurarlos contigo.',
  },
  {
    q: '¿Qué incluye exactamente la gestión completa?',
    a: 'Alojamiento de alto rendimiento, certificados de seguridad, actualizaciones de contenido (tarifas, horarios, nuevas secciones) y supervisión de las automatizaciones para que nunca deje de entrar un cliente.',
  },
  {
    q: '¿Las automatizaciones funcionan con lo que ya uso en mi negocio?',
    a: 'Sí. Integramos directamente con tu WhatsApp Business, correo electrónico, Google Calendar o herramientas de reserva existentes sin obligarte a aprender software complejo.',
  },
  {
    q: '¿Qué diferencia hay entre el proyecto real y las demos del mosaico?',
    a: 'Raúl Martínez FT es un proyecto real en producción. Las piezas marcadas como Demo de Sector son prototipos propios con marcas ficticias que enseñan el nivel de acabado y las automatizaciones que montamos para hostelería y clubes deportivos.',
  },
] as const;
