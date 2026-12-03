import type { Metadata } from 'next';
import Link from 'next/link';
import SectionContainer from '@/components/ui/SectionContainer';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Proyectos',
  description:
    'Casos de éxito y proyectos de DEVSA en retail, finanzas y logística para empresas en Perú.',
  path: '/beneficios',
  image: '/images/og-default.svg',
});

export default function BeneficiosPage() {
  return (
    <>
      <section className="relative py-24 overflow-hidden border-b border-outline-variant/20">
        <div className="absolute inset-0 geometric-bg opacity-30"></div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="max-w-3xl">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-4 block">Portafolio de Excelencia</span>
            <h1 className="font-headline-xl text-headline-xl mb-6 text-primary">Proyectos y Casos de Éxito</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Soluciones de ingeniería de software a medida que impulsan la transformación digital en los sectores más críticos de la economía peruana.
            </p>
          </div>
        </div>
      </section>

      <SectionContainer background="white" width="xl">
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <span className="font-label-md text-label-md text-on-surface-variant mr-2">Filtrar por:</span>
          {['Todos', 'Finanzas', 'Retail', 'Logística'].map((filter, index) => (
            <button
              key={filter}
              type="button"
              className={`px-6 py-2 border-b-2 font-label-md text-label-md transition-all hover:text-primary ${index === 0 ? 'border-secondary text-primary font-bold' : 'border-transparent'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <article className="md:col-span-8 group relative overflow-hidden bg-white border border-outline-variant/50 transition-all duration-500 hover:shadow-xl">
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 relative overflow-hidden bg-linear-to-br from-primary-container/90 via-primary/75 to-secondary/55 min-h-80">
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-on-primary font-label-sm text-label-sm px-3 py-1 rounded-sm">RETAIL</span>
                </div>
              </div>
              <div className="md:w-1/2 p-10 flex flex-col justify-between">
                <div>
                  <h2 className="font-headline-lg text-headline-lg mb-4 text-primary">Omnicanalidad 2.0: Optimización de Inventarios</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="font-label-sm text-label-sm text-secondary uppercase mb-1">Desafío</p>
                      <p className="font-body-md text-body-md text-on-surface-variant">Sincronización en tiempo real de stock entre 45 tiendas físicas y e-commerce.</p>
                    </div>
                    <div>
                      <p className="font-label-sm text-label-sm text-secondary uppercase mb-1">Solución</p>
                      <p className="font-body-md text-body-md text-on-surface-variant">Arquitectura basada en microservicios sobre AWS con procesamiento event-driven.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-outline-variant/30">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-primary">99.8%</div>
                    <div className="text-sm font-label-sm text-on-surface-variant uppercase">Precisión de Inventario</div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="md:col-span-4 bg-primary text-on-primary p-10 flex flex-col justify-between border border-primary hover:bg-on-primary-fixed-variant transition-colors">
            <div>
              <span className="font-label-sm text-label-sm text-secondary-fixed mb-6 block uppercase tracking-widest">FINANZAS</span>
              <h2 className="font-headline-md text-headline-md mb-4 text-white leading-tight">Plataforma de Microcréditos Inmediatos</h2>
              <p className="font-body-md text-body-md text-surface-variant mb-6">Desarrollo de un motor de scoring crediticio basado en algoritmos de IA para banca tradicional.</p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Icon name="bolt" className="h-5 w-5 text-secondary-fixed" />
                  <span className="text-sm">Aprobación en &lt; 2 minutos</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="trending_up" className="h-5 w-5 text-secondary-fixed" />
                  <span className="text-sm">+40% en colocaciones</span>
                </div>
              </div>
            </div>
            <div className="mt-12">
              <Link href={ROUTES.CONTACT} className="flex items-center gap-2 font-label-md text-label-md text-secondary-fixed hover:underline">
                <span className="inline-flex items-center gap-2">
                  <span>VER CASO COMPLETO</span>
                  <Icon name="arrow_forward" className="h-5 w-5" />
                </span>
              </Link>
            </div>
          </article>

          <article className="md:col-span-4 relative overflow-hidden border border-outline-variant/50 bg-white">
            <div className="h-64 relative bg-linear-to-br from-primary-container/85 via-primary/75 to-secondary/55"></div>
            <div className="p-8">
              <span className="font-label-sm text-label-sm text-secondary mb-3 block uppercase">LOGÍSTICA</span>
              <h2 className="font-headline-md text-headline-md mb-4 text-primary">Trazabilidad en Última Milla</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">Reducción de tiempos de entrega mediante ruteo inteligente dinámico.</p>
              <div className="bg-surface-container-low p-4 border-l-4 border-secondary">
                <div className="text-2xl font-bold text-primary">-25%</div>
                <div className="text-xs font-label-sm text-on-surface-variant uppercase">Costos Operativos</div>
              </div>
            </div>
          </article>

          <article className="md:col-span-8 relative bg-white border border-outline-variant/50 overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 p-10 flex flex-col justify-center">
              <span className="font-label-sm text-label-sm text-secondary mb-4 block uppercase tracking-widest">FINANZAS</span>
              <h2 className="font-headline-lg text-headline-lg mb-6 text-primary">Core Banking Modernization</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">Migración de sistemas heredados (Mainframe) a arquitectura Cloud Native sin interrupción del servicio.</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xl font-bold text-primary">0%</div>
                  <div className="text-xs font-label-sm text-on-surface-variant">Downtime durante migración</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-primary">3x</div>
                  <div className="text-xs font-label-sm text-on-surface-variant">Velocidad de transacciones</div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 relative bg-surface-container">
              <div className="w-full h-full min-h-80 bg-linear-to-br from-primary-container/90 via-primary/80 to-secondary/60"></div>
              <div className="absolute inset-0 bg-linear-to-r from-white via-transparent to-transparent"></div>
            </div>
          </article>
        </div>
      </SectionContainer>

      <SectionContainer background="primary" width="xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '+150', label: 'Proyectos Entregados' },
            { value: '98%', label: 'Client Retention' },
            { value: '10+', label: 'Años de Experiencia' },
            { value: '24/7', label: 'Soporte Técnico' },
          ].map((item) => (
            <div key={item.label}>
              <div className="font-headline-xl text-headline-xl text-secondary-fixed mb-2">{item.value}</div>
              <p className="font-label-md text-label-md text-primary-fixed-dim uppercase tracking-widest">{item.label}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer background="white" width="lg">
        <div className="bg-surface-container p-12 md:p-20 relative overflow-hidden border border-outline-variant text-center max-w-4xl mx-auto">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-headline-lg text-headline-lg mb-6 text-primary">¿Listo para escalar su próximo proyecto?</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-10">
              Nuestro equipo de consultores expertos está listo para analizar su desafío técnico y proponer una solución de alto impacto.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link href={ROUTES.CONTACT} className="bg-primary text-on-primary px-8 py-4 font-label-md text-label-md hover:opacity-90 transition-all flex items-center justify-center gap-2">
                <span className="inline-flex items-center gap-2">
                  <span>SOLICITAR AUDITORÍA GRATUITA</span>
                  <Icon name="calendar_today" className="h-5 w-5" />
                </span>
              </Link>
              <Link href={ROUTES.CONTACT} className="border border-primary text-primary px-8 py-4 font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2">
                <span className="inline-flex items-center gap-2">
                  <span>CONTACTAR VENTAS</span>
                  <Icon name="mail" className="h-5 w-5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}