import React from 'react';
import { cn } from '@/lib/utils';

type SectionBackground = 'light' | 'white';
type SectionWidth = 'sm' | 'md' | 'lg' | 'xl';

export interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  /** Background treatment for the section wrapper. */
  background?: SectionBackground;
  /** Max width preset. */
  width?: SectionWidth;
}

const widthStyles: Record<SectionWidth, string> = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
};

const backgroundStyles: Record<SectionBackground, string> = {
  light: 'bg-background',
  white: 'bg-surface',
};

const SectionContainer = ({
  background = 'light',
  width = 'xl',
  className,
  children,
  ...props
}: SectionContainerProps) => {
  return (
    <section className={cn('w-full py-16 md:py-24', backgroundStyles[background], className)} {...props}>
      <div className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', widthStyles[width])}>{children}</div>
    </section>
  );
};

export default SectionContainer;