'use client';

import { useEffect, useState } from 'react';

type Slide = {
  label: 'Misión' | 'Visión';
  title: string;
  description: string;
};

const FALLBACK_SLIDE: Slide = {
  label: 'Misión',
  title: 'Acompañar a cada emprendedor',
  description:
    'Brindo asesoría contable personalizada para que cada MYPE en Perú opere con orden, cumpla sus obligaciones y crezca con seguridad financiera.',
};

const SLIDES: Slide[] = [
  {
    label: 'Misión',
    title: 'Acompañar a cada emprendedor',
    description:
      'Brindo asesoría contable personalizada para que cada MYPE en Perú opere con orden, cumpla sus obligaciones y crezca con seguridad financiera.',
  },
  {
    label: 'Visión',
    title: 'Ser tu aliada estratégica',
    description:
      'Que cada emprendedor peruano tenga acceso a una contadora confiable que lo guíe, lo proteja de sanciones y lo ayude a tomar mejores decisiones para su negocio.',
  },
];

const AUTO_PLAY_MS = 4000;
const ANIMATION_MS = 500;

export default function MisionVisionSlider() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [previousSlideIndex, setPreviousSlideIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const intervalId = setInterval(() => {
      setCurrentSlideIndex((current) => {
        setPreviousSlideIndex(current);
        return (current + 1) % SLIDES.length;
      });
    }, AUTO_PLAY_MS);

    return () => {
      clearInterval(intervalId);
    };
  }, [isPaused]);

  useEffect(() => {
    if (previousSlideIndex === null) {
      return;
    }

    const timeoutId = setTimeout(() => {
      setPreviousSlideIndex(null);
    }, ANIMATION_MS);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [previousSlideIndex, currentSlideIndex]);

  const goToSlide = (nextSlideIndex: number) => {
    if (nextSlideIndex === currentSlideIndex) {
      return;
    }

    setPreviousSlideIndex(currentSlideIndex);
    setCurrentSlideIndex(nextSlideIndex);
  };

  const currentSlide = SLIDES[currentSlideIndex] ?? FALLBACK_SLIDE;
  const previousSlide = previousSlideIndex !== null ? (SLIDES[previousSlideIndex] ?? null) : null;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="relative min-h-[200px] overflow-hidden rounded-lg border border-primary/10 bg-[#FFF7ED] p-10 shadow-soft md:p-14">
        {previousSlide && (
          <article
            key={`previous-${previousSlideIndex}-${currentSlideIndex}`}
            className="absolute inset-0 flex min-h-[200px] flex-col justify-center p-10 md:p-14 animate-slide-out-left"
            aria-hidden="true"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">{previousSlide.label}</p>
            <h3 className="mt-3 font-serif text-3xl font-bold tracking-tight text-dark">{previousSlide.title}</h3>
            <p className="mt-4 text-base leading-8 text-secondary">{previousSlide.description}</p>
          </article>
        )}

        <article
          key={`current-${currentSlideIndex}`}
          className={`relative flex min-h-[200px] flex-col justify-center ${
            previousSlide ? 'animate-slide-in-right' : ''
          }`}
          aria-live="polite"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">{currentSlide.label}</p>
          <h3 className="mt-3 font-serif text-3xl font-bold tracking-tight text-dark">{currentSlide.title}</h3>
          <p className="mt-4 text-base leading-8 text-secondary">{currentSlide.description}</p>
        </article>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentSlideIndex;

          return (
            <button
              key={slide.label}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${isActive ? 'bg-primary' : 'bg-secondary/25'}`}
              aria-label={`Ir al slide ${slide.label}`}
              aria-pressed={isActive}
            />
          );
        })}
      </div>

      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => setIsPaused((current) => !current)}
          className="rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-dark transition-colors hover:bg-primary/10"
          aria-label="Pausar"
        >
          {isPaused ? 'Reanudar' : 'Pausar'}
        </button>
      </div>
    </div>
  );
}
