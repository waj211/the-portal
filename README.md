![The Portal](assets/banner.svg)

# The Portal

A Web3 platform that bridges traditional real estate and digital assets: an NFT marketplace, real estate tokenization, and asset tools in one place. Built by William Johnson.

## Features

- **Marketplace** for NFTs and tokenized real estate, with search and sold-item replacement
- **Asset creation**: furniture minting and property (digital twin) tokenization tools
- **Trading interface** with order management
- **Wallet sign-in** (MetaMask, WalletConnect, Coinbase Wallet), email accounts, and guest browsing
- **Metaverse export** interfaces for 8 platforms (for example Sandbox, Decentraland, VRChat) with FBX, OBJ and GLTF file support
- **Live data refresh**: crypto prices, marketplace volume and system status update automatically
- **60+ language** selector
- **Pricing** in three tiers: Explorer, Creator Pro, Enterprise
- **API docs and user documentation** pages

## Design

Cyberpunk-inspired dark theme with cyan and purple accents, Orbitron headings, Inter body text, Three.js portal animation, and a mobile-first layout. The landing concept is "One Gate. Infinite Assets." with a guided onboarding wizard (role, wallet and ID, first action, storefront preview) and an on-page concierge assistant.

## Stack

| Layer | Tools |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Radix UI, shadcn/ui, TanStack Query, Wouter, Three.js |
| Backend | Node.js, Express, TypeScript (ES modules) |
| Data | PostgreSQL (Neon), Drizzle ORM, Zod validation |
| External | CoinGecko price API |

## Run

```bash
npm run dev       # development with hot reload
npm run build     # production build
npm run start     # production server
npm run db:push   # apply schema changes
```

## Status

Developed in Replit. This repository holds the project overview; source is synced from the Replit workspace.

More of my work: https://github.com/waj211
