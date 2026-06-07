import {
  Scale,
  Briefcase,
  HeartHandshake,
  ScrollText,
  Car,
  Gavel,
  ShieldCheck,
  Home,
  Handshake,
  UserCheck,
  FileText,
  MessageCircle,
  Lock,
  GraduationCap,
  BadgeCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  X,
  Star,
  Quote,
  Building2,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const map: Record<string, ComponentType<LucideProps>> = {
  Scale,
  Briefcase,
  HeartHandshake,
  ScrollText,
  Car,
  Gavel,
  ShieldCheck,
  Home,
  Handshake,
  UserCheck,
  FileText,
  MessageCircle,
  Lock,
  GraduationCap,
  BadgeCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  X,
  Star,
  Quote,
  Building2,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = map[name] ?? Scale;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden />;
}
