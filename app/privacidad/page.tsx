import type { Metadata } from 'next';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Política de Privacidad',
  description:
    'Política de privacidad de DEVSA conforme a la Ley N. 29733 y sus disposiciones aplicables.',
  path: '/privacidad',
  image: '/images/og-default.svg',
});

export default function PrivacyPage() {
  return (
    <SectionContainer background="light" width="md" className="pt-14 md:pt-20">
      <h1 className="sr-only">Política de Privacidad</h1>
      <SectionHeading
        eyebrow="Legal"
        title="Política de Privacidad"
        subtitle="Última actualización: 30 de noviembre de 2026"
      />

      <div className="mt-8 space-y-6 text-sm leading-7 text-secondary">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">1. Responsable del tratamiento</h2>
          <p className="mt-2">
            El responsable del tratamiento es DESARROLLO ESTRATEGIA SOLUCIONES AVANZADAS S.A.C., que opera comercialmente bajo la marca DEVSA, con domicilio en Trujillo, La Libertad, Perú. RUC N.º 20616722353.
          </p>
          <p className="mt-2">Para consultas sobre datos personales puedes escribir a <strong>contacto@devsa.pe</strong>.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">2. Datos personales que podemos recopilar</h2>
          <p className="mt-2">Cuando una persona se comunica voluntariamente con nosotros podemos recibir nombre y apellidos, número de teléfono, nombre o información de la empresa, correo electrónico, mensajes, documentos y archivos relacionados con una consulta o proyecto.</p>
          <p className="mt-2">DEVSA no solicita intencionalmente datos personales sensibles para el simple contacto comercial.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">3. Finalidades del tratamiento</h2>
          <p className="mt-2">
            Los datos pueden utilizarse para atender consultas, brindar orientación sobre los servicios, preparar cotizaciones y propuestas, coordinar reuniones, gestionar relaciones comerciales o contractuales, atender solicitudes de soporte y cumplir obligaciones legales.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">4. Canales y terceros</h2>
          <p className="mt-2">El contacto puede realizarse mediante WhatsApp y correo electrónico. Estos proveedores pueden tratar datos conforme a sus propias políticas. DEVSA no comercializa ni vende datos personales a terceros.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">5. Conservación</h2>
          <p className="mt-2">Los datos se conservan durante el tiempo necesario para atender la consulta, gestionar una relación comercial o contractual y cumplir obligaciones legales. Las consultas sin relación contractual podrán conservarse hasta doce meses desde la última interacción significativa.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">6. Derechos de los titulares</h2>
          <p className="mt-2">
            Puedes ejercer acceso, rectificación, cancelación, oposición y revocación del consentimiento cuando corresponda mediante una solicitud a <strong>contacto@devsa.pe</strong>, indicando tu nombre, el derecho solicitado y los datos necesarios para identificar la solicitud.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">7. Seguridad y menores de edad</h2>
          <p className="mt-2">DEVSA adopta medidas técnicas y organizativas razonables. Ningún medio electrónico puede garantizar seguridad absoluta. Los servicios están dirigidos principalmente a personas adultas y organizaciones.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">8. Legislación aplicable</h2>
          <p className="mt-2">Esta política se interpreta conforme a la Ley N. 29733, Ley de Protección de Datos Personales, su reglamento aprobado mediante Decreto Supremo N. 016-2024-JUS y demás disposiciones aplicables en Perú.</p>
        </section>
      </div>
    </SectionContainer>
  );
}