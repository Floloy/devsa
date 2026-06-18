import { isValidEmail, isValidPassword, getInitials, sanitizeInput } from '@/lib/utils';

describe('Utility Functions', () => {
  describe('isValidEmail', () => {
    it('debería validar emails correctos', () => {
      expect(isValidEmail('user@ejemplo.com')).toBe(true);
      expect(isValidEmail('admin@web-gqs.com')).toBe(true);
    });

    it('debería rechazar emails inválidos', () => {
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('user@')).toBe(false);
      expect(isValidEmail('@ejemplo.com')).toBe(false);
    });
  });

  describe('isValidPassword', () => {
    it('debería validar contraseñas de 8+ caracteres', () => {
      expect(isValidPassword('password123')).toBe(true);
      expect(isValidPassword('12345678')).toBe(true);
    });

    it('debería rechazar contraseñas cortas', () => {
      expect(isValidPassword('short')).toBe(false);
      expect(isValidPassword('1234567')).toBe(false);
    });
  });

  describe('getInitials', () => {
    it('debería obtener iniciales de un nombre', () => {
      expect(getInitials('Juan Pérez')).toBe('JP');
      expect(getInitials('Admin Usuario')).toBe('AU');
    });

    it('debería limitar a 2 iniciales', () => {
      expect(getInitials('Juan Carlos García')).toBe('JC');
    });
  });

  describe('sanitizeInput', () => {
    it('debería remover caracteres peligrosos', () => {
      expect(sanitizeInput('hello<script>')).toBe('helloscript');
      expect(sanitizeInput('test>alert')).toBe('testalert');
    });

    it('debería trimear espacios', () => {
      expect(sanitizeInput('  hello  ')).toBe('hello');
    });
  });
});
