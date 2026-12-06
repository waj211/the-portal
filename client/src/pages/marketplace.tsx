import { useLocation } from "wouter";
import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Marketplace() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />

      <main className="px-6 pb-20 pt-32">
        <div className="mx-auto max-w-5xl">
          <header className="mb-10 text-center">
            <h1 className="mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text font-orbitron text-4xl font-black text-transparent md:text-6xl">
              Marketplace
            </h1>
            <p className="text-lg text-gray-300">
              Listings will appear here when verified marketplace data is available.
            </p>
          </header>

          <Card className="glassmorphism border-cyan-400/30">
            <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
              <i aria-hidden="true" className="fas fa-store text-4xl text-cyan-400" />
              <h2 className="font-orbitron text-2xl text-white">No listings yet</h2>
              <p className="max-w-xl text-gray-300">
                There are no verified listings to show right now. Sample assets and invented prices have been removed.
              </p>
              <Button
                variant="outline"
                className="border-cyan-400/50"
                onClick={() => setLocation("/")}
              >
                Return home
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
