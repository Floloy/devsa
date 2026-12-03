'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';

type NavItem = {
  label: string;
  href: string;
};

const navigationItems: NavItem[] = [
  { label: 'Inicio', href: ROUTES.HOME },
  { label: 'Servicios', href: ROUTES.SERVICES },
  { label: 'Nosotros', href: ROUTES.ABOUT },
  { label: 'Contacto', href: ROUTES.CONTACT },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();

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
        'fixed top-0 w-full z-50 bg-primary/95 backdrop-blur-md border-b border-white/15 transition-shadow duration-300',
        hasScrolled && 'shadow-sm',
      )}
    >
      <nav className="container mx-auto flex w-full items-center justify-between gap-4 px-5 sm:px-6 lg:px-8 h-20" aria-label="Navegación principal">
        <Link
          href={ROUTES.HOME}
          className="-ml-4 shrink-0 sm:-ml-8 lg:-ml-40"
          aria-label="DEVSA - Inicio"
        >
          <Image
            src="/images/DevsaInvertido.png"
            alt="DEVSA - Innovación tecnológica"
            width={420}
            height={126}
            priority
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        <div className="hidden items-center justify-center gap-8 lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={cn(
                'font-label-md text-label-md transition-colors pb-1 border-b-2 border-transparent',
                pathname === item.href
                  ? 'text-secondary-container border-secondary-container'
                  : 'text-white/85 hover:text-white',
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href={ROUTES.CONTACT}
          className="hidden lg:inline-flex bg-white text-primary px-6 py-2.5 rounded-lg font-label-md text-label-md hover:bg-white/90 active:scale-95 transition-all"
        >
          Solicitar Consultoría
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors lg:hidden"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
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
          'overflow-hidden border-t border-white/15 bg-primary lg:hidden',
          'transition-[max-height,opacity,transform] duration-300 ease-out',
          isMenuOpen ? 'max-h-[32rem] opacity-100 translate-y-0' : 'pointer-events-none max-h-0 opacity-0 -translate-y-2',
        )}
      >
        <div className="container mx-auto flex w-full flex-col gap-6 px-5 sm:px-6 lg:px-8 py-6">
          <div className="grid gap-3">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-3 font-body-md text-body-md transition-colors',
                  pathname === item.href
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'text-white/90 hover:bg-white/10 hover:text-white',
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href={ROUTES.CONTACT}
            onClick={() => setIsMenuOpen(false)}
            className="bg-white text-primary px-6 py-3 rounded-lg font-label-md text-label-md hover:bg-white/90 transition-all text-center"
          >
            Solicitar Consultoría
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;