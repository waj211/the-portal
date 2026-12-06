import { Button } from "@/components/ui/button";
import PortalCanvas from "@/components/portal-canvas";
import { pricingPlans } from "@/config/pricing-plans";
import portalLogoPath from "@assets/image_1750081367374.png";

interface HeroSectionProps {
  onEnterWithWallet: () => void;
  onJoinNow: () => void;
  onLogin: () => void;
  onContinueAsGuest: () => void;
}

export default function HeroSection({ onEnterWithWallet, onJoinNow, onLogin, onContinueAsGuest }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32">
      <PortalCanvas />
      
      <div className="relative z-10 text-center">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            {/* Portal Logo */}
            <div className="relative w-64 h-64 rounded-full portal-glow animate-portal-spin overflow-hidden border-4 border-cyan-400/30">
              <img 
                src={portalLogoPath} 
                alt="The Portal Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Ripple Effects */}
            <div className="absolute inset-0 rounded-full border border-cyan-400 opacity-20 animate-ripple"></div>
            <div className="absolute inset-0 rounded-full border border-purple-500 opacity-15 animate-ripple delay-1000"></div>
          </div>
        </div>
        
        <h1 className="font-orbitron font-black text-5xl md:text-7xl mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          THE PORTAL
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
          Gateway to the <span aria-hidden="true" className="rune-glyph text-cyan-400">ᚦᛖ</span> decentralized future.
          {" "}Create, trade, and explore with <span aria-hidden="true" className="rune-glyph text-purple-500">ᚹᛁᚦ</span> confidence.
        </p>
        
        {/* Primary CTAs */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={onEnterWithWallet}
            className="group glassmorphism px-8 py-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-700 transition-all duration-300 border-2 border-cyan-400 hover:border-transparent"
            variant="outline"
          >
            <i className="fas fa-wallet mr-3 group-hover:text-white"></i>
            <span className="font-orbitron font-bold">Enter with Wallet</span>
          </Button>
          
          <Button 
            onClick={onJoinNow}
            className="group bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-xl hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-2xl"
          >
            <i className="fas fa-rocket mr-3"></i>
            <span className="font-orbitron font-bold">Join Now</span>
          </Button>

          <Button
            onClick={onLogin}
            className="glassmorphism px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10"
            variant="outline"
          >
            <span className="font-orbitron">Log in</span>
          </Button>
          
          <Button 
            onClick={onContinueAsGuest}
            className="group glassmorphism px-8 py-4 rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/20 hover:border-white/40"
            variant="outline"
          >
            <i className="fas fa-eye mr-3 group-hover:text-cyan-400"></i>
            <span className="font-orbitron">Explore Marketplace</span>
          </Button>
        </div>
        
        {/* Owner-approved starting price */}
        <div className="mt-8 flex justify-center">
          <Button 
            onClick={() => window.location.href = '/pricing'}
            className="group bg-transparent border-2 border-cyan-400/50 hover:border-cyan-400 px-6 py-2 rounded-lg transition-all duration-300"
            variant="outline"
          >
            <i className="fas fa-tag mr-2 text-cyan-400"></i>
            <span className="text-cyan-400 font-orbitron text-sm">
              Plans from ${pricingPlans[0].monthlyPrice}/month
            </span>
          </Button>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 animate-float">
        <div className="glassmorphism p-4 rounded-lg">
          <i className="fas fa-shield-alt text-2xl text-cyan-400"></i>
        </div>
      </div>
      
      <div className="absolute top-1/3 right-10 animate-float delay-2000">
        <div className="glassmorphism p-4 rounded-lg">
          <i className="fas fa-coins text-2xl text-purple-500"></i>
        </div>
      </div>
    </section>
  );
}
