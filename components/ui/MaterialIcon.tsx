import { cn } from '@/lib/utils';

export type MaterialIconName =
  | 'verified'
  | 'arrow_forward'
  | 'trending_up'
  | 'check_circle'
  | 'north_east'
  | 'settings_suggest'
  | 'cloud'
  | 'terminal'
  | 'share'
  | 'alternate_email'
  | 'menu'
  | 'close'
  | 'developer_mode_tv'
  | 'schema'
  | 'shield_lock'
  | 'analytics'
  | 'groups'
  | 'psychology'
  | 'bolt'
  | 'call'
  | 'mail'
  | 'calendar_today'
  | 'code'
  | 'cloud_queue'
  | 'settings_input_component'
  | 'trending_down'
  | 'location_on';

export interface MaterialIconProps {
  name: MaterialIconName;
  className?: string;
  /** Pixeles del font-size para que se alinee con un cuadro h-X w-X */
  size?: number;
  /** Relleno (FILL 0..1) según el eje variable de Material Symbols */
  fill?: 0 | 1;
  /** Peso del eje variable (100..700) */
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
}

/**
 * MaterialIcon renderiza un glifo de la fuente "Material Symbols Outlined"
 * de Google (cargada en app/layout.tsx).
 *
 * A diferencia de <Icon /> (que usa Lucide-react), aquí el icono es el
 * texto que la fuente Material Symbols convierte en glifo. Eso preserva
 * exactamente el estilo geométrico/delgado del diseño de referencia.
 */
export default function MaterialIcon({
  name,
  className,
  size = 24,
  fill = 0,
  weight = 400,
}: MaterialIconProps) {
  return (
    <span
      className={cn('material-symbols-outlined leading-none', className)}
      style={{
        fontSize: size,
        fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`,
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}