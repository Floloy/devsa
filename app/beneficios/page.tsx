import Image from 'next/image';
import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Beneficios',
  description:
    'Descubre por qué nuestros clientes en Perú nos eligen por calidad, confianza y resultados.',
  path: '/beneficios',
  image: '/images/beneficios-hero.svg',
});

const benefits = [
  'Metodología orientada a resultados y mejora continua.',
  'Transparencia total en plazos, entregables y seguimiento.',
  'Equipo multidisciplinario con experiencia comprobada.',
  'Atención flexible para modalidad presencial y remota.',
  'Acompañamiento permanente durante toda la implementación.',
  'Compromiso con estándares de calidad y cumplimiento.',
];

export default function BeneficiosPage() {
  return (
    <>
      <SectionContainer className="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Beneficios"
            title="Razones para elegirnos como tu socio estratégico"
            subtitle="Diseñamos una experiencia de servicio confiable y enfocada en tus objetivos de negocio."
          />

          <Image
            src="/images/beneficios-hero.svg"
            alt="Beneficios de trabajar con empresa de servicios profesional"
            width={720}
            height={480}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl border border-white/80 bg-surface shadow-elevated"
          />
        </div>
      </SectionContainer>

      <SectionContainer background="white" width="xl">
        <h1 className="sr-only">Beneficios de nuestra empresa de servicios</h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit} variant="benefit" title="¿Qué ganas con nosotros?">
              {benefit}
            </Card>
          ))}
        </div>
      </SectionContainer>
    </>
  );
}