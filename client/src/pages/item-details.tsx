import { useLocation } from "wouter";
import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ItemDetails() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />

      <main className="px-6 pb-20 pt-32">
        <div className="mx-auto max-w-3xl">
          <Card className="glassmorphism border-purple-400/30">
            <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
              <i aria-hidden="true" className="fas fa-box-open text-4xl text-purple-400" />
              <h1 className="font-orbitron text-2xl text-white">Listing unavailable</h1>
              <p className="max-w-xl text-gray-300">
                No verified listing details are available. Sample owners, prices, traits, and transaction histories have been removed.
              </p>
              <Button
                variant="outline"
                className="border-purple-400/50"
                onClick={() => setLocation("/marketplace")}
              >
                Back to marketplace
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
