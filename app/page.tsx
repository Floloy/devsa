import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BarChart2, CheckCircle2, FileText, Users } from 'lucide-react';
import MisionVisionSlider from '@/components/ui/MisionVisionSlider';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/ui/ServiceCard';
import { ROUTES } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Inicio',
  description:
    'Contadora pública en Perú. Tu negocio ordenado, tus impuestos al día y tu tranquilidad garantizada.',
  path: '/',
  image: '/images/og-default.svg',
});

const serviceCards = [
  {
    icon: <BarChart2 size={26} strokeWidth={1.8} />,
    title: '¿Quieres evitar multas y pagos de más a SUNAT?',
    description:
      'Gestiono tus declaraciones mensuales y anuales para que cumplas puntualmente sin multas ni sorpresas.',
  },
  {
    icon: <FileText size={26} strokeWidth={1.8} />,
    title: '¿Pierdes clientes por no emitir facturas correctamente?',
    description:
      'Emito correctamente tus comprobantes electrónicos para que no pierdas ninguna venta.',
  },
  {
    icon: <Users size={26} strokeWidth={1.8} />,
    title: '¿Tienes empleados y no sabes cómo pagarles bien?',
    description:
      'Calculo CTS, gratificaciones y ESSALUD para que cumplas con tus trabajadores sin errores.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="w-full bg-[#FFF7ED]">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 py-8 sm:px-6 md:py-11 lg:grid-cols-[0.9fr_1.2fr_0.9fr] lg:gap-1 lg:px-8">
          <div className="flex min-h-[260px] items-center justify-start lg:min-h-[520px]">
            <div className="relative -ml-10 h-[240px] w-full max-w-[300px] lg:-ml-30 lg:h-[500px] lg:max-w-[432px]">
              <Image
                src="/images/logo-gqs.png"
                alt="Logo GQS — Graciela Quipuzco Sánchez Contadora"
                fill
                sizes="(min-width: 1024px) 32vw, 240px"
                className="object-contain object-left"
                priority
              />
            </div>
          </div>

          <div className="flex min-h-[260px] flex-col items-center justify-end px-2 pb-2 text-center lg:min-h-[520px] lg:px-3 lg:pb-10">
            <h1 className="font-serif text-xl font-bold tracking-tight text-dark md:text-2xl lg:text-[2rem]">
              Tu contadora de confianza
            </h1>
            <div className="mt-4 h-1 w-12 rounded-full bg-primary" />
            <p className="mt-4 max-w-2xl text-sm leading-6 text-secondary md:text-[0.95rem] lg:text-base">
              Deja de enredarte con SUNAT, de preocuparte por multas o de perder tiempo en trámites que no entiendes.
              Conmigo llevas tus cuentas al día, cumples con tus obligaciones y te enfocas en hacer crecer tu negocio.
            </p>
          </div>

          <div className="flex min-h-[260px] items-center justify-end lg:min-h-[520px]">
            <div className="mr-[-2.5rem] flex w-full max-w-[280px] flex-col items-center lg:-mr-32 lg:max-w-[380px]">
              <div className="relative h-[220px] w-full lg:h-[450px]">
                <Image
                  src="/images/contador.png"
                  alt="Graciela Quipuzco Sánchez - Contadora Pública en Perú"
                  fill
                  sizes="(min-width: 1024px) 28vw, 220px"
                  className="object-contain object-right-bottom"
                />
              </div>

              <Link
                href={ROUTES.CONTACT}
                className="mt-5 lg:ml-12 inline-flex h-12 items-center justify-center rounded-full border-2 border-primary px-7 text-base font-semibold text-primary transition-colors duration-200 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
              >
                Contáctame
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-8 md:py-10">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-5 px-4 text-center sm:px-6 md:flex-row md:flex-wrap md:justify-center md:gap-8 lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-dark">
            <CheckCircle2 size={20} className="text-primary" />
            <span>Sin multas de SUNAT</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-dark">
            <CheckCircle2 size={20} className="text-primary" />
            <span>Sin errores en planillas</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-dark">
            <CheckCircle2 size={20} className="text-primary" />
            <span>Sin perder tiempo en trámites</span>
          </div>
        </div>

        <div className="mt-8 px-4 sm:px-6 lg:px-8">
          <MisionVisionSlider />
        </div>
      </section>

      {/* ── ¿En qué te puedo ayudar? ─────────────────────────────────────── */}
      <SectionContainer background="white" width="xl">
        <SectionHeading
          eyebrow="Servicios"
          title="¿En qué te puedo ayudar?"
          subtitle="Soluciones contables para MYPEs en Perú"
          alignment="center"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {serviceCards.map((card) => (
            <ServiceCard
              key={card.title}
              icon={card.icon}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </SectionContainer>
    </>
  );
}
