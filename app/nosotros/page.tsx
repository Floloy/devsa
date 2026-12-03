import type { Metadata } from 'next';
import Image from 'next/image';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Nosotros',
  description:
    'Conoce a DEVSA, equipo de desarrollo de software en Trujillo, Peru, especializado en soluciones tecnologicas para profesionales y empresas.',
  path: '/nosotros',
  image: '/images/og-default.svg',
});

export default function NosotrosPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-primary text-on-primary">
        <div className="absolute inset-0">
          <Image
            src="/images/NosotrosFondo.webp"
            alt="Vista aérea de la ciudad peruana donde DEVSA acompaña a sus clientes"
            fill
            priority
            sizes="100vw"
            className="object-cover animate-rise-in"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a192f_0%,rgba(10,25,47,0.98)_42%,rgba(10,25,47,0.78)_68%,rgba(10,25,47,0.25)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(95,251,214,0.2),transparent_34%)]" />
        </div>

        <div className="relative z-10 min-h-screen px-5 pb-20 pt-28 sm:px-8 lg:px-12 lg:pt-32">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl animate-reveal-up">
              <span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-widest mb-4 block">
                Sobre Nosotros
              </span>
              <div className="max-w-2xl space-y-4 text-sm font-medium leading-[1.7] text-[#E2E8F0] sm:text-base animate-reveal-up-delay">
                <p>
                  Somos un equipo de desarrollo de software ubicado en Trujillo, Perú, comprometido con acercar la tecnología a profesionales, emprendedores y empresas que buscan crecer y mejorar su forma de trabajar.
                </p>
                <p>
                  Trabajamos junto a profesionales independientes y negocios de todos los sectores, desde abogados y contadores hasta micro y pequeñas empresas, desarrollando soluciones tecnológicas adaptadas a sus necesidades reales.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 animate-reveal-up-delay">
              <article className="rounded-2xl border border-white/25 bg-white/90 p-8 text-on-surface shadow-2xl backdrop-blur-md md:p-10">
                <span className="mb-4 block font-label-md text-label-md uppercase tracking-widest text-secondary">
                  Misión
                </span>
                <h2 className="mb-5 font-headline-lg text-headline-lg text-primary">
                  Impulsar el crecimiento tecnológico
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Impulsar el crecimiento de profesionales y empresas peruanas mediante soluciones tecnológicas accesibles, eficientes y a medida, simplificando procesos y convirtiendo ideas en herramientas que generen valor.
                </p>
              </article>

              <article className="rounded-2xl border border-white/25 bg-white/90 p-8 text-on-surface shadow-2xl backdrop-blur-md md:p-10">
                <span className="mb-4 block font-label-md text-label-md uppercase tracking-widest text-secondary">
                  Visión
                </span>
                <h2 className="mb-5 font-headline-lg text-headline-lg text-primary">
                  Ser el aliado tecnológico de referencia
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Ser un aliado tecnológico de referencia para profesionales y empresas del Perú, reconocidos por nuestra cercanía, calidad de desarrollo y capacidad para transformar necesidades en soluciones innovadoras.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
  );
}