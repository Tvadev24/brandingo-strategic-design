import {
  BrainCircuit,
  Boxes,
  Cloud,
  Code2,
  Globe,
  LifeBuoy,
  Lightbulb,
  Megaphone,
  PenTool,
  Plug,
  Search,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

/** Icons available to services (the admin stores the name). Explicit map keeps the bundle small. */
export const SERVICE_ICONS: Record<string, LucideIcon> = {
  Globe,
  Boxes,
  Smartphone,
  PenTool,
  ShoppingBag,
  Megaphone,
  Search,
  BrainCircuit,
  Cloud,
  Plug,
  Lightbulb,
  LifeBuoy,
  Code2,
};

export function ServiceIcon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = SERVICE_ICONS[name] ?? Code2;
  return <Cmp {...props} />;
}
