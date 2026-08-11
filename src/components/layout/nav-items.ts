import {
  LayoutDashboard,
  GraduationCap,
  FlaskConical,
  Target,
  BarChart3,
  Gamepad2,
  BookMarked,
  Trophy,
  UserRound,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/learnings", label: "Learnings", icon: GraduationCap },
  { href: "/simulator", label: "Simulator", icon: FlaskConical },
  { href: "/challenges", label: "Challenges", icon: Target },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/playground", label: "Playground", icon: Gamepad2 },
  { href: "/glossar", label: "Glossar", icon: BookMarked },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/profil", label: "Profil", icon: UserRound },
  { href: "/settings", label: "Settings", icon: Settings },
];

export const MOBILE_NAV_ITEMS: NavItem[] = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  NAV_ITEMS[2],
  NAV_ITEMS[3],
  NAV_ITEMS[7],
];
