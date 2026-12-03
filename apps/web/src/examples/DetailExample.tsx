import { Mail, Pencil } from "lucide-react";
import { PageHeader } from "@/components/app-shell/page-header";
import { EmptyState } from "@/components/app-shell/states";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/lib/router";
import { customers, date, money } from "./data";
import { StatusBadge } from "./status-badge";

// EXAMPLE: a detail page. Breadcrumb back to the list, header with actions, then a main
// column and a narrow side column of Cards. Facts are label/value pairs, not prose.
export default function DetailExample({ id }: { id: string }) {
  const c = customers.find((x) => x.id === id);
  if (!c) {
    return (
      <EmptyState
        title="Customer not found"
        description="It may have been deleted."
        action={<Button asChild variant="outline"><Link href="/examples/list">Back to customers</Link></Button>}
      />
    );
  }
  const initials = c.name.split(" ").map((p) => p[0]).join("");
  const facts = [
    ["Plan", c.plan],
    ["Seats", String(c.seats)],
    ["Monthly revenue", money(c.mrr)],
    ["Customer since", date(c.joined)],
  ];
  return (
    <>
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href="/examples/list">Customers</Link></BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>{c.name}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <PageHeader
        title={c.name}
        description={<span className="inline-flex items-center gap-2">{c.email} <StatusBadge status={c.status} /></span>}
        actions={
          <>
            <Button variant="outline"><Mail /> Email</Button>
            <Button><Pencil /> Edit</Button>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Billing and usage for this customer.</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-lg font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Owner</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar><AvatarFallback>{initials}</AvatarFallback></Avatar>
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-sm text-muted-foreground">{c.email}</div>
              </div>
            </div>
            <Separator />
            <p className="text-sm text-muted-foreground">Joined {date(c.joined)} on the {c.plan} plan.</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
