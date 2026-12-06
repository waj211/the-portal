import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";

export default function Trading() {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />

      <main className="px-6 pb-20 pt-32">
        <div className="mx-auto max-w-5xl">
          <header className="mb-10 text-center">
            <h1 className="mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text font-orbitron text-4xl font-black text-transparent md:text-6xl">
              Trading
            </h1>
            <p className="text-lg text-gray-300">
              Trading tools will be available when verified market and account data are connected.
            </p>
          </header>

          <Card className="glassmorphism border-emerald-400/30">
            <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
              <i aria-hidden="true" className="fas fa-chart-line text-4xl text-emerald-400" />
              <h2 className="font-orbitron text-2xl text-white">No trading data yet</h2>
              <p className="max-w-xl text-gray-300">
                There are no verified pairs, orders, balances, or trades to show. Sample values and simulated order forms have been removed.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
