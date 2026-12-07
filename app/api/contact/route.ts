import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactContentSchema, contactRequestSchema } from '@/lib/contact/schema';
import { sanitizeContactContent, sanitizeIp, sanitizeToken } from '@/lib/contact/sanitize';

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_REQUEST_BODY_BYTES = 64 * 1024;

const CONTACT_ERROR_MESSAGES = {
  BAD_REQUEST: 'No se pudo procesar tu solicitud. Revisa los campos e intenta nuevamente.',
  RATE_LIMIT: 'Has realizado demasiados intentos. Espera unos minutos e inténtalo otra vez.',
  VERIFY_BOT: 'No pudimos validar la verificación anti-spam. Intenta nuevamente.',
  SERVER_ERROR: 'Ocurrió un error inesperado. Vuelve a intentarlo en unos minutos.',
  SENT_OK: 'Gracias. Tu mensaje fue enviado correctamente.',
} as const;

const globalRateLimitStore =
  (globalThis as typeof globalThis & { __contactRateLimitStore?: Map<string, RateLimitEntry> })
    .__contactRateLimitStore ?? new Map<string, RateLimitEntry>();

(globalThis as typeof globalThis & { __contactRateLimitStore?: Map<string, RateLimitEntry> }).__contactRateLimitStore =
  globalRateLimitStore;

function getClientIp(request: Request): string {
  const cfConnectingIp = request.headers.get('cf-connecting-ip');
  const vercelForwardedFor = request.headers.get('x-vercel-forwarded-for');

  return sanitizeIp(cfConnectingIp ?? vercelForwardedFor ?? '');
}

function getRateLimitKey(request: Request, ip: string): string {
  const userAgent = request.headers.get('user-agent') ?? 'unknown-agent';
  const userAgentFragment = userAgent.slice(0, 60);
  return `${ip || 'unknown-ip'}:${userAgentFragment}`;
}

function enforceRateLimit(rateKey: string): boolean {
  const now = Date.now();
  const current = globalRateLimitStore.get(rateKey);

  if (!current || current.resetAt <= now) {
    globalRateLimitStore.set(rateKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  globalRateLimitStore.set(rateKey, current);
  return true;
}

async function verifyTurnstileToken(token: string, remoteIp: string): Promise<boolean> {
  const turnstileSecret = process.env['TURNSTILE_SECRET_KEY'];

  if (!turnstileSecret) {
    return false;
  }

  const payload = new URLSearchParams({
    secret: turnstileSecret,
    response: token,
  });

  if (remoteIp) {
    payload.set('remoteip', remoteIp);
  }

  const abortController = new AbortController();
  const timeout = setTimeout(() => abortController.abort(), 5_000);

  let verificationResponse: Response;
  try {
    verificationResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: payload,
      cache: 'no-store',
      signal: abortController.signal,
    });
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }

  if (!verificationResponse.ok) {
    return false;
  }

  const verificationJson = (await verificationResponse.json()) as { success?: boolean };
  return verificationJson.success === true;
}

export async function POST(request: Request): Promise<NextResponse> {
  const requestId = crypto.randomUUID();
  const clientIp = getClientIp(request);
  const resendApiKey = process.env['RESEND_API_KEY'];
  const contactToEmail = process.env['CONTACT_TO_EMAIL'];
  const contactFromEmail = process.env['CONTACT_FROM_EMAIL'];

  try {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');

    if (origin && host) {
      try {
        if (new URL(origin).host !== host) {
          return NextResponse.json(
            { success: false, message: CONTACT_ERROR_MESSAGES.BAD_REQUEST },
            { status: 403 },
          );
        }
      } catch {
        return NextResponse.json(
          { success: false, message: CONTACT_ERROR_MESSAGES.BAD_REQUEST },
          { status: 400 },
        );
      }
    }

    if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
      return NextResponse.json(
        { success: false, message: CONTACT_ERROR_MESSAGES.BAD_REQUEST },
        { status: 415 },
      );
    }

    const contentLength = Number(request.headers.get('content-length') ?? '0');
    if (contentLength > MAX_REQUEST_BODY_BYTES) {
      return NextResponse.json(
        { success: false, message: CONTACT_ERROR_MESSAGES.BAD_REQUEST },
        { status: 413 },
      );
    }

    const rawBody = (await request.json()) as unknown;
    const parsed = contactRequestSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: CONTACT_ERROR_MESSAGES.BAD_REQUEST,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const rateKey = getRateLimitKey(request, clientIp);
    if (!enforceRateLimit(rateKey)) {
      return NextResponse.json(
        {
          success: false,
          message: CONTACT_ERROR_MESSAGES.RATE_LIMIT,
        },
        { status: 429 },
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ success: true, message: CONTACT_ERROR_MESSAGES.SENT_OK });
    }

    const token = sanitizeToken(parsed.data.turnstileToken);
    const tokenIsValid = await verifyTurnstileToken(token, clientIp);
    if (!tokenIsValid) {
      return NextResponse.json(
        {
          success: false,
          message: CONTACT_ERROR_MESSAGES.VERIFY_BOT,
        },
        { status: 400 },
      );
    }

    const sanitizedContact = sanitizeContactContent({
      nombre: parsed.data.nombre,
      empresa: parsed.data.empresa,
      correo: parsed.data.correo,
      telefono: parsed.data.telefono,
      mensaje: parsed.data.mensaje,
    });

    const sanitizedValidation = contactContentSchema.safeParse(sanitizedContact);
    if (!sanitizedValidation.success) {
      return NextResponse.json(
        {
          success: false,
          message: CONTACT_ERROR_MESSAGES.BAD_REQUEST,
        },
        { status: 400 },
      );
    }

    if (!resendApiKey || !contactToEmail || !contactFromEmail) {
      console.error('Contact endpoint misconfiguration', {
        requestId,
        hasResendKey: Boolean(resendApiKey),
        hasToEmail: Boolean(contactToEmail),
        hasFromEmail: Boolean(contactFromEmail),
      });

      return NextResponse.json(
        {
          success: false,
          message: CONTACT_ERROR_MESSAGES.SERVER_ERROR,
        },
        { status: 500 },
      );
    }

    const resend = new Resend(resendApiKey);

    await resend.emails.send({
      from: contactFromEmail,
      to: [contactToEmail],
      replyTo: sanitizedValidation.data.correo,
      subject: `Nuevo mensaje de contacto: ${sanitizedValidation.data.nombre}`,
      text: [
        `Nombre: ${sanitizedValidation.data.nombre}`,
        `Empresa: ${sanitizedValidation.data.empresa || 'No especificada'}`,
        `Correo: ${sanitizedValidation.data.correo}`,
        `Teléfono: ${sanitizedValidation.data.telefono}`,
        '',
        'Mensaje:',
        sanitizedValidation.data.mensaje,
      ].join('\n'),
    });

    return NextResponse.json({ success: true, message: CONTACT_ERROR_MESSAGES.SENT_OK });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          message: CONTACT_ERROR_MESSAGES.BAD_REQUEST,
        },
        { status: 400 },
      );
    }

    console.error('Contact endpoint failure', {
      requestId,
      message: error instanceof Error ? error.message : 'Unknown error',
    });

    return NextResponse.json(
      {
        success: false,
        message: CONTACT_ERROR_MESSAGES.SERVER_ERROR,
      },
      { status: 500 },
    );
  }
}
