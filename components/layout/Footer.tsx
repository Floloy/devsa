import Link from 'next/link';
import { APP_NAME, ROUTES } from '@/lib/constants';

const navigationLinks = [
  { label: 'Inicio', href: ROUTES.HOME },
  { label: 'Servicios', href: ROUTES.SERVICES },
  { label: 'Nosotros', href: ROUTES.ABOUT },
  { label: 'Beneficios', href: ROUTES.BENEFITS },
  { label: 'Contacto', href: ROUTES.CONTACT },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/70 bg-surface/95">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <div>
              <p className="font-serif text-2xl font-semibold text-dark">{APP_NAME}</p>
              <p className="text-xs uppercase tracking-[0.28em] text-secondary">Asesoría contable</p>
            </div>
            <p className="max-w-sm text-sm leading-7 text-secondary">
              Asesoría contable personal en Perú con atención cercana, orden financiero y una
              experiencia profesional pensada para transmitir confianza.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-dark">Navegación</h3>
            <ul className="space-y-3 text-sm text-secondary">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-dark">Contacto</h3>
            <ul className="space-y-3 text-sm text-secondary">
              <li>Lima, Perú</li>
              <li>
                <a href="tel:+51999999999" className="transition-colors hover:text-primary">
                  +51 999 999 999
                </a>
              </li>
              <li>
                <a href="mailto:contacto@contable.pe" className="transition-colors hover:text-primary">
                  contacto@contable.pe
                </a>
              </li>
              <li>
                <Link href={ROUTES.PRIVACY} className="transition-colors hover:text-primary">
                  Política de Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary/10 pt-6 text-sm text-secondary">
          <p>&copy; {currentYear} {APP_NAME}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
