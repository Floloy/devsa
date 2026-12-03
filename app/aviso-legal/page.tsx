import type { Metadata } from 'next';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeading from '@/components/ui/SectionHeading';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Aviso Legal',
  description: 'Información legal y condiciones generales de uso del sitio web de DEVSA.',
  path: '/aviso-legal',
  image: '/images/og-default.svg',
});

export default function LegalNoticePage() {
  return (
    <SectionContainer background="light" width="md" className="pt-14 md:pt-20">
      <SectionHeading eyebrow="Legal" title="Aviso Legal" subtitle="Última actualización: 30 de noviembre de 2026" />
      <div className="mt-8 space-y-6 text-sm leading-7 text-secondary">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">1. Información del titular</h2>
          <p className="mt-2">Este sitio web es titularidad de DESARROLLO ESTRATEGIA SOLUCIONES AVANZADAS S.A.C., que desarrolla sus actividades comerciales bajo la marca DEVSA. RUC N.º 20616722353. Domicilio: Trujillo, La Libertad, Perú.</p>
          <p className="mt-2">Correo: <strong>contacto@devsa.pe</strong>. Ubicación: Trujillo, La Libertad, Perú.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">2. Objeto del sitio web</h2>
          <p className="mt-2">El sitio presenta información institucional y comercial sobre DEVSA y sus servicios de desarrollo de software, consultoría tecnológica, inteligencia artificial, automatización, infraestructura y computación en la nube. La información publicada tiene carácter informativo y comercial.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">3. Condiciones de uso</h2>
          <p className="mt-2">El visitante se compromete a utilizar el sitio de manera responsable y conforme a la legislación peruana. Queda prohibido usarlo para actividades ilícitas, vulnerar su seguridad, introducir código malicioso o extraer información de manera automatizada sin autorización.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">4. Propiedad intelectual</h2>
          <p className="mt-2">Los textos, imágenes, logotipos, elementos gráficos y diseños propios están protegidos por la legislación aplicable. Su reproducción o utilización comercial requiere autorización, salvo usos permitidos por la ley.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">5. Enlaces externos</h2>
          <p className="mt-2">El sitio puede incluir enlaces a servicios de terceros. DEVSA no controla sus contenidos, disponibilidad ni políticas. El acceso se realiza bajo las condiciones de cada proveedor.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">6. Disponibilidad y responsabilidad</h2>
          <p className="mt-2">DEVSA realiza esfuerzos razonables para mantener el sitio disponible y actualizado, pero no garantiza ausencia de interrupciones o errores. La información publicada no sustituye una evaluación particular de las necesidades de cada cliente.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold text-dark">7. Legislación aplicable</h2>
          <p className="mt-2">Este aviso legal se rige por las leyes de la República del Perú.</p>
        </section>
      </div>
    </SectionContainer>
  );
}
