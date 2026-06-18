// Helpers de seguridad

/**
 * Valida que un string sea seguro (sin caracteres peligrosos)
 */
export const isStringSafe = (input: string): boolean => {
  // Evitar inyección de código
  const dangerousPatterns = [
    /<script/gi,
    /javascript:/gi,
    /on\w+\s*=/gi, // Event handlers
  ];

  return !dangerousPatterns.some((pattern) => pattern.test(input));
};

/**
 * Valida que un email no sea disposable/temporal
 * NOTA: Esta es una validación básica. En producción usar servicio especializado
 */
export const isValidCorporateEmail = (email: string): boolean => {
  const disposableDomains = [
    'tempmail.com',
    '10minutemail.com',
    'mailinator.com',
  ];

  const domain = email.split('@')[1]?.toLowerCase();
  return domain ? !disposableDomains.includes(domain) : false;
};

/**
 * Genera un hash SHA256 (en Node.js)
 * NOTA: Para contraseñas, usar bcrypt o argon2 en producción
 */
export const generateHash = async (input: string): Promise<string> => {
  if (typeof window === 'undefined') {
    // Node.js environment
    const crypto = await import('crypto');
    return crypto
      .createHash('sha256')
      .update(input)
      .digest('hex');
  }
  // Browser environment - usar SubtleCrypto
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
};

/**
 * Obtiene IP del cliente desde headers
 */
export const getClientIP = (request: Request): string | null => {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    null
  );
};

/**
 * Valida que una URL sea interna (evita open redirects)
 */
export const isInternalURL = (url: string): boolean => {
  try {
    const parsed = new URL(url, 'http://localhost');
    return !parsed.hostname || parsed.hostname === 'localhost';
  } catch {
    return url.startsWith('/');
  }
};
