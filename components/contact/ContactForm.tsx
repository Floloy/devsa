'use client';

import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { contactRequestSchema } from '@/lib/contact/schema';

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: string | HTMLElement,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
        },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

type FormState = {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  mensaje: string;
  website: string;
};

type FieldErrors = Partial<Record<keyof FormState | 'turnstileToken', string>>;

const INITIAL_FORM_STATE: FormState = {
  nombre: '',
  empresa: '',
  correo: '',
  telefono: '',
  mensaje: '',
  website: '',
};

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script';

function isValidTurnstileSiteKey(siteKey: string): boolean {
  return Boolean(siteKey) && siteKey.length > 20 && !siteKey.includes('...');
}

export default function ContactForm() {
  const turnstileSiteKey = process.env['NEXT_PUBLIC_TURNSTILE_SITE_KEY'] ?? '';
  const [formState, setFormState] = useState<FormState>(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const widgetContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  const isTurnstileConfigured = isValidTurnstileSiteKey(turnstileSiteKey);

  const mapErrors = (errors?: Record<string, string[]>): FieldErrors => {
    const next: FieldErrors = {};
    const keys: Array<keyof FieldErrors> = [
      'nombre',
      'empresa',
      'correo',
      'telefono',
      'mensaje',
      'website',
      'turnstileToken',
    ];

    keys.forEach((key) => {
      const message = errors?.[key]?.[0];
      if (message) {
        next[key] = message;
      }
    });

    return next;
  };

  useEffect(() => {
    if (!isTurnstileConfigured || !widgetContainerRef.current) {
      return;
    }

    const renderWidget = () => {
      if (!window.turnstile || !widgetContainerRef.current || widgetIdRef.current) {
        return;
      }

      widgetIdRef.current = window.turnstile.render(widgetContainerRef.current, {
        sitekey: turnstileSiteKey,
        theme: 'light',
        callback: (token) => {
          setTurnstileToken(token);
          setFieldErrors((prev) => {
            const next = { ...prev };
            delete next.turnstileToken;
            return next;
          });
        },
        'expired-callback': () => {
          setTurnstileToken('');
        },
        'error-callback': () => {
          setTurnstileToken('');
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existingScript = document.getElementById(TURNSTILE_SCRIPT_ID);
    if (existingScript) {
      existingScript.addEventListener('load', renderWidget, { once: true });
      return () => {
        existingScript.removeEventListener('load', renderWidget);
      };
    }

    const script = document.createElement('script');
    script.id = TURNSTILE_SCRIPT_ID;
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = renderWidget;
    document.head.appendChild(script);

    return () => {
      script.onload = null;
    };
  }, [isTurnstileConfigured, turnstileSiteKey]);

  const handleInputChange =
    (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;

      if (field === 'telefono') {
        const digitsOnly = value.replace(/\D/g, '');
        const numericValue = digitsOnly.length > 0 && digitsOnly[0] !== '9' ? '' : digitsOnly.slice(0, 9);
        setFormState((prev) => ({ ...prev, telefono: numericValue }));
      } else {
        setFormState((prev) => ({ ...prev, [field]: value }));
      }

      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
      setServerMessage('');
    };

  const resetTurnstile = () => {
    setTurnstileToken('');
    if (window.turnstile && widgetIdRef.current) {
      window.turnstile.reset(widgetIdRef.current);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage('');
    setIsSuccess(false);

    if (!isTurnstileConfigured) {
      setServerMessage(
        'Turnstile no está configurado correctamente. Agrega una clave pública real en NEXT_PUBLIC_TURNSTILE_SITE_KEY para ver la verificación anti-spam.',
      );
      setFieldErrors((prev) => ({
        ...prev,
        turnstileToken: 'La verificación anti-spam no está disponible hasta configurar Turnstile.',
      }));
      return;
    }

    const payload = {
      ...formState,
      turnstileToken,
    };

    const validation = contactRequestSchema.safeParse(payload);
    if (!validation.success) {
      const flattened = validation.error.flatten().fieldErrors;
      setFieldErrors(mapErrors(flattened));
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!response.ok || !result.success) {
        if (result.errors) {
          setFieldErrors(mapErrors(result.errors));
        }

        setServerMessage(result.message ?? 'No pudimos procesar tu solicitud. Intenta nuevamente.');
        setIsSuccess(false);
        resetTurnstile();
        return;
      }

      setServerMessage(result.message ?? 'Gracias. Tu mensaje fue enviado correctamente.');
      setIsSuccess(true);
      setFormState(INITIAL_FORM_STATE);
      resetTurnstile();
    } catch {
      setServerMessage('Ocurrió un error de red. Verifica tu conexión e inténtalo nuevamente.');
      setIsSuccess(false);
      resetTurnstile();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card variant="service">
      <form className="grid gap-5" aria-label="Formulario de contacto" noValidate onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="nombre" className="text-sm font-semibold text-dark">
              Nombre completo
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={formState.nombre}
              onChange={handleInputChange('nombre')}
              placeholder="Ingresa tu nombre"
              autoComplete="name"
              className="w-full rounded-2xl border border-secondary/20 bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary"
              aria-invalid={Boolean(fieldErrors.nombre)}
              aria-describedby={fieldErrors.nombre ? 'nombre-error' : undefined}
            />
            {fieldErrors.nombre && (
              <p id="nombre-error" className="text-sm text-red-700">
                {fieldErrors.nombre}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="empresa" className="text-sm font-semibold text-dark">
              Empresa
            </label>
            <input
              id="empresa"
              name="empresa"
              type="text"
              value={formState.empresa}
              onChange={handleInputChange('empresa')}
              placeholder="Nombre de tu empresa"
              autoComplete="organization"
              className="w-full rounded-2xl border border-secondary/20 bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary"
              aria-invalid={Boolean(fieldErrors.empresa)}
              aria-describedby={fieldErrors.empresa ? 'empresa-error' : undefined}
            />
            {fieldErrors.empresa && (
              <p id="empresa-error" className="text-sm text-red-700">
                {fieldErrors.empresa}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="correo" className="text-sm font-semibold text-dark">
              Correo electrónico
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              value={formState.correo}
              onChange={handleInputChange('correo')}
              placeholder="correo@empresa.pe"
              autoComplete="email"
              className="w-full rounded-2xl border border-secondary/20 bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary"
              aria-invalid={Boolean(fieldErrors.correo)}
              aria-describedby={fieldErrors.correo ? 'correo-error' : undefined}
            />
            {fieldErrors.correo && (
              <p id="correo-error" className="text-sm text-red-700">
                {fieldErrors.correo}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="telefono" className="text-sm font-semibold text-dark">
              Teléfono
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              value={formState.telefono}
              onChange={handleInputChange('telefono')}
              placeholder="999999999"
              autoComplete="tel"
              inputMode="numeric"
              pattern="9[0-9]{8}"
              maxLength={9}
              className="w-full rounded-2xl border border-secondary/20 bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary"
              aria-invalid={Boolean(fieldErrors.telefono)}
              aria-describedby={fieldErrors.telefono ? 'telefono-error' : undefined}
            />
            {fieldErrors.telefono && (
              <p id="telefono-error" className="text-sm text-red-700">
                {fieldErrors.telefono}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="mensaje" className="text-sm font-semibold text-dark">
            Mensaje
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={5}
            value={formState.mensaje}
            onChange={handleInputChange('mensaje')}
            placeholder="Cuéntanos brevemente cómo podemos ayudarte"
            className="w-full rounded-2xl border border-secondary/20 bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary"
            aria-invalid={Boolean(fieldErrors.mensaje)}
            aria-describedby={fieldErrors.mensaje ? 'mensaje-error' : undefined}
          />
          {fieldErrors.mensaje && (
            <p id="mensaje-error" className="text-sm text-red-700">
              {fieldErrors.mensaje}
            </p>
          )}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">No completar este campo</label>
          <input
            id="website"
            name="website"
            type="text"
            value={formState.website}
            onChange={handleInputChange('website')}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="space-y-2">
          {!isTurnstileConfigured && (
            <p className="text-sm text-red-700">
              Turnstile no está configurado. Define NEXT_PUBLIC_TURNSTILE_SITE_KEY para habilitar el envío.
            </p>
          )}

          <div ref={widgetContainerRef} className="min-h-[65px]" />

          {fieldErrors.turnstileToken && <p className="text-sm text-red-700">{fieldErrors.turnstileToken}</p>}
        </div>

        {serverMessage && (
          <p className={`text-sm ${isSuccess ? 'text-emerald-700' : 'text-red-700'}`}>{serverMessage}</p>
        )}

        <div className="pt-2">
          <Button type="submit" size="lg" isLoading={isSubmitting} loadingLabel="Enviando...">
            Enviar consulta
          </Button>
        </div>
      </form>
    </Card>
  );
}
