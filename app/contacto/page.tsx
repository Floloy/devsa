import Image from 'next/image';
import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contacto',
  description:
    'Página de contacto para solicitar información sobre nuestros servicios en Perú.',
  path: '/contacto',
  image: '/images/contacto-hero.svg',
});

export default function ContactoPage() {
  return (
    <>
      <SectionContainer className="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Contacto"
            title="Cuéntanos tu necesidad y te responderemos pronto"
            subtitle="Esta estructura es visual y no incluye lógica de envío aún."
          />

          <Image
            src="/images/contacto-hero.svg"
            alt="Canales de contacto de empresa de servicios"
            width={720}
            height={480}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl border border-white/80 bg-surface shadow-elevated"
          />
        </div>
      </SectionContainer>

      <SectionContainer background="white" width="lg">
        <h1 className="sr-only">Formulario de contacto</h1>
        <ContactForm />
      </SectionContainer>
    </>
  );
}