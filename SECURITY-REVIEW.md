# Auditoria tecnica de DEVSA

**Fecha:** 3 de diciembre de 2026
**Tipo:** Revision tecnica inicial sin modificaciones al codigo

## Resumen ejecutivo

DEVSA tiene una base adecuada para una landing corporativa: Next.js App Router, React, TypeScript estricto, validacion Zod, Cloudflare Turnstile, Resend y rutas legales separadas. El build y el type-check pasan.

Los principales riesgos restantes son: limitacion de solicitudes basada en memoria y datos controlables por el cliente, ausencia de pruebas automatizadas, consentimiento comercial recolectado pero no registrado y algunas rutas o paginas no verificables antes de produccion.

## Estado de las verificaciones

| Verificacion | Resultado |
|---|---|
| `npm run type-check` | Correcta |
| `npm run build` | Correcta |
| `npm run lint` | Correcta sin errores |
| `npm audit --omit=dev` | 0 vulnerabilidades |
| `npm test -- --runInBand` | No disponible: no existe script `test` |
| Lighthouse | No disponible sin una instalacion adicional |
| `npm run test:e2e` | 5 pruebas Playwright aprobadas |

## Seguridad

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟡 MEDIUM | app/api/contact/route.ts | 29-62 | El rate limiter usa cabeceras controlables por el cliente y un store local en memoria | 9/10 |
| 2 | 🟡 MEDIUM | app/api/contact/route.ts | 145-194 | El consentimiento comercial se recibe en el formulario, pero no se registra ni se incluye en el correo | 8/10 |
| 3 | 🟡 MEDIUM | next.config.ts | 65-72 | CSP conserva `unsafe-inline` para scripts y no usa nonce | 7/10 |
| 4 | ⚪ LOW | app/layout.tsx | 99-104 | Hoja de Material Symbols cargada desde Google por URL externa | 8/10 |

## Hallazgos principales no relacionados con seguridad

### 1. Ruta inexistente en el sitemap

**Severidad:** MEDIA

El sitemap incluye `/testimonios`, pero no existe `app/testimonios/page.tsx`. Esto puede generar indexacion de una URL inexistente y una mala experiencia SEO.

**Archivo:** `app/sitemap.ts:24-29`, `lib/constants.ts:34`

**Solucion:** Crear la ruta o eliminarla del sitemap y del conjunto de rutas.

### 2. Pagina 404 predeterminada

**Severidad:** MEDIA

No existe `app/not-found.tsx`. Next.js presenta la 404 generica en ingles y sin una experiencia adaptada a DEVSA.

**Solucion:** Crear una pagina 404 localizada y con enlaces de recuperacion.

### 3. Pruebas no ejecutables

**Severidad:** MEDIA

Existe `jest.config.js`, pero no hay script `test` ni archivos de pruebas encontrados. El proyecto no cuenta actualmente con evidencia automatizada de los flujos criticos.

**Solucion:** Agregar scripts y pruebas enfocadas en validacion del formulario, envio exitoso/fallido y navegacion.

### 4. Dependencia de Tailwind no coincide con el prompt inicial

**Severidad:** BAJA

El proyecto usa Tailwind CSS 3.4.17, no Tailwind CSS 4.

**Archivo:** `package.json:26`

**Solucion:** Mantener 3.4.17 si no existe migracion planificada, o migrar deliberadamente a 4.0 con una verificacion visual completa.

### 5. Secciones no verificables

**Severidad:** BAJA

Algunas afirmaciones comerciales deben contrastarse con informacion real antes de publicar, por ejemplo afiliaciones, proyectos completados, capacidades certificadas o numeros que representen historial operativo.

**Solucion:** Mantener solo afirmaciones demostrables y actualizar contenido periodicamente.

## Decisiones tecnicas

| Decision | Evaluacion |
|---|---|
| Next.js con App Router | Correcta |
| TypeScript estricto | Correcta |
| Tailwind CSS para una landing | Correcta |
| Server Components por defecto | Correcta |
| `use client` solo en componentes interactivos | Correcta |
| Zod en API y formulario | Correcta |
| Turnstile y honeypot | Correcta |
| Resend como proveedor de correo | Correcta |
| Rate limiter local en memoria | Correcta con observaciones |
| CSP configurada en Next.js | Correcta con observaciones |
| No usar autenticacion ni base de datos en esta landing | Correcta |
| JSON-LD Organization/LocalBusiness | Correcta con observaciones |

## Prioridades

### Antes de produccion

1. Sustituir el rate limiter local por un control persistente o proporcionado por plataforma.
2. Aplicar entrega CSRF/origin y confiabilidad de IP del entorno desplegado.
3. Crear la pagina 404 localizada.
4. Eliminar `/testimonios` del sitemap o crear la pagina.
5. Registrar o eliminar el consentimiento comercial segun la finalidad real.
6. Verificar las variables de entorno y las claves Turnstile/Resend en produccion.

### Importantes

1. Crear pruebas del formulario y del Route Handler.
2. Endurecer CSP mediante nonce o eliminar `unsafe-inline`.
3. Evitar hojas de estilo externas adicionales si no son necesarias.
4. Crear CI para type-check, lint y build.

### Recomendadas

1. Medir Lighthouse en produccion para obtener Core Web Vitals reales.
2. Revisar contratos y textos legales con asesor especializado antes de publicar.
3. Agregar un plan de logging y monitoreo proporcional.

## Puntuacion tecnica orientativa

| Categoria | Puntuacion |
|---|---|
| Arquitectura | 8/10 |
| TypeScript | 9/10 |
| React y Next.js | 8/10 |
| UX/UI | 7/10 |
| Responsive | 8/10 |
| Accesibilidad | 7/10 |
| SEO tecnico | 7/10 |
| Rendimiento | 7/10 |
| Seguridad | 7/10 |
| Formularios | 7/10 |
| Testing | 7/10 |
| Calidad de codigo | 8/10 |
| DevOps | 7/10 |
| Mantenibilidad | 8/10 |

## Veredicto

El proyecto tiene una base profesional y una arquitectura apropiada para una landing corporativa. La 404, las pruebas principales y el CI ya están implementados. Para considerar el sitio listo para producción todavía falta verificar el despliegue real, configurar las variables secretas del entorno productivo y definir el control de solicitudes persistente o proporcionado por la plataforma.

## Estado despues de las correcciones

Se corrigieron los siguientes puntos:

- Se elimino `/testimonios` del sitemap.
- Se agrego una pagina 404 localizada.
- Se agregaron cinco pruebas Playwright y un flujo de CI.
- Se agrego validacion de `Origin` en el endpoint de contacto.
- Las cabeceras CSP se separaron por entorno: desarrollo permisivo para herramientas de Next.js y produccion con nonce estricta sin `unsafe-inline`.
- La IP utilizada en el rate limit ahora usa primero cabeceras confiables de Cloudflare/Vercel.
- `npm audit` ya reporta cero vulnerabilidades.
- `npm run lint`, `npm run type-check`, `npm run build` y `npm run test:e2e` fueron ejecutados.
