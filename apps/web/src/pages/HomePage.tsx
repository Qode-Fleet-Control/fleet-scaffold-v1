import { useQuery } from "@tanstack/react-query";
import { BookOpen, Server } from "lucide-react";
import { PageHeader } from "@/components/app-shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

// The starting page. Replace it with the app's own first screen.
export default function HomePage() {
  const health = useQuery({ queryKey: ["health"], queryFn: api.health });
  const status = health.isLoading ? "checking…" : health.data?.status === "ok" ? "ok" : "unreachable";
  return (
    <>
      <PageHeader title="Dashboard" description="Your app is running. Replace this page with your first screen." />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1.5">
              <CardTitle>API</CardTitle>
              <CardDescription>The Express server behind this app.</CardDescription>
            </div>
            <Server className="size-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Badge variant={status === "unreachable" ? "destructive" : "outline"} data-testid="api-status">
              API: {status}
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1.5">
              <CardTitle>Build with the design kit</CardTitle>
              <CardDescription>Every shadcn/ui component is already installed.</CardDescription>
            </div>
            <BookOpen className="size-5 text-muted-foreground" />
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Read <code className="rounded bg-muted px-1 py-0.5">DESIGN.md</code>, then copy a page from{" "}
            <code className="rounded bg-muted px-1 py-0.5">src/examples</code>.
          </CardContent>
        </Card>
      </div>
    </>
  );
}
