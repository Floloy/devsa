import Link from 'next/link';
import { APP_NAME, ROUTES } from '@/lib/constants';

const serviceLinks = [
  { label: 'Consultoría IT', href: ROUTES.SERVICES },
  { label: 'Cloud Computing', href: ROUTES.SERVICES },
  { label: 'Ciberseguridad', href: ROUTES.SERVICES },
  { label: 'Software Factory', href: ROUTES.SERVICES },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-outline-variant/30 bg-primary-container text-on-primary-fixed-variant">
      <div className="container mx-auto px-5 py-7 sm:px-8 lg:px-12 lg:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="mb-2 font-headline-md text-headline-md font-bold text-white">{APP_NAME}</div>
            <p className="mb-3 max-w-md text-sm leading-6 text-surface-variant opacity-80">
              Elevando el estándar tecnológico de las empresas peruanas a través de innovación constante y arquitectura de software de clase mundial.
            </p>
          </div>
          <div className="lg:col-span-2">
            <h5 className="mb-2 font-label-md text-label-md font-bold uppercase text-white">Servicios</h5>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-surface-variant">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-secondary-fixed transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h5 className="mb-2 font-label-md text-label-md font-bold uppercase text-white">Información legal</h5>
            <ul className="flex flex-col gap-y-2 text-xs text-surface-variant">
              <li><Link href={ROUTES.LEGAL_NOTICE} className="hover:text-secondary-fixed transition-colors">Aviso legal</Link></li>
              <li><Link href={ROUTES.PRIVACY} className="hover:text-secondary-fixed transition-colors">Política de privacidad</Link></li>
              <li><Link href={ROUTES.COOKIES} className="hover:text-secondary-fixed transition-colors">Política de cookies</Link></li>
              <li><Link href={ROUTES.TERMS} className="hover:text-secondary-fixed transition-colors">Términos y condiciones</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h5 className="mb-2 font-label-md text-label-md font-bold uppercase text-white">Ubicación</h5>
            <p className="mb-1 text-sm leading-6 text-surface-variant opacity-80">
              Trujillo, La Libertad, Perú
            </p>
            <p className="text-sm leading-6 text-surface-variant opacity-80">
              contacto@devsa.pe<br/>
              +51 955 594 411
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-outline/10 pt-3 md:flex-row md:items-center">
          <p className="text-xs text-surface-variant opacity-60">
            &copy; {currentYear} DESARROLLO ESTRATEGIA SOLUCIONES AVANZADAS S.A.C. Trujillo, Peru. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

