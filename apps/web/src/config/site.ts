import { LayoutDashboard, type LucideIcon } from "lucide-react";

// The app's name and its sidebar. Add a page = add a route AND an entry here.
export const site = {
  name: "Scaffold",
  description: "React, Vite and Express starter",
};

export type NavItem = { title: string; href: string; icon: LucideIcon };
export type NavGroup = { label: string; items: NavItem[] };

export const navigation: NavGroup[] = [
  {
    label: "App",
    items: [{ title: "Dashboard", href: "/", icon: LayoutDashboard }],
  },
];
