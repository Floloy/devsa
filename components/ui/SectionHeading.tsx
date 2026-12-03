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
      {eyebrow && <p className="font-label-md text-label-md text-secondary uppercase tracking-widest">{eyebrow}</p>}
            <h2 className="max-w-3xl font-headline-xl text-headline-xl text-primary">
              {title}
            </h2>
            {subtitle && <p className="max-w-2xl font-body-md text-body-md text-on-surface-variant">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;