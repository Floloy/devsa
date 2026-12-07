# DEVSA

Sitio web corporativo de DEVSA, un equipo peruano de desarrollo de software y soluciones tecnológicas ubicado en Trujillo, La Libertad.

El proyecto presenta los servicios de la organización, su propuesta de valor, información de contacto y las páginas legales necesarias para su presencia digital.

## Tecnologías

- Next.js 16 con App Router
- React 19
- TypeScript
- Tailwind CSS
- Cloudflare Turnstile
- Resend
- Zod

## Funcionalidades

- Sitio institucional responsive.
- Carrusel principal en la página de inicio.
- Catálogo de servicios tecnológicos.
- Formulario de contacto con validación y protección anti-spam.
- Información de ubicación y canales de comunicación.
- Aviso legal, política de privacidad, política de cookies y términos de uso.
- Metadatos SEO, sitemap y datos estructurados.

## Páginas principales

- `/` - Página de inicio.
- `/servicios` - Servicios tecnológicos.
- `/nosotros` - Información institucional.
- `/contacto` - Formulario y datos de contacto.
- `/aviso-legal` - Aviso legal.
- `/privacidad` - Política de privacidad.
- `/cookies` - Política de cookies.
- `/terminos` - Términos y condiciones.

## Requisitos

- Node.js 20 o superior.
- npm.

## Instalación

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Variables de entorno

El formulario de contacto requiere configurar las siguientes variables en un archivo local `.env.local`:

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

Las variables secretas no deben versionarse ni compartirse en documentación pública.

## Comandos

```bash
npm run dev
npm run type-check
npm run lint
npm run build
npm run start
npm run test:e2e
```

## Seguridad

El proyecto aplica validación de datos, protección anti-spam, limitación de solicitudes y encabezados de seguridad configurados en Next.js.

Los archivos de entorno, dependencias instaladas, cachés y artefactos de compilación permanecen excluidos del control de versiones.
