import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Servicios',
  description:
    'Servicios de desarrollo de software, facturación electrónica, inteligencia artificial, automatización, cloud y consultoría tecnológica en Perú.',
  path: '/servicios',
  image: '/images/og-default.svg',
});

const WHATSAPP_URL = 'https://wa.me/51955594411';

const services = [
  {
    number: '01',
    icon: 'developer_mode_tv' as const,
    title: 'Desarrollo de software a medida',
    headline: 'Tu negocio tiene necesidades únicas. Tu software también debería tenerlas.',
    description:
      'Creamos sistemas web, plataformas de gestión y aplicaciones adaptadas a la forma en que trabajas. Convertimos tus ideas y necesidades en herramientas digitales que simplifican procesos y facilitan el crecimiento de tu negocio.',
    solutions: [
      'Sistemas de gestión empresarial',
      'Plataformas web y aplicaciones',
      'Sistemas de inventario, ventas y clientes',
      'Desarrollo de sistemas personalizados',
      'Integración de sistemas y APIs',
      'Modernización de aplicaciones existentes',
    ],
  },
  {
    number: '02',
    icon: 'analytics' as const,
    title: 'Facturación electrónica',
    headline: 'Emite comprobantes electrónicos y simplifica la gestión de tu negocio.',
    description:
      'Desarrollamos e implementamos soluciones de facturación electrónica adaptadas a las necesidades de profesionales y empresas peruanas, considerando los requerimientos técnicos y tributarios aplicables.',
    solutions: [
      'Implementación de sistemas de facturación electrónica',
      'Emisión de facturas y boletas electrónicas',
      'Integración con servicios de SUNAT',
      'Integración con ventas e inventario',
      'Automatización de procesos de facturación',
      'Consulta y gestión de comprobantes',
    ],
  },
  {
    number: '03',
    icon: 'psychology' as const,
    title: 'Inteligencia artificial y automatización',
    headline: 'Haz que la tecnología trabaje por ti.',
    description:
      'Incorporamos inteligencia artificial y automatización para reducir tareas repetitivas, agilizar la atención y aprovechar mejor la información de tu negocio.',
    solutions: [
      'Chatbots y asistentes virtuales',
      'Atención automatizada con inteligencia artificial',
      'Automatización de procesos administrativos',
      'Integración de IA en sistemas existentes',
      'Procesamiento y organización de información',
      'Asistentes inteligentes para negocios',
    ],
  },
  {
    number: '04',
    icon: 'cloud_queue' as const,
    title: 'Cloud e infraestructura tecnológica',
    headline: 'Tu negocio necesita una infraestructura preparada para crecer.',
    description:
      'Implementamos y configuramos entornos tecnológicos para que tus aplicaciones y sistemas funcionen de manera confiable, segura y eficiente.',
    solutions: [
      'Despliegue de aplicaciones web',
      'Configuración de servidores y alojamiento',
      'Implementación de servicios cloud',
      'Bases de datos y almacenamiento',
      'Automatización de despliegues',
      'Mantenimiento y optimización',
    ],
  },
  {
    number: '05',
    icon: 'groups' as const,
    title: 'Consultoría tecnológica',
    headline: 'No necesitas saber de tecnología para tomar buenas decisiones.',
    description:
      'Te asesoramos para identificar qué herramientas, sistemas y soluciones pueden ayudarte a mejorar tu negocio, evaluando tus necesidades y proponiendo alternativas acordes con tus objetivos y presupuesto.',
    solutions: [
      'Evaluación de necesidades tecnológicas',
      'Planificación de proyectos digitales',
      'Selección de herramientas y tecnologías',
      'Diseño de soluciones y arquitectura',
      'Digitalización de procesos',
      'Evaluación de automatización',
    ],
  },
  {
    number: '06',
    icon: 'settings_suggest' as const,
    title: 'Soporte y mantenimiento tecnológico',
    headline: 'Seguimos contigo después de implementar tu solución.',
    description:
      'Te acompañamos para mantener tus sistemas funcionando, resolver problemas técnicos y realizar mejoras conforme evolucionan las necesidades de tu negocio.',
    solutions: [
      'Mantenimiento de aplicaciones',
      'Corrección de errores y mejoras',
      'Integración de nuevas funcionalidades',
      'Revisión de rendimiento y seguridad',
      'Asistencia técnica',
      'Acompañamiento tecnológico',
    ],
  },
];

const audiences = [
  {
    icon: 'call' as const,
    title: 'Profesionales independientes',
    description:
      'Abogados, contadores y profesionales de otros sectores que quieren digitalizar su trabajo, automatizar tareas y mejorar la gestión de sus clientes.',
  },
  {
    icon: 'bolt' as const,
    title: 'Emprendedores',
    description:
      'Personas que quieren convertir una idea en una solución digital, iniciar un negocio o mejorar sus procesos mediante tecnología.',
  },
  {
    icon: 'trending_up' as const,
    title: 'Micro y pequeñas empresas',
    description:
      'Negocios que necesitan facturación electrónica, control de inventario, automatización y herramientas para mejorar su gestión.',
  },
  {
    icon: 'schema' as const,
    title: 'Empresas',
    description:
      'Organizaciones que necesitan desarrollar, integrar o modernizar sistemas y fortalecer su infraestructura tecnológica.',
  },
];

const benefits = [
  {
    icon: 'settings_suggest' as const,
    title: 'Soluciones personalizadas',
    description:
      'Analizamos cada necesidad para desarrollar herramientas adaptadas a tu negocio.',
  },
  {
    icon: 'bolt' as const,
    title: 'Tecnología accesible',
    description:
      'Acercamos soluciones útiles considerando las necesidades y posibilidades de cada cliente.',
  },
  {
    icon: 'groups' as const,
    title: 'Acompañamiento cercano',
    description:
      'Mantenemos una comunicación directa durante el desarrollo e implementación del proyecto.',
  },
  {
    icon: 'psychology' as const,
    title: 'Innovación continua',
    description:
      'Incorporamos tecnologías modernas cuando realmente aportan valor al negocio.',
  },
];

export default function ServiciosPage() {
  return (
    <>
      <section className="relative min-h-[78vh] overflow-hidden bg-primary text-on-primary">
        <div className="absolute inset-0">
          <Image
            src="/images/Arquitectura.png"
            alt="Arquitectura tecnológica moderna"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/55" />
        </div>

        <div className="relative z-10 flex min-h-[78vh] items-center py-28">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <span className="mb-5 block font-label-sm text-label-sm uppercase tracking-widest text-secondary-container">
                Nuestros servicios
              </span>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Tecnología pensada para hacer crecer tu negocio.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/80">
                Desarrollamos soluciones digitales que ayudan a profesionales, emprendedores y empresas a trabajar mejor. Desde crear un sistema a medida hasta incorporar inteligencia artificial, automatizar procesos o implementar facturación electrónica, te acompañamos en cada etapa de tu transformación digital.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={ROUTES.CONTACT}
                  className="rounded-xl bg-secondary px-6 py-3 text-sm font-semibold text-on-secondary transition-transform hover:scale-[1.02]"
                >
                  Solicitar asesoría
                </Link>
                <a
                  href="#soluciones"
                  className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Explorar soluciones
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="soluciones" className="bg-surface py-20 lg:py-28">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-14 max-w-3xl">
            <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">
              Servicios principales
            </span>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-primary lg:text-5xl">
              Soluciones para resolver necesidades reales.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group flex flex-col rounded-2xl border border-outline-variant/70 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-xl lg:p-10"
              >
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-surface-container-high text-primary transition-colors group-hover:bg-secondary-container group-hover:text-on-secondary-container">
                    <Icon name={service.icon} className="h-7 w-7" />
                  </div>
                  <span className="font-label-md text-label-md text-secondary">
                    {service.number}
                  </span>
                </div>

                <h3 className="mb-3 text-2xl font-bold leading-tight text-primary">
                  {service.title}
                </h3>
                <h4 className="mb-4 text-lg font-semibold leading-7 text-primary">
                  {service.headline}
                </h4>
                <p className="mb-8 leading-7 text-on-surface-variant">
                  {service.description}
                </p>

                <ul className="mb-8 grid gap-3 sm:grid-cols-2">
                  {service.solutions.map((solution) => (
                    <li key={solution} className="flex items-start gap-2 text-sm leading-6 text-on-surface-variant">
                      <Icon name="check_circle" className="mt-1 h-4 w-4 shrink-0 text-secondary" />
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hola, quiero recibir información sobre ${service.title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 self-start font-label-md text-label-md font-bold text-primary transition-all hover:gap-3 hover:text-secondary"
                >
                  Solicitar información
                  <Icon name="arrow_forward" className="h-5 w-5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-20 lg:py-28">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl">
            <span className="font-label-md text-label-md uppercase tracking-widest text-secondary">
              ¿A quién ayudamos?
            </span>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-primary lg:text-5xl">
              Tecnología para cada etapa de tu negocio.
            </h2>
            <p className="mt-5 text-lg leading-8 text-on-surface-variant">
              No importa si estás comenzando, trabajas de manera independiente o administras una empresa. Podemos ayudarte a encontrar soluciones adaptadas a tus necesidades.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => (
              <article
                key={audience.title}
                className="rounded-2xl border border-outline-variant/60 bg-white p-7"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-secondary-fixed">
                  <Icon name={audience.icon} className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-primary">{audience.title}</h3>
                <p className="leading-7 text-on-surface-variant">{audience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-on-primary lg:py-28">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl">
            <span className="font-label-md text-label-md uppercase tracking-widest text-secondary-container">
              ¿Por qué elegir DEVSA?
            </span>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-white lg:text-5xl">
              Tecnología cercana, soluciones a tu medida.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-white/15 bg-white/5 p-7"
              >
                <Icon name={benefit.icon} className="mb-5 h-8 w-8 text-secondary-fixed" />
                <h3 className="mb-3 text-xl font-bold text-white">{benefit.title}</h3>
                <p className="leading-7 text-white/70">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-outline-variant/60 bg-surface-container p-10 text-center md:p-16">
            <h2 className="text-4xl font-bold leading-tight text-primary lg:text-5xl">
              Tu próximo proyecto puede comenzar con una conversación.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-on-surface-variant">
              Cuéntanos qué necesitas mejorar, qué problema quieres resolver o qué idea tienes en mente. Evaluaremos tu caso y te ayudaremos a encontrar una solución tecnológica adecuada para tu negocio.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hola, quiero conversar sobre un proyecto tecnológico.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-primary px-8 py-4 text-sm font-semibold text-on-primary transition-transform hover:scale-[1.02]"
              >
                Conversar por WhatsApp
              </a>
              <Link
                href={ROUTES.CONTACT}
                className="rounded-xl border border-primary px-8 py-4 text-sm font-semibold text-primary transition-colors hover:bg-surface-container-high"
              >
                Solicitar asesoría
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
