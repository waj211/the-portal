import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAccount, useConnect, useSignMessage } from "wagmi";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { walletConnectIsConfigured, supportedWalletChainIds } from "@/lib/wagmi-config";

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const walletOptions = [
  {
    id: "injected",
    name: "MetaMask",
    description: "Browser extension",
    icon: "🦊",
    helpUrl: "https://metamask.io/download/",
  },
  {
    id: "coinbaseWallet",
    name: "Coinbase Wallet",
    description: "Mobile app or extension",
    icon: "🔵",
    helpUrl: "https://www.coinbase.com/wallet",
  },
  {
    id: "walletConnect",
    name: "WalletConnect",
    description: walletConnectIsConfigured
      ? "Connect with a mobile wallet"
      : "Unavailable until the project ID is configured",
    icon: "🔗",
    helpUrl: "https://walletconnect.com/",
  },
];

function friendlyError(error: unknown) {
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  if (message.includes("reject") || message.includes("denied") || message.includes("user rejected")) {
    return "The request was declined. You are not signed in.";
  }
  if (
    message.includes("connector not found") ||
    message.includes("provider not found") ||
    message.includes("not installed") ||
    message.includes("no injected")
  ) {
    return "No browser wallet was found. Install MetaMask or choose another wallet.";
  }
  if (message.includes("chain") || message.includes("network")) {
    return "Switch your wallet to Ethereum, Base, or Polygon and try again.";
  }
  return "Wallet sign-in could not be completed. Please try again.";
}

async function readResponseMessage(response: Response) {
  try {
    const body = (await response.json()) as { message?: unknown };
    if (typeof body.message === "string") return body.message;
  } catch {
    // Use the status-based message below when the response isn't JSON.
  }
  return `Request failed (${response.status}).`;
}

export default function WalletConnectModal({ isOpen, onClose }: WalletConnectModalProps) {
  const { connectors, connectAsync, isPending: isConnecting } = useConnect();
  const { address: connectedAddress, chainId: connectedChainId, connector: activeConnector } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const queryClient = useQueryClient();
  const [busyWallet, setBusyWallet] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleWalletSignIn = async (connectorId: string) => {
    setErrorMessage("");
    setBusyWallet(connectorId);

    try {
      const connector = connectors.find((candidate) => candidate.id === connectorId);
      if (!connector) {
        if (connectorId === "walletConnect" && !walletConnectIsConfigured) {
          throw new Error("WalletConnect is not configured.");
        }
        throw new Error("Wallet connector is unavailable.");
      }

      let address = connectedAddress;
      let chainId = connectedChainId;
      if (!address || activeConnector?.id !== connectorId) {
        const connected = await connectAsync({ connector });
        address = connected.accounts[0];
        chainId = connected.chainId;
      }

      if (!address || !chainId || !supportedWalletChainIds.includes(chainId as 1 | 8453 | 137)) {
        throw new Error("Unsupported wallet network.");
      }

      const nonceResponse = await fetch("/api/auth/siwe/nonce", {
        credentials: "include",
        cache: "no-store",
      });
      if (!nonceResponse.ok) {
        throw new Error(await readResponseMessage(nonceResponse));
      }
      const { nonce } = (await nonceResponse.json()) as { nonce?: string };
      if (!nonce) throw new Error("Wallet sign-in challenge was missing.");

      const issuedAt = new Date();
      const expiresAt = new Date(issuedAt.getTime() + 5 * 60 * 1000);
      const domain = window.location.host;
      const message = [
        `${domain} wants you to sign in with your Ethereum account:`,
        address,
        "",
        "Sign in to The Portal. This signature does not send a transaction.",
        "",
        `URI: ${window.location.origin}`,
        "Version: 1",
        `Chain ID: ${chainId}`,
        `Nonce: ${nonce}`,
        `Issued At: ${issuedAt.toISOString()}`,
        `Expiration Time: ${expiresAt.toISOString()}`,
      ].join("\n");

      const signature = await signMessageAsync({ account: address, message });
      const verificationResponse = await fetch("/api/auth/siwe/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message, signature }),
      });
      if (!verificationResponse.ok) {
        throw new Error(await readResponseMessage(verificationResponse));
      }

      await queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      onClose();
    } catch (error) {
      setErrorMessage(friendlyError(error));
    } finally {
      setBusyWallet(null);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="glassmorphism border-2 border-cyan-400/30 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-orbitron font-bold text-2xl text-center">
            Sign in with a wallet
          </DialogTitle>
          <DialogDescription className="text-center text-gray-300">
            Sign a one-time message to sign in or link your wallet. This does not send a transaction.
          </DialogDescription>
        </DialogHeader>

        {connectedAddress && (
          <p className="text-sm text-center text-cyan-300">
            Connected: {connectedAddress.slice(0, 6)}…{connectedAddress.slice(-4)}
          </p>
        )}

        <div className="space-y-3 mt-4">
          {walletOptions.map((wallet) => {
            const unavailable = wallet.id === "walletConnect" && !walletConnectIsConfigured;
            const pending = busyWallet === wallet.id || isConnecting;
            return (
              <Button
                key={wallet.id}
                type="button"
                onClick={() => void handleWalletSignIn(wallet.id)}
                disabled={unavailable || Boolean(busyWallet) || isConnecting}
                className="w-full glassmorphism p-4 rounded-xl hover:bg-white/10 flex items-center gap-4 h-auto disabled:opacity-60"
                variant="ghost"
              >
                <span aria-hidden="true" className="text-2xl w-10">{wallet.icon}</span>
                <span className="text-left flex-1">
                  <span className="block font-bold">{wallet.name}</span>
                  <span className="block text-sm text-gray-400">
                    {pending ? "Waiting for wallet…" : wallet.description}
                  </span>
                </span>
              </Button>
            );
          })}
        </div>

        <p className="text-xs text-center text-gray-400">
          Don’t have a wallet?{" "}
          <a href="https://metamask.io/download/" target="_blank" rel="noreferrer" className="text-cyan-300 underline">
            Install MetaMask
          </a>
          .
        </p>

        {errorMessage && (
          <p role="alert" className="text-sm text-red-300 text-center">
            {errorMessage}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
