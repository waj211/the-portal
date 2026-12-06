import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

export default function Marketplace() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const searchParam = new URLSearchParams(window.location.search).get("search");
    if (searchParam) setSearchQuery(searchParam);
  }, []);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    window.history.replaceState({}, "", window.location.pathname);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter">
      <CryptoTicker />
      <Header />

      <main className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="font-orbitron font-black text-4xl md:text-6xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Marketplace
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Browse verified digital asset and tokenized property listings.
            </p>
          </div>

          <div className="max-w-md mx-auto mb-8">
            <Input
              type="search"
              placeholder="Search listings..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search listings"
              className="glassmorphism border-slate-600 focus:border-cyan-400 text-center"
            />
          </div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 glassmorphism">
              <TabsTrigger value="all">All Items</TabsTrigger>
              <TabsTrigger value="nft">NFTs</TabsTrigger>
              <TabsTrigger value="real-estate">Real Estate</TabsTrigger>
            </TabsList>
          </Tabs>

          <Card className="glassmorphism border-slate-600/50">
            <CardContent className="p-10 md:p-14 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400/10">
                <i className="fas fa-store text-2xl text-cyan-400" aria-hidden="true"></i>
              </div>
              <h2 className="font-orbitron font-bold text-2xl text-cyan-400 mb-3">
                No listings yet
              </h2>
              <p className="text-gray-300 max-w-xl mx-auto">
                No verified listings are available{selectedCategory !== "all" ? " in this category" : ""}.
                Listings will appear here when verified records are available.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {(searchQuery || selectedCategory !== "all") && (
                  <Button
                    variant="outline"
                    className="glassmorphism border-slate-500"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="glassmorphism border-slate-500"
                  onClick={() => setLocation("/")}
                >
                  Return home
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
