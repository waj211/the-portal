import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/header";
import CryptoTicker from "@/components/crypto-ticker";
import HeroSection from "@/components/hero-section";
import MissionStrip from "@/components/mission-strip";
import NpcConcierge from "@/components/npc-concierge";
import OnboardingWizard from "@/components/onboarding-wizard";
import Footer from "@/components/footer";
import LoginModal from "@/components/modals/login-modal";
import WalletConnectModal from "@/components/modals/wallet-connect-modal";
import SignupModal from "@/components/modals/signup-modal";

export default function Home() {
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [, setLocation] = useLocation();

  const handleEnterWithWallet = () => {
    setIsWalletModalOpen(true);
  };

  const handleJoinNow = () => {
    setIsSignupModalOpen(true);
  };

  const handleLogin = () => {
    setIsLoginModalOpen(true);
  };

  const handleSwitchToSignup = () => {
    setIsLoginModalOpen(false);
    setIsSignupModalOpen(true);
  };

  const handleContinueAsGuest = () => {
    setLocation("/marketplace");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter overflow-x-hidden">
      <CryptoTicker />
      <Header />
      
      <HeroSection 
        onEnterWithWallet={handleEnterWithWallet}
        onJoinNow={handleJoinNow}
        onLogin={handleLogin}
        onContinueAsGuest={handleContinueAsGuest}
      />
      
      <MissionStrip />
      <NpcConcierge />
      <OnboardingWizard />
      <Footer />
      
      <WalletConnectModal 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
      />
      
      <SignupModal 
        isOpen={isSignupModalOpen} 
        onClose={() => setIsSignupModalOpen(false)} 
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToSignup={handleSwitchToSignup}
      />
    </div>
  );
}
