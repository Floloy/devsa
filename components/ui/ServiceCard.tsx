import React from 'react';
import { cn } from '@/lib/utils';

export interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

const ServiceCard = ({ icon, title, description, className }: ServiceCardProps) => {
  return (
    <article
      className={cn(
        'group flex flex-col gap-4 rounded-3xl border border-primary/10 bg-surface p-7 shadow-soft',
        'transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated',
        className,
      )}
    >
      {/* Ícono en círculo naranja claro */}
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-primary">
        {icon}
      </div>

      {/* Título con línea decorativa naranja */}
      <div className="space-y-2">
        <h3 className="font-serif text-xl font-semibold leading-snug text-dark">{title}</h3>
        <div className="h-0.5 w-10 rounded-full bg-primary" />
      </div>

      {/* Descripción */}
      <p className="text-sm leading-7 text-secondary">{description}</p>
    </article>
  );
};

export default ServiceCard;
