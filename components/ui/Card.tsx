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
  service: 'border-outline-variant/50 bg-surface',
  testimonial: 'border-outline-variant/30 bg-surface/95',
  benefit: 'border-secondary/30 bg-secondary-container/20',
  default: 'border-outline-variant/30 bg-surface',
  elevated: 'border-outline-variant/30 bg-surface shadow-soft',
  outlined: 'border-outline/15 bg-transparent',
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
        'group rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated md:p-7',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {(eyebrow || title || subtitle || icon) && (
        <header className="mb-4 space-y-2">
          {icon && <div className="inline-flex rounded-lg bg-surface-container-high p-3 text-primary">{icon}</div>}
          {eyebrow && <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">{eyebrow}</p>}
          {title && <h3 className="font-headline-md text-headline-md text-primary">{title}</h3>}
          {subtitle && <p className="font-body-md text-body-md text-on-surface-variant">{subtitle}</p>}
        </header>
      )}
      <div className="font-body-md text-body-md text-on-surface-variant">{children}</div>
    </article>
  );
};

export default Card;