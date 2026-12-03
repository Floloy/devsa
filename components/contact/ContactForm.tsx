'use client';

import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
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
  marketingConsent: boolean;
};

type FieldErrors = Partial<Record<keyof FormState | 'turnstileToken', string>>;

const INITIAL_FORM_STATE: FormState = {
  nombre: '',
  empresa: '',
  correo: '',
  telefono: '',
  mensaje: '',
  website: '',
  marketingConsent: false,
};

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script';

function isValidTurnstileSiteKey(siteKey: string): boolean {
  return Boolean(siteKey) && siteKey.length > 20 && !siteKey.includes('...');
}

export default function ContactForm() {
  const turnstileSiteKey = process.env['NEXT_PUBLIC_TURNSTILE_SITE_KEY'] ?? '';
  const [formState, setFormState] = useState<FormState>(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState('');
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
      if (message) next[key] = message;
    });

    return next;
  };

  useEffect(() => {
    if (!isTurnstileConfigured || !widgetContainerRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !widgetContainerRef.current || widgetIdRef.current) return;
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
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existingScript = document.getElementById(TURNSTILE_SCRIPT_ID);
    if (existingScript) {
      existingScript.addEventListener('load', renderWidget, { once: true });
      return () => existingScript.removeEventListener('load', renderWidget);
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
    (field: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;

      if (field === 'telefono') {
        const digitsOnly = value.replace(/\D/g, '');
        setFormState((prev) => ({
          ...prev,
          telefono: digitsOnly.length > 0 && digitsOnly[0] !== '9' ? '' : digitsOnly.slice(0, 9),
        }));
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
      setServerMessage('Turnstile no está configurado correctamente.');
      setFieldErrors((prev) => ({
        ...prev,
        turnstileToken: 'La verificación anti-spam no está disponible.',
      }));
      return;
    }

    const payload = { ...formState, turnstileToken };
    const validation = contactRequestSchema.safeParse(payload);

    if (!validation.success) {
      setFieldErrors(mapErrors(validation.error.flatten().fieldErrors));
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!response.ok || !result.success) {
        if (result.errors) setFieldErrors(mapErrors(result.errors));
        setServerMessage(result.message ?? 'No pudimos procesar tu solicitud.');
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
    <section
      id="contacto"
      className="mt-20 grid min-h-[calc(100vh-80px)] lg:grid-cols-[45%_55%]"
    >
      <div className="relative flex flex-col justify-center overflow-hidden bg-[#091321] px-7 py-16 text-white sm:px-12 lg:px-14 xl:px-20 lg:py-20">
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-teal-400/10 blur-[100px]" />

        <div className="relative mx-auto w-full max-w-xl">
          <div className="mb-12">
            <span className="text-xl font-bold tracking-tight text-white">
              DEV<span className="text-[#12CDB0]">SA</span>
            </span>
            <div className="mt-5 h-px w-full bg-white/10" />
          </div>

          <div className="mb-10">
            <div className="mb-6 inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#12CDB0]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#12CDB0]">
                Establezcamos contacto
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl xl:text-6xl">
              Construyamos soluciones
              <span className="mt-1 block bg-gradient-to-r from-[#568BFF] to-[#12CDB0] bg-clip-text text-transparent">
                que impulsen tu negocio.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
              Conversemos sobre tus desafíos y descubre cómo la tecnología puede ayudarte a alcanzar tus objetivos.
            </p>
          </div>

          <div className="space-y-1 rounded-xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
            <div className="flex items-start gap-4 py-3">
              <span className="mt-0.5 text-[#12CDB0]">⌖</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white">Trujillo, Perú</p>
                <p className="mt-1 text-sm text-slate-400">La Libertad · Sede central</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-white/10 py-4">
              <span className="mt-0.5 text-[#12CDB0]">✉</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white">Correo electrónico</p>
                <a href="mailto:contacto@devsa.pe" className="mt-1 block text-sm text-slate-400 transition-colors hover:text-[#12CDB0]">
                  contacto@devsa.pe
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-white/10 py-4">
              <span className="mt-0.5 text-[#12CDB0]">☎</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white">Teléfono / WhatsApp</p>
                <a href="tel:+51955594411" className="mt-1 block text-sm text-slate-400 transition-colors hover:text-[#12CDB0]">
                  +51 955 594 411
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">Nuestras áreas</p>
            <div className="flex flex-wrap gap-2">
              {['Consultoría IT', 'Cloud', 'Software Factory'].map((item) => (
                <span key={item} className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center bg-white px-6 py-14 sm:px-12 lg:px-14 xl:px-20 lg:py-20">
        <div className="w-full max-w-2xl">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#168D84]">
              Solicitud de proyecto
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10243A] sm:text-4xl">
              Hablemos de tu próximo proyecto.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Completa el formulario y nuestro equipo se pondrá en contacto contigo para conocer tus necesidades.
            </p>
          </div>

          <form className="space-y-6" aria-label="Formulario de contacto" noValidate onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="nombre" className="text-xs font-bold uppercase tracking-wider text-[#42516A]">Nombre completo *</label>
                <input id="nombre" name="nombre" type="text" value={formState.nombre} onChange={handleInputChange('nombre')} placeholder="Ingresa tu nombre" autoComplete="name" className="w-full border-b border-slate-200 bg-transparent px-0 py-3 text-sm text-[#10243A] outline-none transition-colors placeholder:text-slate-400 focus:border-[#12BFA5]" aria-invalid={Boolean(fieldErrors.nombre)} />
                {fieldErrors.nombre && <p className="text-xs text-red-700">{fieldErrors.nombre}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="empresa" className="text-xs font-bold uppercase tracking-wider text-[#42516A]">Empresa</label>
                <input id="empresa" name="empresa" type="text" value={formState.empresa} onChange={handleInputChange('empresa')} placeholder="Nombre de tu empresa" autoComplete="organization" className="w-full border-b border-slate-200 bg-transparent px-0 py-3 text-sm text-[#10243A] outline-none transition-colors placeholder:text-slate-400 focus:border-[#12BFA5]" aria-invalid={Boolean(fieldErrors.empresa)} />
                {fieldErrors.empresa && <p className="text-xs text-red-700">{fieldErrors.empresa}</p>}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="correo" className="text-xs font-bold uppercase tracking-wider text-[#42516A]">Correo electrónico *</label>
                <input id="correo" name="correo" type="email" value={formState.correo} onChange={handleInputChange('correo')} placeholder="correo@empresa.pe" autoComplete="email" className="w-full border-b border-slate-200 bg-transparent px-0 py-3 text-sm text-[#10243A] outline-none transition-colors placeholder:text-slate-400 focus:border-[#12BFA5]" aria-invalid={Boolean(fieldErrors.correo)} />
                {fieldErrors.correo && <p className="text-xs text-red-700">{fieldErrors.correo}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="telefono" className="text-xs font-bold uppercase tracking-wider text-[#42516A]">Teléfono *</label>
                <input id="telefono" name="telefono" type="tel" value={formState.telefono} onChange={handleInputChange('telefono')} placeholder="999 999 999" autoComplete="tel" inputMode="numeric" pattern="9[0-9]{8}" maxLength={9} className="w-full border-b border-slate-200 bg-transparent px-0 py-3 text-sm text-[#10243A] outline-none transition-colors placeholder:text-slate-400 focus:border-[#12BFA5]" aria-invalid={Boolean(fieldErrors.telefono)} />
                {fieldErrors.telefono && <p className="text-xs text-red-700">{fieldErrors.telefono}</p>}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <label htmlFor="mensaje" className="text-xs font-bold uppercase tracking-wider text-[#42516A]">Cuéntanos sobre tu proyecto *</label>
              <textarea id="mensaje" name="mensaje" rows={5} value={formState.mensaje} onChange={handleInputChange('mensaje')} placeholder="Describe tus necesidades, objetivos o la solución que estás buscando..." className="w-full resize-y rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-4 text-sm leading-7 text-[#10243A] outline-none transition-all placeholder:text-slate-400 focus:border-[#12BFA5] focus:bg-white focus:ring-4 focus:ring-[#12BFA5]/10" aria-invalid={Boolean(fieldErrors.mensaje)} />
              {fieldErrors.mensaje && <p className="text-xs text-red-700">{fieldErrors.mensaje}</p>}
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">No completar este campo</label>
              <input id="website" name="website" type="text" value={formState.website} onChange={handleInputChange('website')} tabIndex={-1} autoComplete="off" />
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
              <div role={isSuccess ? 'status' : 'alert'} aria-live="polite" className={`rounded-lg border p-4 text-sm ${isSuccess ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-red-200 bg-red-50 text-red-700'}`}>
                {serverMessage}
              </div>
            )}

            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#10243A]">
                Mantente conectado con DEVSA y recibe promociones.
              </p>
              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  name="marketingConsent"
                  checked={formState.marketingConsent}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      marketingConsent: event.target.checked,
                    }))
                  }
                  className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#168D84]"
                />
                <span>Acepto recibir promociones por correo o WhatsApp.</span>
              </label>
              <p className="text-xs leading-5 text-slate-400">
                Tu consentimiento es voluntario y puedes retirarlo cuando quieras. Consulta nuestra{' '}
                <a href="/privacidad" className="font-semibold text-[#168D84] underline underline-offset-2">
                  Política de Privacidad
                </a>
                .
              </p>
            </div>

            <div className="pt-2">
              <Button type="submit" size="lg" isLoading={isSubmitting} loadingLabel="Enviando...">
                Enviar solicitud →
              </Button>
              <p className="mt-4 text-xs leading-5 text-slate-400">
                Tu información será utilizada únicamente para atender tu consulta, conforme a nuestra política de privacidad.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
