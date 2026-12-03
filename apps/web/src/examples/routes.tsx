import { ClipboardList, LayoutDashboard, LogIn, Settings, Users } from "lucide-react";
import type { NavGroup } from "@/config/site";

// The example pages: reference screens to copy from, NOT part of the product. They load
// only in development (`npm run dev`); production builds leave them out entirely.
// Paths: /examples/dashboard, /examples/list, /examples/list/:id, /examples/form,
// /examples/settings, /examples/login. Add ?state=loading|empty|error to the list page.
export const examplesNav: NavGroup = {
  label: "Examples (dev only)",
  items: [
    { title: "Dashboard", href: "/examples/dashboard", icon: LayoutDashboard },
    { title: "List", href: "/examples/list", icon: Users },
    { title: "Form", href: "/examples/form", icon: ClipboardList },
    { title: "Settings", href: "/examples/settings", icon: Settings },
    { title: "Sign in", href: "/examples/login", icon: LogIn },
  ],
};
