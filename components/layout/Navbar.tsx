'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { APP_NAME, ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';

type NavItem = {
  label: string;
  href: string;
};

const navigationItems: NavItem[] = [
  { label: 'Inicio', href: ROUTES.HOME },
  { label: 'Servicios', href: ROUTES.SERVICES },
  { label: 'Nosotros', href: ROUTES.ABOUT },
  { label: 'Beneficios', href: ROUTES.BENEFITS },
  { label: 'Contacto', href: ROUTES.CONTACT },
];

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: (
      <path d="M4.98 3.5A2.48 2.48 0 1 1 0 3.5a2.48 2.48 0 0 1 4.98 0ZM.43 8.5h4.1V24h-4.1V8.5Zm7.19 0h3.94v2.12h.06c.55-1.04 1.9-2.12 3.92-2.12 4.19 0 4.96 2.76 4.96 6.34V24h-4.1v-7.92c0-1.89-.03-4.32-2.64-4.32-2.65 0-3.05 2.07-3.05 4.18V24h-4.09V8.5Z" />
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: <path d="M13.5 24v-9h3l.5-3.5h-3.5V9.2c0-1 .3-1.7 1.8-1.7H17V4.4c-.4 0-1.8-.2-3.4-.2-3.4 0-5.6 2.1-5.6 5.8v3.5H5v3.5h3v9h5.5Z" />,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/51999999999',
    icon: (
      <path d="M20.5 3.5A11.6 11.6 0 0 0 2.2 17.7L1 24l6.4-1.7A11.6 11.6 0 1 0 20.5 3.5Zm-8.9 18a9.5 9.5 0 0 1-4.8-1.3l-.3-.2-3.8 1 1-3.7-.2-.3A9.5 9.5 0 1 1 11.6 21.5Zm5.4-6.9c-.3-.1-1.9-1-2.2-1.1-.3-.1-.5-.1-.7.1l-1 .7c-.2.1-.4.2-.7.1a7.9 7.9 0 0 1-2.3-1.4 8.7 8.7 0 0 1-1.6-2c-.2-.3 0-.5.1-.7l.5-.6c.1-.2.1-.4 0-.6-.1-.2-.7-1.7-1-2.2-.3-.5-.6-.4-.8-.4h-.6c-.2 0-.6.1-.9.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.1 3 .1.2 2 3.2 4.9 4.5.7.3 1.3.5 1.8.6.7.2 1.3.2 1.7.1.5-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.2-.3-.2-.6-.3Z" />
    ),
  },
] as const;

const iconButtonClasses =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-surface text-dark transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background';

function SocialIcon({ path }: { path: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      {path}
    </svg>
  );
}

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-soft">
        <span className="text-lg font-bold">C</span>
      </div>
      <div className="leading-tight">
        <p className="font-serif text-xl font-semibold text-dark">{APP_NAME}</p>
        <p className="text-xs uppercase tracking-[0.28em] text-secondary">Asesoría contable</p>
      </div>
    </div>
  );
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setHasScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-transparent bg-[rgba(255,255,255,0.78)] backdrop-blur-xl transition-shadow duration-300',
        hasScrolled && 'border-white/70 shadow-soft',
      )}
    >
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
        <Link href={ROUTES.HOME} className="shrink-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          <BrandMark />
        </Link>

        <div className="hidden items-center justify-center gap-8 lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-dark transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.label}
              className={iconButtonClasses}
            >
              <SocialIcon path={link.icon} />
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-surface text-dark transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:hidden"
          aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={cn(
          'overflow-hidden border-t border-white/70 bg-[rgba(255,255,255,0.94)] lg:hidden',
          'transition-[max-height,opacity,transform] duration-300 ease-out',
          isMenuOpen ? 'max-h-[32rem] opacity-100 translate-y-0' : 'pointer-events-none max-h-0 opacity-0 -translate-y-2',
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-3">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-2xl px-3 py-3 text-base font-medium text-dark transition-colors hover:bg-accent/35 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className={iconButtonClasses}
              >
                <SocialIcon path={link.icon} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;