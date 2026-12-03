import { Home, type LucideIcon } from "lucide-react";

// The app's name and its navigation. Every layout reads its links from here, so adding
// a page = adding its route in App.tsx AND an entry below.
export const site = {
  name: "Scaffold",
  description: "React, Vite and Express starter",
};

export type NavItem = { title: string; href: string; icon: LucideIcon };
export type NavGroup = { label: string; items: NavItem[] };

export const navigation: NavItem[] = [{ title: "Home", href: "/", icon: Home }];
