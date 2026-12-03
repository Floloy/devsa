// Constantes de la aplicación

export const APP_NAME = 'DEVSA';
export const APP_DESCRIPTION =
  'Consultoría de TI en Perú. Arquitectura de software, cloud computing y transformación digital para empresas.';
export const SITE_URL = 'https://www.devsa.pe';
export const DEFAULT_OG_IMAGE = '/images/og-default.svg';

export const COMPANY_INFO = {
  legalName: 'DESARROLLO ESTRATEGIA SOLUCIONES AVANZADAS S.A.C.',
  tradeName: 'DEVSA',
  description:
    'Consultoría de TI en Perú especializada en arquitectura de software, cloud computing, ciberseguridad y transformación digital.',
  email: 'contacto@devsa.pe',
  phone: '+51 955 594 411',
  addressLocality: 'Trujillo',
  addressRegion: 'La Libertad',
  postalCode: '',
  addressCountry: 'PE',
  streetAddress: '',
  priceRange: '$$$',
  image: '/images/og-default.svg',
  sameAs: [
    'https://www.linkedin.com/company/devsa-it',
    'https://www.facebook.com/devsa-it',
    'https://www.instagram.com/devsa-it',
  ],
} as const;

export const ROUTES = {
  HOME: '/',
  SERVICES: '/servicios',
  ABOUT: '/nosotros',
  BENEFITS: '/beneficios',
  TESTIMONIALS: '/testimonios',
  CONTACT: '/contacto',
  PRIVACY: '/privacidad',
  LEGAL_NOTICE: '/aviso-legal',
  COOKIES: '/cookies',
  TERMS: '/terminos',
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

