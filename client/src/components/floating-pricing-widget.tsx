import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { pricingPlans } from "@/config/pricing-plans";

export default function FloatingPricingWidget() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 transition-all duration-300">
      {isMinimized ? (
        <Button
          onClick={() => setIsMinimized(false)}
          className="bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg"
          size="lg"
        >
          <i aria-hidden="true" className="fas fa-tag mr-2" />
          Plans from ${pricingPlans[0].monthlyPrice}/mo
        </Button>
      ) : (
        <Card className="glassmorphism w-80 border-purple-500/30 shadow-xl">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-orbitron font-bold text-purple-400">Quick Pricing</h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Minimize pricing"
                  onClick={() => setIsMinimized(true)}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  <i aria-hidden="true" className="fas fa-minus text-sm" />
                </button>
                <button
                  type="button"
                  aria-label="Close pricing"
                  onClick={() => setIsVisible(false)}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  <i aria-hidden="true" className="fas fa-times text-sm" />
                </button>
              </div>
            </div>

            <div className="mb-4 space-y-3">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`flex items-center justify-between rounded p-2 ${
                    plan.popular ? "border border-purple-500/30 bg-purple-500/10" : ""
                  }`}
                >
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center font-semibold text-cyan-300">
                      {plan.name}
                      {plan.popular && (
                        <Badge className="ml-2 bg-purple-500 text-xs text-white">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">{plan.summary}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-bold text-white">${plan.monthlyPrice}</div>
                    <div className="text-xs text-gray-400">/month</div>
                  </div>
                </div>
              ))}
            </div>

            <Button
              asChild
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
            >
              <Link href="/pricing">View Full Details</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
