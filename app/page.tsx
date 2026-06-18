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
        <div className="mx-auto grid w-full max-w-7xl items-center gap-2 px-4 pt-0 pb-3 sm:px-6 md:grid-cols-2 md:gap-6 md:pt-0 md:pb-6 lg:px-8">
          <div className="order-first flex justify-center md:order-last md:justify-end">
            <div className="relative h-[240px] w-[240px] sm:h-[260px] sm:w-[260px] md:h-[420px] md:w-[360px] lg:h-[500px] lg:w-[420px]">
              <Image
                src="/images/contador.png"
                alt="Graciela Quipuzco Sánchez - Contadora Pública en Perú"
                fill
                sizes="(min-width: 1024px) 420px, (min-width: 768px) 360px, 240px"
                className="-translate-y-2 rounded-2xl object-contain object-top md:-translate-y-3 md:rounded-none"
                priority
              />
            </div>
          </div>

          <div className="order-last flex flex-col items-center gap-0 text-center md:order-first md:items-center md:gap-0 md:text-center">
            <Image
              src="/images/logo-gqs.png"
              alt="Logo GQS"
              width={440}
              height={440}
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 320px, 180px"
              quality={100}
              className="-mt-6 md:-mt-3 lg:-mt-30 w-[180px] md:w-[320px] lg:w-[440px] h-auto"
              priority
            />

            <h1 className="-mt-8 md:-mt-12 lg:-mt-16 font-serif text-sm font-bold tracking-tight text-dark md:text-base lg:text-lg">
              Tu contadora de confianza
            </h1>

            <p className="max-w-xl text-[11px] leading-5 text-secondary md:text-xs lg:text-sm">
              Deja de enredarte con SUNAT, de preocuparte por multas o de perder tiempo en trámites que no entiendes.
              Conmigo llevas tus cuentas al día, cumples con tus obligaciones y te enfocas en hacer crecer tu negocio.
            </p>

            <div className="mt-3 h-1 w-10 rounded-full bg-primary" />

            <Link
              href={ROUTES.CONTACT}
              className="mt-4 inline-flex h-11 items-center justify-center rounded-full border-2 border-primary px-7 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 md:h-12 md:text-base"
            >
              Contáctame
            </Link>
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
