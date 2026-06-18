'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. */
  variant?: ButtonVariant;
  /** Button size. */
  size?: ButtonSize;
  /** Shows a loading spinner and disables the control. */
  isLoading?: boolean;
  /** Optional accessible label shown while loading. */
  loadingLabel?: string;
  /** Renders the button styles on a single child element instead of a <button>. */
  asChild?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white shadow-[0_12px_30px_rgba(249,115,22,0.28)] hover:bg-primary/90',
  secondary: 'border border-primary bg-surface text-primary hover:bg-accent/40',
  ghost: 'bg-transparent text-dark hover:bg-accent/35 hover:text-dark',
  danger: 'bg-primary text-white shadow-[0_12px_30px_rgba(249,115,22,0.28)] hover:bg-primary/90',
  outline: 'border border-primary bg-surface text-primary hover:bg-accent/40',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 rounded-full px-4 text-sm',
  md: 'h-11 rounded-full px-5 text-sm md:text-base',
  lg: 'h-12 rounded-full px-6 text-base md:text-lg',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    loadingLabel = 'Cargando',
    asChild = false,
    className,
    children,
    disabled,
    type = 'button',
    ...props
  },
  ref,
) {
  const isDisabled = disabled || isLoading;
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (asChild) {
    const child = React.Children.only(children) as React.ReactElement<{ className?: string }>;

    return React.cloneElement(child, {
      className: cn(classes, child.props.className),
      'aria-busy': isLoading || undefined,
      'aria-disabled': isDisabled || undefined,
      ...props,
    });
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={classes}
      {...props}
    >
      {isLoading ? (
        <>
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
          <span>{loadingLabel}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;