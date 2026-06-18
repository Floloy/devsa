import Image from 'next/image';
import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Nosotros',
  description:
    'Conoce la historia, misión, visión y equipo de nuestra empresa de servicios en Perú.',
  path: '/nosotros',
  image: '/images/nosotros-hero.svg',
});

const team = [
  { name: 'María Torres', role: 'Directora General' },
  { name: 'Luis Rojas', role: 'Líder de Operaciones' },
  { name: 'Ana Valverde', role: 'Consultora Senior' },
  { name: 'Diego Salas', role: 'Especialista de Servicio' },
];

export default function NosotrosPage() {
  return (
    <>
      <SectionContainer className="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-7">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-secondary">Nosotros</p>
            <h1 className="font-serif text-5xl font-semibold tracking-tight text-dark md:text-6xl">
              Un equipo peruano comprometido con generar valor sostenible.
            </h1>
            <p className="text-base leading-8 text-secondary md:text-lg">
              Nacimos como una empresa orientada a resolver desafíos operativos con un enfoque
              humano, profesional y cercano para cada cliente.
            </p>
          </div>

          <Image
            src="/images/nosotros-hero.svg"
            alt="Equipo profesional de empresa de servicios en Perú"
            width={720}
            height={500}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl border border-white/80 bg-surface shadow-elevated"
          />
        </div>
      </SectionContainer>

      <SectionContainer background="white" width="xl">
        <SectionHeading
          title="Nuestra historia"
          subtitle="Comenzamos apoyando negocios locales y hoy acompañamos organizaciones de distintos sectores a nivel nacional."
        />
      </SectionContainer>

      <SectionContainer width="xl">
        <div className="grid gap-6 md:grid-cols-2">
          <Card variant="benefit" title="Misión">
            Brindar servicios de alta calidad que impulsen el crecimiento de nuestros clientes con
            soluciones claras, oportunas y alineadas a sus metas.
          </Card>
          <Card variant="benefit" title="Visión">
            Ser una empresa referente en Perú por su excelencia operativa, innovación y cercanía
            en la experiencia de servicio.
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer background="white" width="xl">
        <SectionHeading
          eyebrow="Equipo"
          title="Personas detrás del servicio"
          subtitle="Profesionales con experiencia en gestión, estrategia y atención al cliente."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <Card key={member.name} variant="default" className="text-center">
              <Image
                src="/images/equipo-avatar.svg"
                alt={`Foto de ${member.name}`}
                width={120}
                height={120}
                sizes="96px"
                className="mx-auto mb-4 h-24 w-24 rounded-full border border-primary/20"
                priority={index === 0}
              />
              <h2 className="font-serif text-2xl font-semibold text-dark">{member.name}</h2>
              <p className="mt-1 text-sm text-secondary">{member.role}</p>
            </Card>
          ))}
        </div>
      </SectionContainer>
    </>
  );
}