import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Documentation() {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />
      
      <main className="container mx-auto px-6 py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-orbitron font-bold text-5xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Documentation
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Complete guide to using The Portal platform for digital asset management, 
              real estate tokenization, and metaverse integration.
            </p>
          </div>

          <Tabs defaultValue="getting-started" className="w-full">
            <TabsList className="grid w-full grid-cols-5 glassmorphism">
              <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
              <TabsTrigger value="real-estate">Real Estate</TabsTrigger>
              <TabsTrigger value="metaverse">Metaverse</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>
            
            <TabsContent value="getting-started" className="space-y-6">
              <Card className="glassmorphism border-cyan-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-cyan-400">Welcome to The Portal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-300 text-lg">
                    The Portal is a revolutionary platform that bridges the gap between traditional real estate 
                    and digital assets, offering seamless integration with multiple metaverse platforms.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="glassmorphism p-6 border border-cyan-400/30 rounded-lg text-center">
                      <i className="fas fa-store text-3xl text-cyan-400 mb-4"></i>
                      <h3 className="font-semibold text-lg mb-2">NFT Marketplace</h3>
                      <p className="text-sm text-gray-300">Access top 10 global NFT collections</p>
                    </div>
                    
                    <div className="glassmorphism p-6 border border-purple-500/30 rounded-lg text-center">
                      <i className="fas fa-building text-3xl text-purple-400 mb-4"></i>
                      <h3 className="font-semibold text-lg mb-2">Real Estate</h3>
                      <p className="text-sm text-gray-300">Tokenized luxury properties worldwide</p>
                    </div>
                    
                    <div className="glassmorphism p-6 border border-green-500/30 rounded-lg text-center">
                      <i className="fas fa-cube text-3xl text-green-400 mb-4"></i>
                      <h3 className="font-semibold text-lg mb-2">Metaverse</h3>
                      <p className="text-sm text-gray-300">8 platform integrations</p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 p-6 rounded-lg border border-cyan-400/30">
                    <h3 className="font-semibold text-lg mb-4 text-cyan-400">Quick Start Guide</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-300">
                      <li>Create your account or connect your wallet</li>
                      <li>Explore the marketplace for NFTs and real estate tokens</li>
                      <li>Use virtual tours to experience properties</li>
                      <li>Start trading or creating digital assets</li>
                      <li>Connect to your favorite metaverse platforms</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="marketplace" className="space-y-6">
              <Card className="glassmorphism border-cyan-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-cyan-400">Marketplace Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="browsing">
                      <AccordionTrigger className="text-lg">Browsing the Marketplace</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p className="text-gray-300">
                          The marketplace features both NFTs and tokenized real estate properties. 
                          Use filters to find specific categories, price ranges, or locations.
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="glassmorphism p-4 border border-blue-500/30 rounded-lg">
                            <h4 className="font-semibold text-blue-400 mb-2">NFT Collections</h4>
                            <ul className="text-sm text-gray-300 space-y-1">
                              <li>• Bored Ape Yacht Club</li>
                              <li>• CryptoPunks</li>
                              <li>• Azuki</li>
                              <li>• Pudgy Penguins</li>
                              <li>• And 6 more top collections</li>
                            </ul>
                          </div>
                          <div className="glassmorphism p-4 border border-purple-500/30 rounded-lg">
                            <h4 className="font-semibold text-purple-400 mb-2">Real Estate</h4>
                            <ul className="text-sm text-gray-300 space-y-1">
                              <li>• Luxury properties worldwide</li>
                              <li>• Tokenized ownership</li>
                              <li>• Virtual tours included</li>
                              <li>• Property information views</li>
                            </ul>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="buying">
                      <AccordionTrigger className="text-lg">Making Purchases</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p className="text-gray-300">
                          Purchases, property bids, smart contract settlement, and blockchain records are not connected in this prototype.
                        </p>
                        <div className="bg-slate-800 p-4 rounded-lg">
                          <h4 className="font-semibold text-green-400 mb-2">Supported Payment Methods</h4>
                          <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                            <div>• ETH (Ethereum)</div>
                            <div>• BTC (Bitcoin)</div>
                            <div>• USDC (Stablecoin)</div>
                            <div>• Credit/Debit Cards</div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="selling">
                      <AccordionTrigger className="text-lg">Selling Assets</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p className="text-gray-300">
                          List your NFTs or property tokens for sale. Set fixed prices or enable auctions 
                          to present your listing information clearly.
                        </p>
                        <Badge className="bg-green-500/20 text-green-400">
                          Platform Fee: 2.5% per transaction
                        </Badge>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="real-estate" className="space-y-6">
              <Card className="glassmorphism border-purple-500/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-purple-400">Real Estate Tokenization Concept</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-300 text-lg">
                    Explore a planned property-tokenization concept, including fractional ownership and property information views.
                  </p>
                  <p className="text-xs text-gray-500">
                    Availability subject to applicable regulations
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-xl text-purple-400">Virtual Tours</h3>
                      <p className="text-gray-300">
                        Experience properties with immersive virtual reality tours featuring:
                      </p>
                      <ul className="space-y-2 text-gray-300">
                        <li className="flex items-center gap-2">
                          <i className="fas fa-vr-cardboard text-cyan-400"></i>
                          VR headset compatibility
                        </li>
                        <li className="flex items-center gap-2">
                          <i className="fas fa-mobile-alt text-cyan-400"></i>
                          Mobile device support
                        </li>
                        <li className="flex items-center gap-2">
                          <i className="fas fa-cube text-cyan-400"></i>
                          3D model exploration
                        </li>
                        <li className="flex items-center gap-2">
                          <i className="fas fa-ruler text-cyan-400"></i>
                          Precise measurements
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-4">
                        <h3 className="font-semibold text-xl text-purple-400">Tokenization concept</h3>
                      <div className="space-y-3">
                        <div className="glassmorphism p-4 border border-green-500/30 rounded-lg">
                          <h4 className="font-semibold text-green-400">Rental information</h4>
                          <p className="text-sm text-gray-300">Rental data views are planned; no payouts are connected or promised.</p>
                        </div>
                        <div className="glassmorphism p-4 border border-blue-500/30 rounded-lg">
                          <h4 className="font-semibold text-blue-400">Property details</h4>
                          <p className="text-sm text-gray-300">This prototype does not provide property value projections.</p>
                        </div>
                        <div className="glassmorphism p-4 border border-cyan-500/30 rounded-lg">
                          <h4 className="font-semibold text-cyan-400">Trading access</h4>
                          <p className="text-sm text-gray-300">Marketplace trading is not connected.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="metaverse" className="space-y-6">
              <Card className="glassmorphism border-green-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-green-400">Metaverse Integration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-300 text-lg">
                    Explore a cross-platform design concept. No metaverse provider integrations are connected.
                  </p>
                  
                  <div className="grid md:grid-cols-4 gap-4">
                    {[
                      { name: "Decentraland", icon: "fas fa-city", color: "text-red-400" },
                      { name: "The Sandbox", icon: "fas fa-cube", color: "text-yellow-400" },
                      { name: "Horizon Worlds", icon: "fab fa-meta", color: "text-blue-400" },
                      { name: "VRChat", icon: "fas fa-users", color: "text-purple-400" },
                      { name: "Roblox", icon: "fas fa-gamepad", color: "text-green-400" },
                      { name: "Minecraft", icon: "fas fa-mountain", color: "text-cyan-400" },
                      { name: "Fortnite", icon: "fas fa-bolt", color: "text-orange-400" },
                      { name: "Spatial", icon: "fas fa-globe", color: "text-pink-400" }
                    ].map((platform, index) => (
                      <div key={index} className="glassmorphism p-4 border border-gray-600/30 rounded-lg text-center">
                        <i className={`${platform.icon} text-2xl ${platform.color} mb-2`}></i>
                        <div className="text-sm text-gray-300">{platform.name}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 p-6 rounded-lg border border-green-400/30">
                    <h3 className="font-semibold text-lg mb-4 text-green-400">Planned concepts</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <ul className="space-y-2 text-gray-300">
                        <li>• Asset organization (planned)</li>
                        <li>• Avatar support concept</li>
                        <li>• Cross-platform support design</li>
                        <li>• Inventory tools (planned)</li>
                      </ul>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Social features (planned)</li>
                        <li>• Event tools (planned)</li>
                        <li>• Virtual property previews</li>
                        <li>• Creator commerce tools (planned)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="advanced" className="space-y-6">
              <Card className="glassmorphism border-cyan-400/30">
                <CardHeader>
                  <CardTitle className="font-orbitron text-2xl text-cyan-400">Advanced Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="analytics">
                      <AccordionTrigger className="text-lg">Portfolio Insights (planned)</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p className="text-gray-300">
                          Portfolio insights are in development. This prototype does not display verified account performance or financial outcomes.
                        </p>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="glassmorphism p-4 border border-blue-500/30 rounded-lg">
                            <h4 className="font-semibold text-blue-400 mb-2">Performance Metrics</h4>
                            <ul className="text-sm text-gray-300 space-y-1">
                              <li>• Activity summaries (planned)</li>
                              <li>• Scenario notes, not return estimates</li>
                              <li>• Asset comparisons (planned)</li>
                            </ul>
                          </div>
                          <div className="glassmorphism p-4 border border-purple-500/30 rounded-lg">
                            <h4 className="font-semibold text-purple-400 mb-2">Market Insights</h4>
                            <ul className="text-sm text-gray-300 space-y-1">
                              <li>• Reference data views (planned)</li>
                              <li>• Historical context (planned)</li>
                              <li>• Risk factor checklists (planned)</li>
                            </ul>
                          </div>
                          <div className="glassmorphism p-4 border border-green-500/30 rounded-lg">
                            <h4 className="font-semibold text-green-400 mb-2">Reporting</h4>
                            <ul className="text-sm text-gray-300 space-y-1">
                              <li>• Data exports (planned)</li>
                              <li>• Activity history (planned)</li>
                              <li>• Custom reports (planned)</li>
                            </ul>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="automation">
                      <AccordionTrigger className="text-lg">Trading Automation</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p className="text-gray-300">
                          Trading automation is not connected. The items below are examples of planned controls, not active trading features.
                        </p>
                        <div className="bg-slate-800 p-4 rounded-lg">
                          <h4 className="font-semibold text-cyan-400 mb-2">Available Strategies</h4>
                          <ul className="text-sm text-gray-300 space-y-1">
                            <li>• Scheduled purchase rules (planned)</li>
                            <li>• Loss-limit controls (planned)</li>
                            <li>• Exit rule examples (planned)</li>
                            <li>• Portfolio adjustment reminders (planned)</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="api">
                      <AccordionTrigger className="text-lg">API Integration</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p className="text-gray-300">
                          Build custom applications using The Portal's comprehensive API endpoints.
                        </p>
                        <Button className="bg-gradient-to-r from-cyan-400 to-purple-500">
                          <i className="fas fa-code mr-2"></i>
                          View API Documentation
                        </Button>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          
          <div className="text-center mt-16">
            <Card className="glassmorphism border-gradient max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h2 className="font-orbitron font-bold text-2xl mb-4">
                  Need Help?
                </h2>
                <p className="text-gray-300 mb-6">
                  Our support team is available 24/7 to help you succeed on The Portal platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-gradient-to-r from-cyan-400 to-purple-500">
                    <i className="fas fa-headset mr-2"></i>
                    Contact Support
                  </Button>
                  <Button variant="outline" className="glassmorphism border-cyan-400/30">
                    <i className="fas fa-comments mr-2"></i>
                    Join Community
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}