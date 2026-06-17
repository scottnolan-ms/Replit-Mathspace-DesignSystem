import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Overview from "@/pages/docs/Overview";
import Colors from "@/pages/docs/Colors";
import Typography from "@/pages/docs/Typography";
import Surfaces from "@/pages/docs/Surfaces";
import SpacingRadius from "@/pages/docs/SpacingRadius";
import Logos from "@/pages/docs/Logos";
import Components from "@/pages/docs/Components";
import Downloads from "@/pages/docs/Downloads";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Overview} />
      <Route path="/colors" component={Colors} />
      <Route path="/typography" component={Typography} />
      <Route path="/surfaces" component={Surfaces} />
      <Route path="/spacing" component={SpacingRadius} />
      <Route path="/logos" component={Logos} />
      <Route path="/components" component={Components} />
      <Route path="/downloads" component={Downloads} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
