import type { Metadata } from 'next';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Política de Privacidad',
  description:
    'Política de Privacidad alineada a la Ley N. 29733 de Protección de Datos Personales del Perú.',
  path: '/privacy',
  image: '/images/privacy-hero.svg',
});

export default function PrivacyPage() {
  return (
    <SectionContainer background="light" width="md" className="pt-14 md:pt-20">
      <h1 className="sr-only">Política de Privacidad</h1>
      <SectionHeading
        eyebrow="Legal"
        title="Política de Privacidad"
        subtitle="Tratamiento de datos personales conforme a la Ley N. 29733 y su reglamento en Perú."
      />

      <div className="mt-8 space-y-6 text-sm leading-7 text-secondary">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">1. Responsable del tratamiento</h2>
          <p className="mt-2">
            La empresa es responsable del tratamiento de los datos personales que recopila a través
            de sus canales digitales, incluyendo formularios de contacto y comunicaciones por correo.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">2. Finalidad del uso de datos</h2>
          <p className="mt-2">
            Los datos se utilizan para atender consultas, enviar propuestas de servicio, mantener
            comunicación comercial y mejorar la experiencia de atención al cliente.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">3. Base legal y consentimiento</h2>
          <p className="mt-2">
            El tratamiento se realiza con base en el consentimiento del titular y en el marco de la
            legislación peruana sobre protección de datos personales.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">4. Derechos ARCO</h2>
          <p className="mt-2">
            El titular puede ejercer sus derechos de acceso, rectificación, cancelación y oposición
            escribiendo al correo de contacto publicado en este sitio.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">5. Seguridad de la información</h2>
          <p className="mt-2">
            Se aplican medidas de seguridad técnicas y organizativas razonables para proteger la
            información personal frente a acceso no autorizado, alteración o pérdida.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">6. Actualizaciones</h2>
          <p className="mt-2">
            Esta política puede actualizarse cuando sea necesario. La versión vigente será siempre
            la publicada en esta página.
          </p>
        </section>
      </div>
    </SectionContainer>
  );
}