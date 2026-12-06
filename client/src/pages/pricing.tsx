import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pricingPlans } from "@/config/pricing-plans";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />

      <main className="px-6 pb-20 pt-32">
        <div className="mx-auto max-w-7xl">
          <header className="mb-10 text-center">
            <h1 className="mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text font-orbitron text-4xl font-black text-transparent md:text-6xl">
              Pricing
            </h1>
            <p className="text-lg text-gray-300">
              Choose the plan that fits your needs.
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`glassmorphism relative border ${
                  plan.popular
                    ? "border-purple-400/60 shadow-lg shadow-purple-500/10"
                    : "border-cyan-400/30"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute right-4 top-4 bg-purple-500 text-white">
                    Popular
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle className="font-orbitron text-xl text-cyan-300">
                    {plan.name}
                  </CardTitle>
                  <CardDescription className="min-h-12 text-gray-300">
                    {plan.description}
                  </CardDescription>
                  <div className="pt-2 text-4xl font-bold text-white">
                    ${plan.monthlyPrice}
                    <span className="text-base font-normal text-gray-400">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-gray-200">
                        <i aria-hidden="true" className="fas fa-check mt-1 text-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
