import type { Metadata } from 'next';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Política de Cookies',
  description: 'Información sobre el uso de cookies y tecnologías similares en el sitio de DEVSA.',
  path: '/cookies',
  image: '/images/og-default.svg',
});

export default function CookiesPage() {
  return (
    <SectionContainer background="light" width="md" className="pt-14 md:pt-20">
      <SectionHeading eyebrow="Legal" title="Política de Cookies" subtitle="Última actualización: 30 de noviembre de 2026" />
      <div className="mt-8 space-y-6 text-sm leading-7 text-secondary">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">1. ¿Qué son las cookies?</h2>
          <p className="mt-2">Las cookies son pequeños archivos que determinados sitios web pueden almacenar en el dispositivo del visitante para recordar información y facilitar la navegación.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">2. Uso de cookies en DEVSA</h2>
          <p className="mt-2">El sitio está diseñado como una página informativa y comercial. Actualmente no utiliza herramientas de seguimiento publicitario ni servicios de analítica como Google Analytics o Meta Pixel.</p>
          <p className="mt-2">Podrá utilizar únicamente cookies o tecnologías técnicas estrictamente necesarias para garantizar su funcionamiento, seguridad y correcta visualización.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">3. Servicios de terceros</h2>
          <p className="mt-2">El sitio puede incluir enlaces a plataformas externas. El uso de estos servicios se rige por las políticas de sus respectivos proveedores.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">4. Administración de cookies</h2>
          <p className="mt-2">Puedes revisar y administrar las cookies desde las opciones de configuración de tu navegador. La desactivación de determinadas cookies técnicas podría afectar el funcionamiento del sitio.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">5. Actualizaciones</h2>
          <p className="mt-2">Esta política podrá modificarse si se incorporan nuevas funcionalidades, herramientas de análisis, publicidad o servicios de terceros que utilicen cookies.</p>
        </section>
      </div>
    </SectionContainer>
  );
}
