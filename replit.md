# The Portal - Replit.md

## Overview

The Portal is a revolutionary Web3 platform that bridges traditional real estate and digital assets, offering seamless integration with multiple metaverse platforms. It's built as a full-stack application with a React frontend and Express backend, featuring NFT marketplace functionality, real estate tokenization, and comprehensive digital asset management.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **Styling**: Tailwind CSS with custom Portal-themed design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **3D Graphics**: Three.js for interactive portal animations

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon (serverless PostgreSQL)
- **API Design**: RESTful endpoints with JSON responses
- **Session Management**: PostgreSQL session store

## Key Components

### Database Layer
- **Schema Location**: `shared/schema.ts` - shared between client and server
- **Tables**: 
  - `users` - User accounts with roles (creator, developer, investor)
  - `npcPersonas` - Seeded, prewritten guide personas
  - `onboardingSteps` - User onboarding progress tracking
  - `contactMessages` - Validated messages submitted through the contact form
- **Validation**: Zod schemas for type-safe data validation

### Authentication System
- Email accounts use bcrypt password hashes and PostgreSQL-backed Express sessions.
- Signup and login establish a session through the auth endpoints; logout and current-user endpoints are also available.
- Wallet sign-in uses MetaMask or Coinbase Wallet with a one-time Sign-In with Ethereum message; WalletConnect requires a configured project ID.
- Wallet-only accounts have no placeholder email or username, and public user responses omit password hashes.
- Guest access is browsing only and does not authenticate API requests.

### Core Features
- **Marketplace**: Listing shell with an empty state until verified inventory is connected
- **Asset Creation**: Prototype furniture and property creation screens; no live minting or tokenization
- **Trading Interface**: Empty state until verified market, order, and account data are connected
- **Documentation**: Comprehensive API docs and user guides
- **Pricing**: Owner-approved three-tier plans: Explorer ($12/month), Creator Pro ($49/month), and Enterprise ($199/month)

### UI/UX Design
- **Theme**: Cyberpunk-inspired with Portal branding
- **Color Scheme**: Dark mode with cyan/purple accents
- **Typography**: Orbitron for headings, Inter for body text
- **Animations**: CSS transitions and Three.js portal effects
- **Responsive**: Mobile-first design approach

## Data Flow

### Client-Server Communication
1. Frontend makes HTTP requests to `/api/*` endpoints
2. Express middleware handles request logging and error handling
3. Route handlers process business logic using Drizzle ORM
4. Responses return JSON data to React components
5. TanStack Query manages caching and synchronization

### Database Operations
- Drizzle ORM provides type-safe database operations
- Connection pooling via Neon's serverless PostgreSQL
- Migrations stored in `./migrations` directory
- Schema definitions shared between client and server

## External Dependencies

### Third-Party Services
- **CoinGecko API**: Cryptocurrency prices cached on the server for 60 seconds; responses include their fetch timestamp.
- **Cloudflare Turnstile**: Used for signup and repeated failed logins when both keys are configured; otherwise signup falls back to a strict rate limit and honeypot.
- **WalletConnect**: Optional wallet connector; unavailable until `VITE_WALLETCONNECT_PROJECT_ID` is configured.
- **Neon Database**: Serverless PostgreSQL hosting
- **Replit**: Development environment and deployment

### NPT and Asset Management
- Multi-platform metaverse support (Sandbox, Decentraland, VRChat)
- ERC-20 token standards for fractional ownership
- Smart contract integration for automated escrow and royalties

## Deployment Strategy

### Development Environment
- **Dev Server**: Vite dev server with HMR
- **Backend**: tsx for TypeScript execution
- **Database**: Neon development instance

### Production Build
- **Frontend**: Vite build to `dist/public`
- **Backend**: esbuild bundle to `dist/index.js`
- **Static Assets**: Served via Express static middleware
- **Environment**: NODE_ENV=production configuration

### Build Commands
- `npm run dev` - Development with hot reload
- `npm run build` - Production build
- `npm run start` - Production server
- `npm run db:push` - Database schema updates

## Recent Changes

### Historical MVP prototype notes - July 04, 2025
- The earlier client auto-updater generated simulated listing, metaverse, uptime, and feature-release events. It was removed in Sprint 1 (Dec 2026).
- The crypto ticker is the only market feed and now displays the server-reported fetch time.
- The language selector and metaverse controls remain prototypes without translation or metaverse integrations; Sprint 2 replaced the earlier wallet mockup with SIWE-based wallet sign-in.

## Architecture Updates

### Market data and release announcements
- `/api/crypto-prices` uses a 60-second in-process cache and returns `fetchedAt`.
- The release-announcement list is static and starts empty; no random feature announcements are generated.
- A failed price request is shown as unavailable rather than displaying retained or zero-valued prices.

### Language Internationalization
- Language selector is a preview control only; selecting a language does not translate the site or persist a preference.

### Metaverse Integration
- **Platform-Specific Handlers**: Dedicated interfaces for each metaverse platform
- **Asset Management**: Upload, export, and conversion tools
- **Requirements Engine**: Dynamic platform requirement display
- **File Processing**: Multi-format asset support with validation

## Changelog

### Sprint 1 (Dec 2026)
- Removed fabricated auto-update events and the unsupported homepage uptime/usage statistics.
- Added a 60-second server-side CoinGecko cache, `fetchedAt` metadata, and explicit unavailable UI on fetch errors.
- Added bcrypt password hashing at cost 12, Postgres-backed sessions, login/logout/current-user endpoints, signup/login rate limits, and password-free user responses.
- Added a homepage login modal wired to the authenticated login endpoint.
- Replaced fabricated marketplace listings and item details with a no-listings state, and removed unverified trading figures in favor of an unavailable-data state; header search now shows an empty state until verified listings are connected.
- Kept the owner's confirmed three-tier monthly pricing: Explorer $12, Creator Pro $49, and Enterprise $199.
- Restricted onboarding reads and writes to the signed-in account, validated numeric user IDs, and limited roles to creator, developer, or investor.
- Made hero and compliance copy readable English with decorative runes hidden from assistive technology, moved homepage trust badges to one config array, and made setup progress session/API-backed.
- No production publish or deployment was performed.

### Sprint 1b (Dec 2026)
- Reworded homepage and footer badges: security-first infrastructure; GDPR and CCPA privacy principles; low-cost minting; fractional ownership tools with the applicable-regulations note; creator tools in development; designed for cross-chain support; and payment security design.
- Removed the Enterprise $10M insurance claim; changed legal compliance tools to compliance-ready reporting exports and institutional-grade security to enhanced account security controls; marked the 100K-calls API as planned. Plan prices and transaction fees remain unchanged.
- Changed the investor path from yield opportunities to portfolio insights, removed return/yield/profit-oriented marketing copy, and added the fractional-ownership availability note near the feature.
- Removed unverified property yield and revenue figures, softened tokenization and trading copy, and marked non-live documentation analytics and automation controls as planned.
- Rewrote concierge and seeded-persona privacy and royalty answers to describe design intent and prototype limits; existing seeded persona messages are updated to the softened copy on startup.
- Updated signup privacy-consent wording to avoid claiming legal compliance. No production publish or deployment was performed.

### Sprint 2 (Dec 2026)
- Replaced wallet popups with MetaMask and Coinbase Wallet connectors plus Sign-In with Ethereum. Wallet-only accounts use a wallet address without fabricated email or username values; a wallet can only belong to one account.
- Added WalletConnect support that requires `VITE_WALLETCONNECT_PROJECT_ID`. That setting was not provided in this workspace, so WalletConnect is visibly unavailable until configured.
- Replaced Nova's online/chat presentation with a guided tour and four prewritten topic answers; no AI provider is connected.
- Added About, Contact, Privacy, and Terms pages. Contact messages are validated, rate-limited, and stored; the Privacy and Terms pages are drafts pending legal review.
- Replaced the footer's placeholder links with existing routes or removed links without a real destination.
- When both `VITE_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are set, signup requires verified Turnstile and login requires it after three failed attempts. If either key is missing, signup hides the widget and uses a three-per-hour IP limit plus a honeypot; one startup warning is logged. Neither key is set in this workspace.
- Production schema approach: the app and Drizzle use `DATABASE_URL`, classified as Replit-managed development; Publish maps it to its managed production database and applies the schema diff after build for owner review. `NEON_DATABASE_URL` is not referenced by the app. No startup DDL migration was added.
- No production publish or deployment was performed.

- July 05, 2025. Restructured pricing into 3-tier subscription model: Explorer ($12/mo), Creator Pro ($49/mo), Enterprise ($199/mo)
- July 05, 2025. Implemented sold items management system with automatic replacement functionality
- July 05, 2025. Activated search navigation from header to marketplace with URL parameter passing
- July 05, 2025. Replaced "gas-free" wording with "low-cost minting"; no gas subsidy is claimed
- July 04, 2025. Added prototype language, wallet, and metaverse screens; these are not live integrations.
- July 04, 2025. Initial setup

## Known mock/placeholder data

Marketplace, item details, trading, and search show empty or unavailable states until verified sources are connected. Pricing displays the owner's confirmed three-tier amounts and original plan features; billing checkout is not connected.

The following items still contain sample content, simulated flows, or unverified product claims; they are not live marketplace, trading, payment, or integration data:

- `client/src/components/header.tsx` — search remains an empty state until verified listings exist; the language selector changes its label but does not translate the site.
- `client/src/pages/pricing.tsx` and `client/src/components/floating-pricing-widget.tsx` — owner-confirmed plan prices and feature lists are shown, but billing checkout is not connected; `client/src/config/pricing-plans.ts` is the shared source.
- `client/src/components/modals/wallet-connect-modal.tsx` and `client/src/lib/wagmi-config.ts` — wallet sign-in uses SIWE; WalletConnect is unavailable until its project ID is configured.
- `client/src/components/modals/signup-modal.tsx` and `server/routes.ts` — Turnstile is enforced when both keys exist; otherwise the widget is hidden and signup uses a three-per-hour IP limit plus a honeypot.
- `client/src/pages/api-docs.tsx` — example endpoints and payloads that are not all implemented by the server.
- `client/src/pages/documentation.tsx` — static examples and product/support descriptions that still need owner review.
- `client/src/components/npc-concierge.tsx` and `server/storage.ts` — Nova and the seeded personas use prewritten content; no live AI concierge is connected.
- `client/src/pages/create-property-twin.tsx` — simulated upload progress and locally generated property/contract previews; no real tokenization occurs.
- `client/src/pages/mint-furniture.tsx` — simulated upload/mint progress and generated token identifiers.
- `client/src/components/onboarding-wizard.tsx` — role descriptions and feature lists are static copy; the displayed progress itself is read from the authenticated user's API record.
- `client/src/components/ui/sidebar.tsx` — randomized widths are only skeleton-placeholder decoration, not user or business data.
- `client/src/config/homepage-trust-badges.ts` — centralized trust wording describes design intent; it does not claim certification or independent verification.
- `client/src/pages/privacy.tsx` and `client/src/pages/terms.tsx` — plain-English drafts that still require legal review.

## User Preferences

Preferred communication style: Simple, everyday language.
