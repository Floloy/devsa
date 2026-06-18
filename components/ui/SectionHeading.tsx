import React from 'react';
import { cn } from '@/lib/utils';

type SectionAlignment = 'left' | 'center';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Main title displayed as an h2. */
  title: string;
  /** Optional subtitle shown below the title. */
  subtitle?: string;
  /** Adds a small eyebrow label above the title. */
  eyebrow?: string;
  /** Aligns the content. */
  alignment?: SectionAlignment;
}

const alignmentStyles: Record<SectionAlignment, string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
};

const SectionHeading = ({
  title,
  subtitle,
  eyebrow,
  alignment = 'left',
  className,
  ...props
}: SectionHeadingProps) => {
  return (
    <div className={cn('flex flex-col gap-3', alignmentStyles[alignment], className)} {...props}>
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.28em] text-secondary">{eyebrow}</p>}
      <h2 className="max-w-3xl font-serif text-3xl font-semibold tracking-tight text-dark md:text-4xl">
        {title}
      </h2>
      <div className={cn('h-1 w-16 rounded-full bg-primary', alignment === 'center' && 'mx-auto')} />
      {subtitle && <p className="max-w-2xl text-sm leading-7 text-secondary md:text-base">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;