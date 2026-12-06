import { createConfig, http } from "wagmi";
import { base, mainnet, polygon } from "wagmi/chains";
import { coinbaseWallet, injected, walletConnect } from "wagmi/connectors";

const walletConnectProjectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID?.trim() ?? "";

export const walletConnectIsConfigured = walletConnectProjectId.length > 0;
export const supportedWalletChainIds = [mainnet.id, base.id, polygon.id] as const;

export const wagmiConfig = createConfig({
  chains: [mainnet, base, polygon],
  connectors: [
    injected({ shimDisconnect: true }),
    coinbaseWallet({ appName: "The Portal" }),
    ...(walletConnectIsConfigured
      ? [walletConnect({ projectId: walletConnectProjectId })]
      : []),
  ],
  transports: {
    [mainnet.id]: http(),
    [base.id]: http(),
    [polygon.id]: http(),
  },
});
