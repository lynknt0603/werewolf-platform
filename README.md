# Ma Sói — Werewolf Offline Card Dealer

A mobile-first Progressive Web App (PWA) for secret role dealing in in-person **Werewolf** (*Ultimate Werewolf Deluxe Edition* & *Character* expansions) sessions. Built as a zero-backend static client, it supports both single-device **pass-and-play** dealing and optional **stateless QR card sharing** so players can view and conceal their assigned role on their own phones.

> **Localization note:** The application UI and role compendium are written in Vietnamese to serve local tabletop groups, with full bilingual (Vietnamese & English) search support.

---

## Core Capabilities

### Deck Setup & Validation
- **49 Built-in Roles:** Curated role catalog with authentic card artwork, bilingual titles, faction metadata, abilities, and moderator notes across *Ultimate* and *Character* editions.
- **Live Composition Metrics:** Real-time player count, active role count, and per-faction breakdown (`Villagers`, `Werewolves`, `Alignment-Shifting`, `Third-Party`).
- **Multi-Criteria Filtering & Search:** Combine multiple edition (`Character`, `Ultimate`) and faction filters alongside Unicode NFD diacritic-insensitive search across Vietnamese and English role names.
- **Strict Role Quantity Invariants:**
  - `Villager` (`villager`) and `Werewolf` (`werewolf`): uncapped (`maxQuantity: null`).
  - `Mason` (`mason` / *Sinh Đôi*): strictly paired (`maxQuantity: 2`, `quantityStep: 2` — toggles `0 ↔ 2`).
  - All other 46 special roles and Werewolf variants: capped at `1` copy per deck.
- **Safe Persistence:** Automatically saves only the host's last deck configuration and QR preference to `localStorage` (sanitized on load). Active decks and role assignments are never persisted to disk.

### Privacy-First Pass-and-Play Dealing
- **Unbiased Shuffling:** Uses Fisher–Yates backed by Web Crypto (`crypto.getRandomValues`, with `Math.random` fallback) and assigns each dealt card a unique `instanceId`.
- **Zero-Leak DOM Rendering:** Role artwork, names, and abilities are never mounted in the DOM while a card is `unrevealed` or `hidden`. When revealed, role descriptions, abilities, and notes live inside a collapsed-by-default tips drawer beneath the **Hide Card** button so the primary hide action remains immediately reachable on mobile screens.
- **Enforced Turn Flow:** Left/right carousel arrows flank the card for stepping between previous and next players while locked during active reveals. Players cannot advance past an unviewed seat until its card is hidden (or its personal QR has been opened), and navigating back or forward always presents cards face-down. The role library tab is locked for the duration of a deal.
- **Background Auto-Hide Guard:** Listens to `visibilitychange` and `window.blur` to immediately conceal any exposed card when switching apps/tabs or locking the screen.
- **Ephemeral Session Memory:** The shuffled deck is wiped from memory as soon as dealing completes or is canceled.

### Stateless Offline QR Card Sharing
- Optional host setting (**Sinh QR offline**) that renders a personal QR code for the active player during dealing, plus a one-tap link copy action.
- Encodes `{ v, p, r }` (version, player number, role ID) into a salted, XOR-obfuscated Base64URL hash token (`#qr=<token>`). Camera link previews never expose role names in plaintext, and identical roles receive distinct QR codes.
- Scanning opens a standalone card view (`QrCardView`) on the player's own device with reveal/hide toggles and the same background auto-hide privacy guard—requiring no backend or WebSocket room.
- Automatically detects `localhost` / loopback hosts and warns the host to use a LAN IP or deployed URL for cross-device scanning.

### Role Compendium & Offline PWA
- **49-Card Reference Library:** Responsive card grid with lazy-loaded artwork, faction/edition badges, filtering, and detail modals.
- **Installable & Offline-Ready:** Self-hosted `Inter` font (`@fontsource/inter`), bundled card imagery, and Workbox precaching via `vite-plugin-pwa` (`registerType: 'autoUpdate'`).

---

## Architecture Overview

Domain rules and dealing state transitions are encapsulated behind a storage- and transport-agnostic `GameService` contract (`src/services/game/gameService.ts`), decoupling game logic from React components. This allows an online multiplayer implementation (e.g., Supabase Realtime) to adopt the same interface without rewriting the UI layer.

### Dealing Lifecycle

```text
Session lifecycle:
  setup ──(startDealing)──▶ dealing ──(final player)──▶ completed
    ▲                         │                             │
    └───────(resetToSetup)────┴───────(resetToSetup)────────┘
                              ▲                             │
                              └───────(startNewDeal)────────┘

Per-player turn (inside dealing):
  unrevealed ──(reveal)──▶ revealing ──(hide / blur)──▶ hidden ──(nextPlayer)──▶ next turn
      │                        ▲                          │
      │                        └────────(review)──────────┘
      └──(openQr, optional)──▶ QR code ──(nextPlayer)───▶ next turn
```

### Project Structure

```text
src/
├── assets/cards/             # 49 card artworks + card back asset
├── components/               # Reusable UI primitives (CardImage, RoleCard, CardBack,
│                             # QrCardDisplay, RoleDetailModal, QuantitySelector, badges)
├── data/
│   └── roles.ts              # Canonical 49-role catalog & default 8-player setup
├── features/
│   ├── library/              # Searchable/filterable role compendium screen
│   └── offline/
│       ├── setup/            # Deck configuration & live faction statistics
│       ├── dealing/          # Multi-state secret dealing stage
│       ├── completed/        # Post-deal summary (zero role exposure)
│       └── qr/               # Hash-routed personal card viewer (#qr=<token>)
├── hooks/
│   └── useOfflineGame.ts     # React adapter over OfflineGameService + privacy listeners
├── services/game/
│   ├── gameService.ts        # Shared GameService interface & GamePublicState contract
│   └── offlineGameService.ts # In-memory pass-and-play state machine
├── styles/                   # Design tokens (tokens.css) & mobile-first global styles
├── types/                    # Domain TypeScript definitions (Role, GamePhase, payloads)
└── utils/                    # Fisher-Yates shuffle, validation/clamping, QR codec,
                              # localStorage persistence, diacritic-insensitive search
```

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework & Language | React 18, TypeScript 5.6 |
| Build & PWA | Vite 6, `vite-plugin-pwa` (Workbox) |
| Styling & Assets | CSS Modules, CSS Custom Properties, `@fontsource/inter`, `lucide-react` |
| QR Generation | `qrcode` (client-side data URL rendering) |
| Testing | Vitest 2, React Testing Library, `jsdom` |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18`
- **npm** `>= 9`

### Installation & Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Expose dev server on your local network (required to scan QR codes from other phones)
npm run dev -- --host
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with HMR. |
| `npm test` | Runs the full unit and UI integration test suite once (`vitest run`). |
| `npm run test:watch` | Runs Vitest in interactive watch mode. |
| `npm run build` | Type-checks via `tsc -b` and produces the production bundle + PWA assets in `dist/`. |
| `npm run preview` | Serves the production build locally for verification. |

---

## Testing

Tests are written with Vitest and React Testing Library under `jsdom`:

- **[`src/services/game/offlineGameService.test.ts`](src/services/game/offlineGameService.test.ts)** — Verifies quantity caps, paired-step clamping (`mason`), sanitization of untrusted `localStorage` data, Fisher–Yates cardinality invariants, dealing state transitions, and memory wiping on completion/reset.
- **[`src/utils/qrCardCodec.test.ts`](src/utils/qrCardCodec.test.ts)** — Verifies salted token encoding/decoding, non-leakage of plaintext role IDs, malformed/unknown role rejection, and `#qr=` hash URL parsing.
- **[`src/App.test.tsx`](src/App.test.tsx)** — End-to-end UI tests covering deck setup controls, multi-filter behavior, DOM privacy guarantees across the full dealing flow, and QR card view rendering.

Run all checks before opening a pull request:

```bash
npm test && npm run build
```

---

## Deployment

The build produces a self-contained static bundle in `dist/` with no server-side runtime dependencies.

### Vercel

Pre-configured via [`vercel.json`](vercel.json) with immutable caching for hashed `/assets/*` and `max-age=0, must-revalidate` headers for `/sw.js` and `/manifest.webmanifest`:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

### Cloudflare Pages

- **Build Command:** `npm run build`
- **Build Output Directory:** `dist`

### GitHub Pages

`vite.config.ts` defaults to `base: './'`, which works for both root domains and repository subpaths. To pin an explicit subpath, set `VITE_BASE_PATH` at build time:

```bash
VITE_BASE_PATH=/werewolf-platform/ npm run build
```

Deploy the resulting `dist/` directory via `gh-pages` or a GitHub Actions workflow.

---

## Extending the Role Catalog

1. Add the card artwork (PNG, WebP, or JPG preserving its native aspect ratio) to `src/assets/cards/`.
2. Import the asset in [`src/data/roles.ts`](src/data/roles.ts).
3. Append a new entry to `ROLES` conforming to the `Role` interface in [`src/types/role.ts`](src/types/role.ts):
   - `id`: Unique `kebab-case` identifier.
   - `name`: Vietnamese display name.
   - `englishName`: Official English card title.
   - `faction`: `'Phe Dân Làng' | 'Phe Ma Sói' | 'Đổi Phe' | 'Phe Thứ 3'`.
   - `tags`: Edition tags (`Array<'character' | 'ultimate'>`, or `[]` if untagged).
   - `image`: Static asset import from `src/assets/cards/`.
   - `description`, `abilities`, `notes?`: Vietnamese role summary, night/day abilities, and optional edge-case notes.
   - `maxQuantity`: `1` for standard unique roles (`null` is reserved for `villager` and `werewolf`; custom caps/pairs can also set `quantityStep`).
4. Run `npm test && npm run build` to verify catalog invariants, UI rendering, and Workbox precache size limits (currently `3 MiB` per file in `vite.config.ts`).
