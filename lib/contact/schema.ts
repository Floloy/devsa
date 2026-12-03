import { z } from 'zod';

const telefonoRegex = /^9\d{8}$/;

const baseContactSchema = z.object({
  nombre: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres.').max(120),
  empresa: z.string().trim().max(120).optional().or(z.literal('')),
  correo: z
    .string()
    .trim()
    .email('Ingresa un correo electrónico válido.')
    .max(254, 'El correo es demasiado largo.'),
  telefono: z
    .string()
    .trim()
    .regex(telefonoRegex, 'El teléfono debe tener 9 dígitos, comenzar con 9 y contener solo números.'),
  mensaje: z
    .string()
    .trim()
    .min(20, 'El mensaje debe tener al menos 20 caracteres.')
    .max(2000, 'El mensaje es demasiado largo.'),
});

export const contactRequestSchema = baseContactSchema.extend({
  website: z.string().max(0).optional().or(z.literal('')),
  marketingConsent: z.boolean().optional().default(false),
  turnstileToken: z
    .string()
    .min(10, 'Completa la verificación anti-spam.')
    .max(4096, 'La verificación anti-spam no es válida.'),
});

export const contactContentSchema = baseContactSchema;

export type ContactRequestInput = z.infer<typeof contactRequestSchema>;
export type ContactContentInput = z.infer<typeof contactContentSchema>;
