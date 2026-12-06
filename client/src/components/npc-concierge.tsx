import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { pricingPlans } from "@/config/pricing-plans";

type TopicId = "privacy" | "creator" | "royalties" | "pricing";

const quickActions: { id: TopicId; icon: string; text: string; color: string }[] = [
  { id: "privacy", icon: "fas fa-shield-alt", text: "Privacy principles", color: "text-blue-300" },
  { id: "creator", icon: "fas fa-palette", text: "Creator tools", color: "text-purple-300" },
  { id: "royalties", icon: "fas fa-coins", text: "How royalties work", color: "text-cyan-300" },
  { id: "pricing", icon: "fas fa-tag", text: "View pricing", color: "text-green-300" },
];

const topicTitles: Record<TopicId, string> = {
  privacy: "Privacy principles",
  creator: "Creator tools preview",
  royalties: "Royalty settings preview",
  pricing: "Plan prices",
};

export default function NpcConcierge() {
  const [selectedTopic, setSelectedTopic] = useState<TopicId | null>(null);

  return (
    <section id="nova-guide" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="glassmorphism rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-500" />
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div aria-hidden="true" className="flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                  <i className="fas fa-user-astronaut text-2xl text-cyan-400" />
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-orbitron font-bold text-xl text-cyan-300">Nova, the Curator</h2>
                <Badge className="bg-slate-700 text-cyan-200 hover:bg-slate-700">Guide</Badge>
              </div>
              <div className="glassmorphism p-4 rounded-lg space-y-2">
                <p className="text-gray-200 leading-relaxed">
                  I’m a guided tour with prewritten answers, not a live AI chat. Choose a topic to
                  learn what is available in this prototype.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {quickActions.map((action) => (
                  <Button
                    key={action.id}
                    type="button"
                    onClick={() => setSelectedTopic(action.id)}
                    className={`px-4 py-2 rounded-lg text-sm ${action.color}`}
                    variant="ghost"
                  >
                    <i aria-hidden="true" className={`${action.icon} mr-2`} />
                    {action.text}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={selectedTopic !== null} onOpenChange={(open) => !open && setSelectedTopic(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto glassmorphism border-slate-600">
          {selectedTopic && (
            <>
              <DialogHeader>
                <DialogTitle className="font-orbitron text-2xl text-cyan-300">
                  {topicTitles[selectedTopic]}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4 space-y-4 text-gray-200 leading-relaxed">
                {selectedTopic === "privacy" && (
                  <>
                    <p>
                      Email accounts use a password hash and a server-side session. Wallet sign-in
                      verifies a one-time signed message and stores the wallet address on the
                      account. The current privacy notice is a draft pending legal review.
                    </p>
                    <Link href="/privacy" className="text-cyan-300 underline underline-offset-4">
                      Read the privacy draft
                    </Link>
                  </>
                )}
                {selectedTopic === "creator" && (
                  <>
                    <p>
                      Creator tools are in development. The furniture and property screens are
                      prototypes; they do not mint tokens, publish verified listings, or connect
                      analytics.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Link href="/mint-furniture" className="text-cyan-300 underline underline-offset-4">
                        View furniture prototype
                      </Link>
                      <Link href="/create-property-twin" className="text-cyan-300 underline underline-offset-4">
                        View property prototype
                      </Link>
                    </div>
                  </>
                )}
                {selectedTopic === "royalties" && (
                  <p>
                    The royalty control records a prototype preference only. There are no deployed
                    contracts, automatic payouts, or verified marketplace splits. Availability of
                    fractional ownership features is subject to applicable regulations.
                  </p>
                )}
                {selectedTopic === "pricing" && (
                  <>
                    <ul className="space-y-2">
                      {pricingPlans.map((plan) => (
                        <li key={plan.name} className="flex justify-between gap-4 border-b border-slate-700 pb-2">
                          <span>{plan.name}</span>
                          <span className="font-semibold text-cyan-200">${plan.monthlyPrice}/month</span>
                        </li>
                      ))}
                    </ul>
                    <p>Checkout is not connected. Prices are shown for information.</p>
                    <Link href="/pricing" className="text-cyan-300 underline underline-offset-4">
                      See plan details
                    </Link>
                  </>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
