import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },

  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  // Redirección HTTP → HTTPS para Vercel
  redirects: async () => {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "header",
            key: "x-forwarded-proto",
            value: "http",
          },
        ],
        destination: "https://:host/:path*",
        permanent: true,
      },
    ];
  },

  // Headers de seguridad OWASP
  headers: async () => {
    const customHeaders: NonNullable<Awaited<ReturnType<NonNullable<NextConfig['headers']>>>> = [];
    const isDevelopment = process.env.NODE_ENV !== "production";
    const scriptSources = [
      "'self'",
      "'unsafe-inline'",
      ...(isDevelopment ? ["'unsafe-eval'"] : []),
      "https://challenges.cloudflare.com",
    ].join(" ");

    if (process.env.NODE_ENV === "production") {
      customHeaders.push({
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      });

      customHeaders.push({
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      });
    }

    customHeaders.push(
      {
        source: "/:path*",
        headers: [
          // CSP (Content Security Policy) - previene XSS
          {
            key: "Content-Security-Policy",
            value:
              `default-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests; script-src ${scriptSources}; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' ws: wss: https://challenges.cloudflare.com; frame-src 'self' https://challenges.cloudflare.com; frame-ancestors 'none';`,
          },
          // X-Frame-Options - previene clickjacking (DENY = no puede ser embebido)
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          // X-Content-Type-Options - previene MIME type sniffing
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // Strict-Transport-Security (HSTS) - fuerza HTTPS
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          // Referrer-Policy - controla qué información de referencia se envía
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // Permissions-Policy (Feature-Policy) - controla qué APIs puede usar
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // X-XSS-Protection - protección legacy contra XSS
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    );

    return customHeaders;
  },

  // Configuraciones adicionales
  poweredByHeader: false, // Oculta "X-Powered-By: Next.js"
  reactStrictMode: true,
};

export default nextConfig;
