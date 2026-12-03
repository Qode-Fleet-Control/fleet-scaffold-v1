import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import { AppLayout } from "@/components/app-shell/app-layout";
import { LoadingState } from "@/components/app-shell/states";
import { navigation } from "@/config/site";
import { examplesNav } from "@/examples/routes";
import HomePage from "./pages/HomePage";

// Example pages (src/examples) exist only in development. In a production build
// `import.meta.env.DEV` is false, so these two imports and the "Examples" sidebar group
// are removed from the bundle. Add the app's own pages as plain routes below.
const ExampleRoutes = import.meta.env.DEV ? lazy(() => import("@/examples/ExampleRoutes")) : null;
const ExampleLogin = import.meta.env.DEV ? lazy(() => import("@/examples/LoginExample")) : null;
const groups = import.meta.env.DEV ? [...navigation, examplesNav] : navigation;

export default function App() {
  return (
    <Suspense fallback={<div className="p-8"><LoadingState rows={3} /></div>}>
      <Switch>
        {ExampleLogin && <Route path="/examples/login" component={ExampleLogin} />}
        <Route>
          <AppLayout groups={groups}>
            <Suspense fallback={<LoadingState rows={3} />}>
              <Switch>
                <Route path="/" component={HomePage} />
                {ExampleRoutes && <Route path="/examples/*?" component={ExampleRoutes} />}
                <Route>
                  <p className="text-muted-foreground">Page not found.</p>
                </Route>
              </Switch>
            </Suspense>
          </AppLayout>
        </Route>
      </Switch>
    </Suspense>
  );
}
