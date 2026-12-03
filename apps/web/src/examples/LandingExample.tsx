import { CalendarCheck, Check, CreditCard, MessageSquare } from "lucide-react";
import { Section, SiteLayout } from "@/components/layout/site-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { siteNav } from "./routes";

// EXAMPLE (website layout): a landing page. Hero with one clear promise and two actions,
// three features, pricing, a closing call to action. Each band is a full-width Section.
const features = [
  { icon: CalendarCheck, title: "Book in two taps", text: "Clients pick a class and pay without making an account." },
  { icon: CreditCard, title: "Paid before they arrive", text: "Cards and wallets, with refunds handled for you." },
  { icon: MessageSquare, title: "Reminders that work", text: "A text the day before cuts no-shows by about a third." },
];
const plans = [
  { name: "Solo", price: 19, blurb: "One teacher, one room.", perks: ["Unlimited bookings", "Card payments", "Email reminders"] },
  { name: "Studio", price: 49, blurb: "Up to 8 teachers.", perks: ["Everything in Solo", "Text reminders", "Class packs"], featured: true },
  { name: "Multi-site", price: 99, blurb: "Several locations.", perks: ["Everything in Studio", "Per-site reports", "Priority support"] },
];

export default function LandingExample() {
  const cta = (
    <>
      <Button variant="ghost">Sign in</Button>
      <Button>Start free trial</Button>
    </>
  );
  return (
    <SiteLayout links={siteNav} actions={cta}>
      <Section className="text-center">
        <Badge variant="outline" className="mb-4">For yoga, dance and fitness studios</Badge>
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          Fill every class without the back-and-forth
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Online booking, payments and reminders in one place. Set up in an afternoon.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg">Start free trial</Button>
          <Button size="lg" variant="outline">See how it works</Button>
        </div>
      </Section>

      <Section muted>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="space-y-2">
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <f.icon className="size-5" />
              </span>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-center text-3xl font-semibold tracking-tight">Simple pricing</h2>
        <p className="mt-2 text-center text-muted-foreground">Every plan starts with 14 days free.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <Card key={p.name} className={p.featured ? "border-primary shadow-md" : undefined}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {p.name} {p.featured ? <Badge>Most popular</Badge> : null}
                </CardTitle>
                <CardDescription>{p.blurb}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <span className="text-4xl font-semibold tabular-nums">${p.price}</span>
                  <span className="text-muted-foreground"> / month</span>
                </div>
                <ul className="space-y-2 text-sm">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Check className="size-4 text-success" /> {perk}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-auto">
                <Button className="w-full" variant={p.featured ? "default" : "outline"}>Choose {p.name}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>

      <Section muted className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Ready for a fuller timetable?</h2>
        <p className="mt-2 text-muted-foreground">Import your classes from a spreadsheet and go live today.</p>
        <Button size="lg" className="mt-6">Start free trial</Button>
      </Section>
    </SiteLayout>
  );
}
