import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WalletConnectModalProvider } from "@/components/wallet-connect-modal-provider";
import { wagmiConfig } from "@/lib/wagmi-config";
import FloatingPricingWidget from "@/components/floating-pricing-widget";
import ReleaseAnnouncements from "@/components/release-announcements";
import Home from "@/pages/home";
import Marketplace from "@/pages/marketplace";
import Pricing from "@/pages/pricing";
import MintFurniture from "@/pages/mint-furniture";
import CreatePropertyTwin from "@/pages/create-property-twin";
import Trading from "@/pages/trading";
import ItemDetails from "@/pages/item-details";
import ApiDocs from "@/pages/api-docs";
import Documentation from "@/pages/documentation";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/mint-furniture" component={MintFurniture} />
      <Route path="/create-property-twin" component={CreatePropertyTwin} />
      <Route path="/trading" component={Trading} />
      <Route path="/item/:id" component={ItemDetails} />
      <Route path="/api-docs" component={ApiDocs} />
      <Route path="/documentation" component={Documentation} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WagmiProvider config={wagmiConfig} reconnectOnMount={false}>
      <QueryClientProvider client={queryClient}>
        <WalletConnectModalProvider>
          <TooltipProvider>
            <Toaster />
            <FloatingPricingWidget />
            <ReleaseAnnouncements />
            <Router />
          </TooltipProvider>
        </WalletConnectModalProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
