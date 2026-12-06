import { createContext, useContext, useState, type ReactNode } from "react";
import WalletConnectModal from "@/components/modals/wallet-connect-modal";

const WalletModalContext = createContext<(() => void) | null>(null);

export function WalletConnectModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <WalletModalContext.Provider value={() => setIsOpen(true)}>
      {children}
      <WalletConnectModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </WalletModalContext.Provider>
  );
}

export function useWalletConnectModal() {
  const open = useContext(WalletModalContext);
  if (!open) {
    throw new Error("WalletConnectModalProvider is missing.");
  }
  return open;
}
