export type ThemeId = 'studio' | 'raul' | 'brasa' | 'club';

export interface ThemeMeta {
  id: ThemeId;
  shortLabel: string;
  fullLabel: string;
  swatch: string;
  swatchSecondary: string;
  surfaceMode: 'Claro' | 'Oscuro';
  fontName: string;
}

export interface ProjectSwatch {
  name: string;
  hex: string;
}

export interface PortfolioProject {
  id: Exclude<ThemeId, 'studio'>;
  themeId: Exclude<ThemeId, 'studio'>;
  name: string;
  sector: string;
  statusLabel: string;
  isRealClient: boolean;
  transparencyNote: string;
  domainDisplay: string;
  liveUrl: string | null;
  demoPath: string | null;
  whatsappPrompt: string;
  headline: string;
  summary: string;
  modeLabel: string;
  displayFontName: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  logoImage?: string;
  palette: ProjectSwatch[];
  automations: {
    title: string;
    detail: string;
  }[];
  mockup: {
    navItems: string[];
    heroTitle: string;
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { value: string; label: string }[];
    automationPill: string;
    cardBg: string;
    cardSurface: string;
    cardText: string;
    cardMuted: string;
    cardAccent: string;
    cardAccentText: string;
    cardBorder: string;
    isDark: boolean;
  };
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  studio: {
    id: 'studio',
    shortLabel: 'Vrante',
    fullLabel: 'Estudio Vrante · Base',
    swatch: '#111113',
    swatchSecondary: '#C85A32',
    surfaceMode: 'Claro',
    fontName: 'Bricolage Grotesque',
  },
  raul: {
    id: 'raul',
    shortLabel: 'Raúl FT',
    fullLabel: 'Raúl Martínez FT · Obsidian Cobalt',
    swatch: '#2563EB',
    swatchSecondary: '#0A0A0B',
    surfaceMode: 'Oscuro',
    fontName: 'Barlow Condensed',
  },
  brasa: {
    id: 'brasa',
    shortLabel: 'Brasa',
    fullLabel: 'Brasa & Sarmiento · Fuego Editorial',
    swatch: '#FF5A1F',
    swatchSecondary: '#E5A93C',
    surfaceMode: 'Oscuro',
    fontName: 'Cinzel',
  },
  club: {
    id: 'club',
    shortLabel: 'Club',
    fullLabel: 'Club Esportiu Levante · Día Mediterráneo',
    swatch: '#1E6FA7',
    swatchSecondary: '#B85D38',
    surfaceMode: 'Claro',
    fontName: 'Cinzel',
  },
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'raul',
    themeId: 'raul',
    name: 'Raúl Martínez FT',
    sector: 'Entrenamiento Personal & Alto Rendimiento',
    statusLabel: 'Cliente Real · En Producción',
    isRealClient: true,
    transparencyNote: 'Proyecto real publicado en producción para Raúl Martínez FT.',
    domainDisplay: 'raulmartinezft.es',
    liveUrl: 'https://raulmartinezft.es',
    demoPath: null,
    whatsappPrompt:
      'Hola, he visto la web de Raúl Martínez FT en el portfolio de Vrante y quiero un sistema web + automatización similar para mi negocio.',
    headline: 'Captación automatizada de clientes de entrenamiento en estética Obsidian.',
    summary:
      'Web editorial oscura de alto rendimiento diseñada para convertir visitas en llamadas agendadas y descargas automáticas de guía gratuita con envío transaccional y protección anti-spam.',
    modeLabel: 'Oscuro · Obsidian Performance',
    displayFontName: 'Barlow Condensed',
    heroImage: '/assets/projects/raul/hero-dsc03897.webp',
    heroAlt: 'Raúl Martínez entrenando en estudio oscuro con iluminación editorial',
    secondaryImage: '/assets/projects/raul/dsc04015.webp',
    secondaryAlt: 'Sesión de entrenamiento funcional y seguimiento de rendimiento',
    logoImage: '/assets/projects/raul/logo.webp',
    palette: [
      { name: 'Obsidian', hex: '#0A0A0B' },
      { name: 'Carbon', hex: '#121216' },
      { name: 'Electric Cobalt', hex: '#2563EB' },
      { name: 'Bone', hex: '#F5F5F2' },
    ],
    automations: [
      {
        title: 'Entrega automática de guía PDF',
        detail: 'Formulario conectado a API propia con envío instantáneo por correo vía Resend y notificación al entrenador.',
      },
      {
        title: 'Cualificación y agenda directa',
        detail: 'Embudo limpio hacia llamada de valoración gratuita + acceso directo a WhatsApp sin distracciones.',
      },
      {
        title: 'Seguridad y anti-spam en servidor',
        detail: 'Validación estricta, protección CSRF, límite de envíos por IP y cabeceras HTTP endurecidas.',
      },
    ],
    mockup: {
      navItems: ['Método', 'Resultados', 'Guía', 'Agenda'],
      heroTitle: 'ENTRENA CON MÉTODO. TRANSFORMA TU FÍSICO.',
      heroSubtitle: 'Planificación real, seguimiento 1 a 1 y resultados medibles desde el primer mes.',
      primaryCta: 'Agenda tu llamada gratuita',
      secondaryCta: 'Descargar guía PDF',
      metrics: [
        { value: '100%', label: 'Envío automático' },
        { value: '<1s', label: 'Carga móvil' },
        { value: '24/7', label: 'Captación activa' },
      ],
      automationPill: 'API Resend · Guía enviada en 2s',
      cardBg: '#0A0A0B',
      cardSurface: '#141419',
      cardText: '#F5F5F2',
      cardMuted: '#A1A1AA',
      cardAccent: '#2563EB',
      cardAccentText: '#FFFFFF',
      cardBorder: 'rgba(255, 255, 255, 0.11)',
      isDark: true,
    },
  },
  {
    id: 'brasa',
    themeId: 'brasa',
    name: 'Brasa & Sarmiento',
    sector: 'Restauración & Cocina al Fuego',
    statusLabel: 'Demo de Sector · Hostelería',
    isRealClient: false,
    transparencyNote:
      'Prototipo conceptual con marca ficticia creado por Vrante para demostrar diseño y reservas automáticas en hostelería.',
    domainDisplay: 'el-raco-pere-i-pepa.vercel.app',
    liveUrl: 'https://el-raco-pere-i-pepa.vercel.app',
    demoPath: null,
    whatsappPrompt:
      'Hola, tengo un restaurante y me ha encantado la demo de Brasa & Sarmiento en Vrante. Me gustaría ver cómo aplicarlo a mi negocio.',
    headline: 'Inmersión gastronómica al fuego con motor de reservas sin llamadas perdidas.',
    summary:
      'Concepto editorial pensado para restaurantes de producto y arrocerías: fotografía dramática, carta viva fácil de actualizar y flujo de reserva con confirmación inmediata por WhatsApp.',
    modeLabel: 'Oscuro · Fuego & Carbón',
    displayFontName: 'Cinzel',
    heroImage: '/assets/projects/brasa/brasa-hero.jpg',
    heroAlt: 'Arroz fino cocinado sobre brasas vivas de sarmiento en estética editorial oscura',
    secondaryImage: '/assets/projects/brasa/brasa-table.jpg',
    secondaryAlt: 'Carne a la brasa sobre parrilla de hierro forjado con luz cálida de brasas',
    palette: [
      { name: 'Carbón', hex: '#090807' },
      { name: 'Pizarra', hex: '#15120F' },
      { name: 'Llama Viva', hex: '#FF5A1F' },
      { name: 'Oro Azafrán', hex: '#E5A93C' },
    ],
    automations: [
      {
        title: 'Terminal de reserva por turno y comensales',
        detail: 'El cliente elige día, pase y personas; la solicitud llega estructurada a sala sin interrumpir el servicio.',
      },
      {
        title: 'Confirmación y recordatorio WhatsApp',
        detail: 'Aviso automático antes del servicio para reducir mesas vacías (no-shows) en fines de semana.',
      },
      {
        title: 'Carta y jornadas actualizables al vuelo',
        detail: 'Cambios de temporada, precios o fuera de carta gestionados por Vrante en minutos.',
      },
    ],
    mockup: {
      navItems: ['El Fuego', 'Carta', 'Bodega', 'Reservar'],
      heroTitle: 'EL RITUAL DEL SARMIENTO',
      heroSubtitle: 'Arroces en capa fina a 750°C y brasas de leña viva con reserva directa en segundos.',
      primaryCta: 'Reservar mesa ahora',
      secondaryCta: 'Ver carta de temporada',
      metrics: [
        { value: '750°C', label: 'Llama viva' },
        { value: '30s', label: 'Reserva móvil' },
        { value: '-65%', label: 'No-shows' },
      ],
      automationPill: 'Confirmación WhatsApp · Turno 14:30',
      cardBg: '#090807',
      cardSurface: '#16120F',
      cardText: '#FAF8F5',
      cardMuted: '#B0A69B',
      cardAccent: '#FF5A1F',
      cardAccentText: '#090807',
      cardBorder: 'rgba(250, 248, 245, 0.12)',
      isDark: true,
    },
  },
  {
    id: 'club',
    themeId: 'club',
    name: 'Club Esportiu Levante',
    sector: 'Clubes Deportivos & Instalaciones',
    statusLabel: 'Demo de Sector · Deporte',
    isRealClient: false,
    transparencyNote:
      'Prototipo conceptual con marca ficticia creado por Vrante para demostrar arquitectura clara y gestión automatizada en clubes deportivos.',
    domainDisplay: 'poliesportiu-monovar.vercel.app',
    liveUrl: 'https://poliesportiu-monovar.vercel.app',
    demoPath: null,
    whatsappPrompt:
      'Hola, gestiono un club o instalación deportiva y me ha gustado la demo de Club Esportiu Levante en Vrante. Quiero más información.',
    headline: 'Claridad mediterránea diurna para instalaciones, horarios y altas de socios.',
    summary:
      'Arquitectura luminosa de alta legibilidad pensada para centros deportivos con múltiples pistas y actividades: directorio filtrable, consulta rápida de horarios y recepción automatizada.',
    modeLabel: 'Claro · Día Mediterráneo',
    displayFontName: 'Cinzel',
    heroImage: '/assets/projects/club/club-hero.jpg',
    heroAlt: 'Pistas de tenis de tierra batida bajo cielo azul mediterráneo por la mañana',
    secondaryImage: '/assets/projects/club/club-pool.jpg',
    secondaryAlt: 'Piscina deportiva exterior con agua azul cristalina y arquitectura blanca',
    palette: [
      { name: 'Cielo Claro', hex: '#EEF4FA' },
      { name: 'Azul Club', hex: '#1E6FA7' },
      { name: 'Tierra Batida', hex: '#B85D38' },
      { name: 'Marino', hex: '#0F172A' },
    ],
    automations: [
      {
        title: 'Directorio filtrable de pistas y cuotas',
        detail: 'Cada socio encuentra disponibilidad, horarios de temporada y normativa en dos toques desde el móvil.',
      },
      {
        title: 'Pre-alta y conserjería automática',
        detail: 'Solicitudes de bono, clases o reserva de pista clasificadas automáticamente por disciplina.',
      },
      {
        title: 'Avisos centralizados de horarios y clima',
        detail: 'Actualización inmediata de cierres por lluvia o torneos sin depender de tablones físicos.',
      },
    ],
    mockup: {
      navItems: ['Pistas', 'Piscina', 'Horarios', 'Socios'],
      heroTitle: 'DEPORTE, SOL Y COMUNIDAD',
      heroSubtitle: 'Tenis en tierra batida, pádel, piscina exterior y gestión digital ágil para socios.',
      primaryCta: 'Reservar pista',
      secondaryCta: 'Consultar horarios',
      metrics: [
        { value: '18', label: 'Pistas y zonas' },
        { value: '2 clics', label: 'Consulta móvil' },
        { value: '0 colas', label: 'Pre-alta online' },
      ],
      automationPill: 'Pista 03 Tierra · Confirmada 10:00',
      cardBg: '#F8FBFE',
      cardSurface: '#FFFFFF',
      cardText: '#0F172A',
      cardMuted: '#475569',
      cardAccent: '#1E6FA7',
      cardAccentText: '#FFFFFF',
      cardBorder: 'rgba(15, 23, 42, 0.12)',
      isDark: false,
    },
  },
];
