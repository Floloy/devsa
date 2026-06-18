import type { ContactContentInput } from '@/lib/contact/schema';

function sanitizePlainText(input: string): string {
  return input
    .normalize('NFKC')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>`]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function sanitizeMultilineText(input: string): string {
  return input
    .normalize('NFKC')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>`]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function sanitizeContactContent(input: ContactContentInput): ContactContentInput {
  return {
    nombre: sanitizePlainText(input.nombre),
    empresa: input.empresa ? sanitizePlainText(input.empresa) : '',
    correo: sanitizePlainText(input.correo).toLowerCase(),
    telefono: sanitizePlainText(input.telefono),
    mensaje: sanitizeMultilineText(input.mensaje),
  };
}

export function sanitizeToken(input: string): string {
  return input.normalize('NFKC').replace(/[\u0000-\u001F\u007F\s]/g, '').trim();
}

export function sanitizeIp(input: string | null): string {
  if (!input) {
    return '';
  }

  return input.split(',')[0]?.trim().slice(0, 100) ?? '';
}
