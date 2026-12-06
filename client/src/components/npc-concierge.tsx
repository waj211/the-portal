import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useNpcRotation } from "@/hooks/use-npc-rotation";
import type { NpcPersona } from "@shared/schema";

export default function NpcConcierge() {
  const { data: personas = [] } = useQuery({
    queryKey: ["/api/npc-personas"],
  }) as { data: NpcPersona[] };

  const currentPersona = useNpcRotation(personas);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const quickActions = [
    { id: "gdpr", icon: "fas fa-shield-alt", text: "Privacy Principles", color: "bg-blue-500/20 hover:bg-blue-500/30 text-blue-400" },
    { id: "creator", icon: "fas fa-palette", text: "Creator Tools", color: "bg-purple-500/20 hover:bg-purple-500/30 text-purple-400" },
    { id: "royalties", icon: "fas fa-question-circle", text: "How Royalties Work", color: "bg-cyan-400/20 hover:bg-cyan-400/30 text-cyan-400" },
    { id: "pricing", icon: "fas fa-tag", text: "View Pricing", color: "bg-green-500/20 hover:bg-green-500/30 text-green-400" },
  ];

  const handleQuickAction = (actionId: string) => {
    if (actionId === "pricing") {
      window.location.href = '/pricing';
      return;
    }
    setSelectedTopic(actionId);
  };

  const getTopicContent = (topicId: string) => {
    switch (topicId) {
      case "gdpr":
        return {
          title: "Privacy Principles and Data Design",
          content: (
            <div className="space-y-4">
              <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/20">
                <h3 className="font-semibold text-blue-400 mb-2">Privacy design goals</h3>
                <p className="text-sm text-gray-300">
                  The interface is designed with GDPR and CCPA privacy principles in mind. This prototype does not claim legal compliance, and a final privacy notice has not been published.
                </p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <h3 className="font-semibold text-white mb-2">Current prototype</h3>
                <p className="text-sm text-gray-300">
                  Account records include usernames, email addresses, role selections, and onboarding progress. Live marketplace transactions and wallet integrations are not connected.
                </p>
              </div>
              <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                <h3 className="font-semibold text-green-400 mb-2">Implemented account controls</h3>
                <p className="text-sm text-gray-300">
                  Passwords are hashed before storage and sign-in uses server-side sessions. These are implementation details, not an independent security assessment.
                </p>
              </div>
            </div>
          )
        };
      case "creator":
        return {
          title: "Creator Tools & Features",
          content: (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-purple-500/10 p-4 rounded-lg border border-purple-500/20">
                  <h3 className="font-semibold text-purple-400 mb-2">
                    <i className="fas fa-cube mr-2"></i>3D Asset Creation
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    <li>• Furniture & property minting</li>
                    <li>• Multi-format support (FBX, OBJ, GLTF)</li>
                    <li>• Texture & animation uploads</li>
                    <li>• Real-time 3D previews</li>
                  </ul>
                </div>
                <div className="bg-cyan-500/10 p-4 rounded-lg border border-cyan-500/20">
                  <h3 className="font-semibold text-cyan-400 mb-2">
                    <i className="fas fa-rocket mr-2"></i>Metaverse Deployment
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    <li>• 8 platform integration</li>
                    <li>• Automated optimization</li>
                    <li>• Cross-platform compatibility</li>
                    <li>• Direct publishing tools</li>
                  </ul>
                </div>
                <div className="bg-orange-500/10 p-4 rounded-lg border border-orange-500/20">
                  <h3 className="font-semibold text-orange-400 mb-2">
                    <i className="fas fa-chart-line mr-2"></i>Analytics Dashboard
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    <li>• Sales performance tracking</li>
                    <li>• Royalty settings overview (planned)</li>
                    <li>• Audience insights</li>
                    <li>• Market trend analysis</li>
                  </ul>
                </div>
                <div className="bg-pink-500/10 p-4 rounded-lg border border-pink-500/20">
                    <h3 className="font-semibold text-pink-400 mb-2">
                    <i className="fas fa-magic mr-2"></i>Planned Creator Tools
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    <li>• Smart contract workflow concepts</li>
                    <li>• Metadata organization ideas</li>
                    <li>• Pricing worksheet concepts</li>
                    <li>• Asset review tools (planned)</li>
                  </ul>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 p-4 rounded-lg border border-purple-500/20">
                <h3 className="font-semibold text-white mb-2">Getting Started</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-purple-500/20 text-purple-400">1. Upload Assets</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-400">2. Configure Properties</Badge>
                  <Badge className="bg-orange-500/20 text-orange-400">3. Set Pricing</Badge>
                  <Badge className="bg-pink-500/20 text-pink-400">4. Deploy & Mint</Badge>
                </div>
              </div>
            </div>
          )
        };
      case "royalties":
        return {
          title: "Royalty Settings Preview",
          content: (
            <div className="space-y-4">
              <div className="bg-cyan-500/10 p-4 rounded-lg border border-cyan-500/20">
                <h3 className="font-semibold text-cyan-400 mb-2">Royalty settings in the prototype</h3>
                <p className="text-sm text-gray-300 mb-3">
                  The interface lets creators enter a royalty preference. It does not deploy contracts or trigger payouts. Any real royalty terms depend on deployed contracts, platform support, and applicable regulations.
                </p>
              </div>
              <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                <h3 className="font-semibold text-green-400 mb-2">Current limitations</h3>
                <ul className="space-y-1 text-sm text-gray-300">
                  <li>• Automatic distribution is not connected</li>
                  <li>• Marketplace support has not been verified</li>
                  <li>• The prototype does not execute creator splits</li>
                </ul>
              </div>
              <div className="bg-orange-500/10 p-4 rounded-lg border border-orange-500/20">
                <h3 className="font-semibold text-orange-400 mb-2">Setting Your Royalty Rate</h3>
                <p className="text-sm text-gray-300">
                  The slider records a prototype preference only. It does not create a binding payout agreement or distribute funds.
                </p>
              </div>
            </div>
          )
        };
      default:
        return { title: "Information", content: <div>Select a topic to learn more.</div> };
    }
  };

  if (!currentPersona) {
    return null;
  }

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="glassmorphism rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-500"></div>
          
          <div className="flex items-start space-x-6">
            {/* NPC Avatar */}
            <div className="flex-shrink-0">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                  <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                    <i className={`${currentPersona.icon} text-2xl text-cyan-400`}></i>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-slate-900 animate-pulse"></div>
              </div>
            </div>
            
            {/* Chat Content */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <h3 className="font-orbitron font-bold text-xl text-cyan-400">{currentPersona.name}</h3>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">Online</span>
              </div>
              
              <div className="space-y-4">
                <div className="glassmorphism p-4 rounded-lg">
                  <p 
                    className="text-gray-300 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: currentPersona.message
                        .replace(/GDPR and CCPA privacy principles|fractional ownership|security-first design/g, '<span class="text-cyan-400">$&</span>')
                        .replace(/creator tools|prototype royalty settings|privacy preferences/g, '<span class="text-purple-500">$&</span>')
                    }}
                  />
                  {selectedTopic && (
                    <div className="mt-3 p-3 bg-slate-700/50 rounded-lg">
                      <p className="text-sm text-gray-400">
                        You selected: <span className="text-cyan-400">{selectedTopic}</span>
                      </p>
                    </div>
                  )}
                </div>
                
                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action) => (
                    <Dialog key={action.id}>
                      <DialogTrigger asChild>
                        <Button
                          onClick={() => handleQuickAction(action.id)}
                          className={`px-4 py-2 rounded-lg text-sm transition-colors ${action.color}`}
                          variant="ghost"
                        >
                          <i className={`${action.icon} mr-2`}></i>
                          {action.text}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto glassmorphism border-slate-600">
                        <DialogHeader>
                          <DialogTitle className="font-orbitron text-2xl text-cyan-400">
                            {getTopicContent(action.id).title}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="mt-6">
                          {getTopicContent(action.id).content}
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
