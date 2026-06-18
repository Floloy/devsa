import Image from 'next/image';
import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Servicios',
  description:
    'Conoce nuestra cartera de servicios profesionales para empresas y personas en Perú.',
  path: '/servicios',
  image: '/images/servicios-hero.svg',
});

const services = [
  {
    title: 'Consultoría estratégica',
    subtitle: 'Planificación y toma de decisiones',
    description:
      'Analizamos tu contexto y diseñamos una hoja de ruta para mejorar eficiencia y resultados.',
  },
  {
    title: 'Gestión operativa',
    subtitle: 'Optimización de procesos',
    description:
      'Estandarizamos flujos de trabajo para reducir retrabajos y elevar la calidad del servicio.',
  },
  {
    title: 'Implementación tecnológica',
    subtitle: 'Herramientas y acompañamiento',
    description:
      'Seleccionamos e implementamos soluciones digitales adaptadas a la etapa de tu organización.',
  },
  {
    title: 'Soporte continuo',
    subtitle: 'Seguimiento y mejora',
    description:
      'Monitoreo periódico con indicadores clave para sostener mejoras en el tiempo.',
  },
  {
    title: 'Capacitación de equipos',
    subtitle: 'Transferencia de conocimiento',
    description:
      'Entrenamos a tu equipo para adoptar buenas prácticas y fortalecer capacidades internas.',
  },
  {
    title: 'Servicios a medida',
    subtitle: 'Soluciones personalizadas',
    description:
      'Diseñamos propuestas específicas según tus metas, recursos y desafíos actuales.',
  },
];

export default function ServiciosPage() {
  return (
    <>
      <SectionContainer className="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Servicios"
            title="Una cartera integral para acompañar tu crecimiento"
            subtitle="Trabajamos con enfoque práctico para transformar retos en oportunidades sostenibles."
          />

          <Image
            src="/images/servicios-hero.svg"
            alt="Representación de servicios empresariales en Perú"
            width={720}
            height={480}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl border border-white/80 bg-surface shadow-elevated"
          />
        </div>
      </SectionContainer>

      <SectionContainer background="white" width="xl">
        <h1 className="sr-only">Servicios de la empresa</h1>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              variant="service"
              title={service.title}
              subtitle={service.subtitle}
              eyebrow="Servicio"
            >
              {service.description}
            </Card>
          ))}
        </div>
      </SectionContainer>
    </>
  );
}