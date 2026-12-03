import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contacto',
  description:
    'Contacte a DEVSA, consultores de TI en Peru. Solicite una consultoria gratuita para su transformacion digital.',
  path: '/contacto',
  image: '/images/og-default.svg',
});

export default function ContactoPage() {
  return <ContactForm />;
}