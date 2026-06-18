import type { Metadata } from 'next';
import { APP_NAME, DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/constants';

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

/**
 * Construye metadata SEO consistente por página.
 */
export function buildMetadata({ title, description, path, image = DEFAULT_OG_IMAGE }: SeoOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${APP_NAME}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: APP_NAME,
      locale: 'es_PE',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} - ${APP_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}