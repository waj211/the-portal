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
  - `npcPersonas` - AI-powered assistant personas
  - `onboardingSteps` - User onboarding progress tracking
- **Validation**: Zod schemas for type-safe data validation

### Authentication System
- Email accounts use bcrypt password hashes and PostgreSQL-backed Express sessions.
- Signup establishes a session; homepage signup and login modals use the session-backed auth endpoints.
- Wallet connection buttons are prototype UI, not a real wallet authentication integration.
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
- The language selector, wallet connection screens, and metaverse controls are prototype interactions; they do not provide translation, wallet, or metaverse provider integrations.

## Architecture Updates

### Market data and release announcements
- `/api/crypto-prices` uses a 60-second in-process cache and returns `fetchedAt`.
- The release-announcement list is static and starts empty; no random feature announcements are generated.
- A failed price request is shown as unavailable rather than displaying retained or zero-valued prices.

### Language Internationalization
- **Multi-Language Framework**: Extensible language selection system
- **Flag Indicators**: Visual country/region identification
- **Responsive Design**: Mobile-optimized language dropdown
- **State Management**: Persistent language preferences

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
- Removed fabricated marketplace listings, item details, trading balances/activity, and header search results; replaced those screens with clear unavailable/empty states.
- Kept the owner's confirmed three-tier monthly pricing and original feature lists: Explorer $12, Creator Pro $49, and Enterprise $199.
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

- July 05, 2025. Restructured pricing into 3-tier subscription model: Explorer ($12/mo), Creator Pro ($49/mo), Enterprise ($199/mo)
- July 05, 2025. Implemented sold items management system with automatic replacement functionality
- July 05, 2025. Activated search navigation from header to marketplace with URL parameter passing
- July 05, 2025. Replaced "gas-free" wording with "low-cost minting"; no gas subsidy is claimed
- July 04, 2025. Added prototype language, wallet, and metaverse screens; these are not live integrations.
- July 04, 2025. Initial setup

## Known mock/placeholder data

Marketplace, item details, trading, and search show empty or unavailable states until verified sources are connected. Pricing displays the owner's confirmed three-tier amounts and original plan features; billing checkout is not connected.

The following items still contain sample content, simulated flows, or unverified product claims; they are not live marketplace, trading, payment, or integration data:

- `client/src/components/header.tsx` — search results are unavailable until a verified listing source is connected; wallet connection remains a prototype popup.
- `client/src/pages/pricing.tsx` and `client/src/components/floating-pricing-widget.tsx` — owner-confirmed plan prices and feature lists are shown, but billing checkout is not connected. `client/src/config/pricing-plans.ts` is their shared source.
- `client/src/components/modals/wallet-connect-modal.tsx` — wallet buttons show a mock connection alert and do not connect to a provider.
- `client/src/components/modals/signup-modal.tsx` — CAPTCHA verification is simulated in the browser and is not a real CAPTCHA service.
- `client/src/pages/api-docs.tsx` — example endpoints and payloads that are not all implemented by the server.
- `client/src/pages/documentation.tsx` — static examples and feature/support claims that need product verification.
- `client/src/components/npc-concierge.tsx` and `server/storage.ts` — canned concierge responses and seeded personas; no live AI concierge is connected.
- `client/src/pages/create-property-twin.tsx` — simulated upload progress and locally generated property/contract previews; no real tokenization occurs.
- `client/src/pages/mint-furniture.tsx` — simulated upload/mint progress and generated token identifiers.
- `client/src/components/onboarding-wizard.tsx` — role descriptions and feature lists are static copy; the displayed progress itself is read from the authenticated user's API record.
- `client/src/components/ui/sidebar.tsx` — randomized widths are only skeleton-placeholder decoration, not user or business data.
- `client/src/components/footer.tsx` — several footer links still use `#` placeholders.
- `client/src/config/homepage-trust-badges.ts` — centralized trust wording describes design intent; it does not claim certification or independent verification.

## User Preferences

Preferred communication style: Simple, everyday language.