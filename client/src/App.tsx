import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Clothes from "@/pages/Clothes";
import ShoesAccessories from "@/pages/ShoesAccessories";
import Surplus from "@/pages/Surplus";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/clothes" component={Clothes} />
      <Route path="/shoes-accessories" component={ShoesAccessories} />
      <Route path="/surplus" component={Surplus} />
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
