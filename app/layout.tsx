import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { APP_DESCRIPTION, APP_NAME, COMPANY_INFO, DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/constants';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
});

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  fallback: ['Georgia', 'serif'],
});

export const metadata: Metadata = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: APP_NAME,
    description: APP_DESCRIPTION,
    url: SITE_URL,
    siteName: APP_NAME,
    locale: 'es_PE',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${APP_NAME} - Imagen principal`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: APP_NAME,
    description: APP_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY_INFO.tradeName,
  legalName: COMPANY_INFO.legalName,
  url: SITE_URL,
  image: `${SITE_URL}${COMPANY_INFO.image}`,
  description: COMPANY_INFO.description,
  email: COMPANY_INFO.email,
  telephone: COMPANY_INFO.phone,
  priceRange: COMPANY_INFO.priceRange,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_INFO.streetAddress,
    addressLocality: COMPANY_INFO.addressLocality,
    addressRegion: COMPANY_INFO.addressRegion,
    postalCode: COMPANY_INFO.postalCode,
    addressCountry: COMPANY_INFO.addressCountry,
  },
  sameAs: COMPANY_INFO.sameAs,
  areaServed: {
    '@type': 'Country',
    name: 'Peru',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-dark">
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
