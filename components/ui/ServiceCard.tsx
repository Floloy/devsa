import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

export interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features?: string[];
  className?: string;
}

const ServiceCard = ({ icon, title, description, features, className }: ServiceCardProps) => {
  return (
    <article
      className={cn(
        'group p-10 bg-surface border border-outline-variant/50 rounded-xl hover:border-secondary transition-all duration-300',
        className,
      )}
    >
      <div className="w-16 h-16 bg-surface-container-high rounded-lg flex items-center justify-center mb-8 group-hover:bg-secondary-container transition-colors">
        {typeof icon === 'string' && /^[a-z0-9_]+$/i.test(icon) ? (
          <Icon name={icon as Parameters<typeof Icon>[0]['name']} className="h-10 w-10 text-primary group-hover:text-on-secondary-container" />
        ) : (
          <span className="text-primary group-hover:text-on-secondary-container text-4xl">{icon}</span>
        )}
      </div>
      <h3 className="font-headline-md text-headline-md mb-4 text-primary">{title}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant mb-6">{description}</p>
      {features && features.length > 0 && (
        <ul className="space-y-3 mb-8">
          {features.map((feat) => (
            <li key={feat} className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant">
              <Icon name="check_circle" className="h-4 w-4 text-secondary shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      )}
      <Link className="inline-flex items-center gap-2 font-label-md text-label-md text-primary group-hover:text-secondary font-bold transition-colors" href="/servicios">
        <span>Ver Detalles</span>
        <Icon name="north_east" className="h-4 w-4" />
      </Link>
    </article>
  );
};

export default ServiceCard;