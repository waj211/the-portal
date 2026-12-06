import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WalletConnectModal({ isOpen, onClose }: WalletConnectModalProps) {
  const wallets = [
    {
      name: "MetaMask",
      description: "Browser extension",
      icon: "fab fa-bitcoin",
      color: "bg-orange-500"
    },
    {
      name: "Coinbase Wallet",
      description: "Mobile & extension", 
      icon: "fas fa-wallet",
      color: "bg-blue-500"
    },
    {
      name: "Email Wallet",
      description: "Get started instantly",
      icon: "fas fa-envelope", 
      color: "bg-purple-500"
    }
  ];

  const handleWalletConnect = (walletName: string) => {
    // Mock wallet connection
    alert(`Connecting to ${walletName}...`);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glassmorphism border-2 border-cyan-400/30 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-orbitron font-bold text-2xl text-center mb-2">
            Connect Wallet
          </DialogTitle>
          <p className="text-gray-400 text-center">Choose your preferred wallet to continue</p>
        </DialogHeader>
        
        <div className="space-y-4 mt-6">
          {wallets.map((wallet) => (
            <Button
              key={wallet.name}
              onClick={() => handleWalletConnect(wallet.name)}
              className="w-full glassmorphism p-4 rounded-xl hover:bg-white/10 transition-colors flex items-center space-x-4 h-auto"
              variant="ghost"
            >
              <div className={`w-12 h-12 ${wallet.color} rounded-xl flex items-center justify-center`}>
                <i className={`${wallet.icon} text-white text-xl`}></i>
              </div>
              <div className="text-left">
                <div className="font-bold">{wallet.name}</div>
                <div className="text-sm text-gray-400">{wallet.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
