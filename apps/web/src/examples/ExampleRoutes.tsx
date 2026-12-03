import { Route, Switch } from "wouter";
import DashboardExample from "./DashboardExample";
import DetailExample from "./DetailExample";
import FormExample from "./FormExample";
import ListExample from "./ListExample";
import SettingsExample from "./SettingsExample";

// Every example page inside the app shell. Loaded only in development (see App.tsx).
export default function ExampleRoutes() {
  return (
    <Switch>
      <Route path="/examples/dashboard" component={DashboardExample} />
      <Route path="/examples/list" component={ListExample} />
      <Route path="/examples/list/:id">{(p) => <DetailExample id={p.id} />}</Route>
      <Route path="/examples/form" component={FormExample} />
      <Route path="/examples/settings" component={SettingsExample} />
    </Switch>
  );
}
