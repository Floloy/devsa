import type { Metadata } from 'next';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Términos y Condiciones',
  description: 'Términos y condiciones de uso del sitio web de DEVSA.',
  path: '/terminos',
  image: '/images/og-default.svg',
});

export default function TermsPage() {
  return (
    <SectionContainer background="light" width="md" className="pt-14 md:pt-20">
      <SectionHeading eyebrow="Legal" title="Términos y Condiciones de Uso" subtitle="Última actualización: 30 de noviembre de 2026" />
      <div className="mt-8 space-y-6 text-sm leading-7 text-secondary">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">1. Aceptación</h2>
          <p className="mt-2">El acceso y uso de este sitio web implica el conocimiento y aceptación de estos términos y condiciones.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">2. Información de los servicios</h2>
          <p className="mt-2">DEVSA ofrece desarrollo de software, consultoría tecnológica, inteligencia artificial, automatización, infraestructura y soluciones en la nube. La información publicada es referencial.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">3. Solicitudes y cotizaciones</h2>
          <p className="mt-2">Las consultas realizadas mediante WhatsApp o correo electrónico no constituyen una contratación ni generan una obligación de aceptar una propuesta comercial. La contratación se formaliza mediante una propuesta, contrato u acuerdo válido entre las partes.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">4. Propiedad intelectual</h2>
          <p className="mt-2">Los contenidos, diseños, marcas y materiales propios pertenecen a sus titulares y están protegidos por la legislación aplicable.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">5. Uso adecuado</h2>
          <p className="mt-2">El visitante se compromete a no realizar actividades que puedan perjudicar el funcionamiento, seguridad o disponibilidad del sitio web.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">6. Servicios de terceros</h2>
          <p className="mt-2">El sitio puede contener enlaces a servicios externos. DEVSA no es responsable de las condiciones, contenidos o políticas de dichos proveedores.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">7. Legislación aplicable</h2>
          <p className="mt-2">Estos términos se rigen por las leyes de la República del Perú.</p>
        </section>
      </div>
    </SectionContainer>
  );
}
