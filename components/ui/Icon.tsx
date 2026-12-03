import type { LucideProps } from 'lucide-react';
import {
  ArrowRight,
  AtSign,
  Award,
  BarChart3,
  Brain,
  CalendarDays,
  CheckCircle2,
  Cloud,
  CloudCog,
  Code2,
  Database,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Phone,
  Rocket,
  Settings2,
  ShieldCheck,
  Terminal,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

type IconName =
  | 'alternate_email'
  | 'analytics'
  | 'arrow_forward'
  | 'bolt'
  | 'calendar_today'
  | 'call'
  | 'check_circle'
  | 'cloud'
  | 'cloud_queue'
  | 'code'
  | 'developer_mode_tv'
  | 'groups'
  | 'mail'
  | 'menu'
  | 'north_east'
  | 'psychology'
  | 'schema'
  | 'settings_input_component'
  | 'settings_suggest'
  | 'share'
  | 'shield_lock'
  | 'terminal'
  | 'trending_down'
  | 'trending_up'
  | 'verified'
  | 'close'
  | 'location_on';

const iconMap: Record<IconName, React.ComponentType<LucideProps>> = {
  alternate_email: AtSign,
  analytics: BarChart3,
  arrow_forward: ArrowRight,
  bolt: Rocket,
  calendar_today: CalendarDays,
  call: Phone,
  check_circle: CheckCircle2,
  cloud: Cloud,
  cloud_queue: CloudCog,
  code: Code2,
  developer_mode_tv: Code2,
  groups: Users,
  mail: Mail,
  menu: Menu,
  north_east: ArrowRight,
  psychology: Brain,
  schema: Database,
  settings_input_component: Settings2,
  settings_suggest: Settings2,
  share: Megaphone,
  shield_lock: ShieldCheck,
  terminal: Terminal,
  trending_down: TrendingDown,
  trending_up: TrendingUp,
  verified: Award,
  close: X,
  location_on: MapPin,
};

type IconProps = LucideProps & {
  name: IconName;
};

export default function Icon({ name, ...props }: IconProps) {
  const Component = iconMap[name] ?? Code2;
  return <Component aria-hidden="true" {...props} />;
}