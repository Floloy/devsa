import React from 'react';
import { cn } from '@/lib/utils';

type CardVariant = 'service' | 'testimonial' | 'benefit' | 'default' | 'elevated' | 'outlined';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Visual treatment for the card. */
  variant?: CardVariant;
  /** Main heading for the card. */
  title?: string;
  /** Supporting text shown below the title. */
  subtitle?: string;
  /** Optional small label displayed above the title. */
  eyebrow?: string;
  /** Optional leading icon or visual mark. */
  icon?: React.ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
  service: 'border-primary/10 bg-surface',
  testimonial: 'border-dark/10 bg-surface/95',
  benefit: 'border-accent/60 bg-accent/20',
  default: 'border-secondary/10 bg-surface',
  elevated: 'border-secondary/10 bg-surface',
  outlined: 'border-dark/15 bg-transparent',
};

const Card = ({
  variant = 'default',
  title,
  subtitle,
  eyebrow,
  icon,
  className,
  children,
  ...props
}: CardProps) => {
  return (
    <article
      className={cn(
        'group rounded-3xl border p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated md:p-7',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {(eyebrow || title || subtitle || icon) && (
        <header className="mb-4 space-y-2">
          {icon && <div className="inline-flex rounded-2xl bg-accent/40 p-3 text-primary">{icon}</div>}
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">{eyebrow}</p>}
          {title && <h3 className="font-serif text-2xl font-semibold text-dark">{title}</h3>}
          {subtitle && <p className="max-w-prose text-sm leading-6 text-secondary">{subtitle}</p>}
        </header>
      )}
      <div className="text-sm leading-7 text-secondary md:text-base">{children}</div>
    </article>
  );
};

export default Card;