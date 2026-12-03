import type { ReactNode } from "react";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import type { NavGroup } from "@/config/site";
import { AppSidebar } from "./app-sidebar";
import { ModeToggle } from "./mode-toggle";

// Every signed-in screen renders inside this: sidebar on the left, a slim top bar, then
// the page. On a phone the sidebar becomes a sheet opened from the top bar.
export function AppLayout({ groups, children }: { groups: NavGroup[]; children: ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar groups={groups} />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
          <div className="flex-1" />
          <ModeToggle />
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
