// Constantes de la aplicación

export const APP_NAME = 'Web GQS';
export const APP_DESCRIPTION =
  'Asesoría contable personal en Perú con una experiencia clara, confiable y profesional';
export const SITE_URL = 'https://www.web-gqs.pe';
export const DEFAULT_OG_IMAGE = '/images/og-default.svg';

export const COMPANY_INFO = {
  legalName: 'Web GQS S.A.C.',
  tradeName: 'Web GQS',
  description:
    'Empresa de servicios profesionales en Perú enfocada en consultoría, optimización operativa y acompañamiento estratégico.',
  email: 'contacto@web-gqs.pe',
  phone: '+51 999 999 999',
  addressLocality: 'Lima',
  addressRegion: 'Lima',
  postalCode: '15001',
  addressCountry: 'PE',
  streetAddress: 'Av. Ejemplo 123, Miraflores',
  priceRange: '$$',
  image: '/images/og-default.svg',
  sameAs: [
    'https://www.linkedin.com/company/web-gqs',
    'https://www.facebook.com/web-gqs',
    'https://www.instagram.com/web-gqs',
  ],
} as const;

export const ROUTES = {
  HOME: '/',
  SERVICES: '/servicios',
  ABOUT: '/nosotros',
  BENEFITS: '/beneficios',
  TESTIMONIALS: '/testimonios',
  CONTACT: '/contacto',
  PRIVACY: '/privacy',
};

export const API_ROUTES = {
  HEALTH: '/api/health',
};

// Mensajes de error
export const ERROR_MESSAGES = {
  NOT_FOUND: 'Recurso no encontrado',
  INTERNAL_ERROR: 'Error interno del servidor',
};

// Tiempos de expiración
export const SESSION_TIMEOUT = 30 * 24 * 60 * 60 * 1000; // 30 días en ms
export const TOKEN_EXPIRY = 1 * 60 * 60 * 1000; // 1 hora en ms
