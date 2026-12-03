'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { ROUTES } from '@/lib/constants';

type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  image: { src: string; alt: string };
};

const AUTO_PLAY_MS = 5000;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'consultoria',
    eyebrow: 'Consultoría IT',
    title: 'Estrategia y',
    highlight: 'Arquitectura',
    description:
      'Roadmaps tecnológicos, auditorías y diseño de soluciones que impulsan la transformación digital del negocio.',
    image: {
      src: '/images/Arquitectura.png',
      alt: 'Centro de operaciones con estrategia y arquitectura tecnológica',
    },
  },
  {
    id: 'cloud',
    eyebrow: 'Cloud Computing',
    title: 'Escala y',
    highlight: 'Rendimiento',
    description:
      'Migraciones y optimización de entornos en la nube con enfoque en seguridad, continuidad y eficiencia operativa.',
    image: {
      src: '/images/Escala.png',
      alt: 'Sala de servidores y escalabilidad de infraestructura en la nube',
    },
  },
  {
    id: 'software',
    eyebrow: 'Software Factory',
    title: 'Productos y',
    highlight: 'Experiencia',
    description:
      'Aplicaciones web y móviles de alto impacto diseñadas para entregar valor real a usuarios y equipos.',
    image: {
      src: '/images/Productos.png',
      alt: 'Productos digitales: tiendas en línea, portales y plataformas web desarrolladas por DEVSA',
    },
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = useMemo(() => HERO_SLIDES, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTO_PLAY_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [slides.length]);

  return (
    <section
      id="hero-carousel"
      className="relative flex min-h-[78vh] w-full overflow-hidden bg-primary text-on-primary"
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;

          return (
            <div
              key={slide.id}
              className={[
                'absolute inset-0 transition-opacity duration-700 ease-in-out',
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0',
              ].join(' ')}
              aria-hidden={!isActive}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/35" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,209,0.18),transparent_38%)]" />

              <div className="relative z-10 flex h-full w-full items-center px-6 py-20 sm:px-8 lg:px-16 xl:px-24">
                <div className="max-w-2xl">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
                    {slide.eyebrow}
                  </span>

                  <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                    {slide.title}{' '}
                    <span className="text-secondary">{slide.highlight}</span>
                  </h1>

                  <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
                    {slide.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={ROUTES.SERVICES}
                      className="inline-flex items-center justify-center rounded-xl bg-secondary px-6 py-3 text-sm font-semibold text-on-secondary shadow-[0_0_24px_rgba(0,107,88,0.28)] transition-transform hover:scale-[1.02]"
                    >
                      Ver Servicios
                    </Link>

                    <Link
                      href={ROUTES.CONTACT}
                      className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      Agendar Consulta
                    </Link>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 right-0 top-20 hidden w-[48%] items-center justify-center pb-10 pr-8 lg:flex xl:pr-16">
                <div className="relative aspect-video w-full max-w-[640px] overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
                  <Image
                    src={slide.image.src}
                    alt={slide.image.alt}
                    fill
                    sizes="(min-width: 1024px) 640px, 0px"
                    priority={index === 0}
                    className="object-cover"
                  />
                </div>
              </div>

            </div>
          );
        })}
      </div>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 lg:bottom-8">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir al slide ${index + 1}`}
              aria-current={isActive}
              className={[
                'h-3 w-3 rounded-full border border-white/40 transition-colors',
                isActive ? 'bg-secondary' : 'bg-white/25',
              ].join(' ')}
            />
          );
        })}
      </div>
    </section>
  );
}
