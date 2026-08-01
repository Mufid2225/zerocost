# ZeroCost AI Providers — Architecture

> **Last Updated:** July 2026  
> **Tech Stack:** Next.js 14 (Pages Router) · TypeScript 5.4 · Tailwind CSS 3.4  
> **Deployment Target:** Vercel (pending)

---

## 1. Project Overview

**ZeroCost AI Providers** is a curated directory of free AI providers, APIs, and developer tools. Developers browse, search, filter, and bookmark providers — all read-only for end users. Admin CRUD is handled client-side via localStorage with a password gate.

### Core Principles

- **Curated directory only** — the admin manually tests and adds providers; users cannot submit/edit.
- **Static-first** — data lives in TypeScript files; no database required for Phase 1.
- **Dark-first design** — dark mode is the default and hero experience; light mode is secondary.
- **Single accent color** — blue (#60a5fa) is the only accent, used sparingly.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | Next.js 14 (Pages Router) | SSG, routing, API routes |
| **Language** | TypeScript 5.4 | Type safety, strict mode |
| **Styling** | Tailwind CSS 3.4 + CSS custom properties | Utility-first + design tokens |
| **Icons** | Material Symbols Outlined (Google Fonts) | Icon system |
| **Font** | Geist (self-hosted .woff2 via `geist` npm) | Primary + monospace typeface |
| **Animations** | tailwindcss-animate | Page transitions, toast animations |
| **Design Tool** | Stitch (MCP) | UI prototyping references in `stitch-ref/` |

### Dependencies (package.json)

```json
{
  "dependencies": {
    "geist": "^1.7.2",
    "next": "14.2.3",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "tailwindcss": "3.4.0",
    "tailwindcss-animate": "^1.0.7"
  },
  "devDependencies": {
    "@types/node": "^20.12.5",
    "@types/react": "^18.2.57",
    "autoprefixer": "^10.5.4",
    "eslint": "8.57.0",
    "eslint-config-next": "14.2.3",
    "postcss": "^8.5.23",
    "typescript": "5.4.5"
  }
}
```

---

## 3. Directory Structure

```
free-ai-providers/
├── .eslintrc.json                    # ESLint config (Next.js)
├── .gitignore
├── DESIGN.md                         # Full design system reference
├── SCOPE.md                          # Development scope & workflow
├── ARCHITECTURE.md                   # ← This file
├── next.config.js                    # Next.js config (reactStrictMode, swcMinify)
├── package.json
├── postcss.config.js
├── tailwind.config.js                # Tailwind + custom design tokens
├── tsconfig.json                     # Path aliases: @/*, @components/*
│
├── components/                       # Reusable UI components
│   ├── Layout.tsx                    # Shared header, footer, bottom nav
│   ├── PageTransition.tsx            # Opacity fade between routes
│   ├── ProviderCard.tsx              # Provider card with bookmark + tags
│   ├── ThemeToggle.tsx               # Dark/light mode toggle
│   ├── Toast.tsx                     # Individual toast + container
│   └── ToastProvider.tsx             # Toast context provider
│
├── data/                             # Static data sources
│   ├── categories.ts                 # 8 categories with filter functions
│   ├── iconMap.ts                    # Per-provider icons + accent colors
│   └── providers.ts                  # Provider type + all providers array
│
├── hooks/                            # Custom React hooks
│   ├── index.ts                      # Re-exports (useBookmarks, useDebounce)
│   ├── useBookmarks.ts               # localStorage bookmark management
│   ├── useDebounce.ts                # Generic debounce hook (300ms default)
│   └── useTheme.ts                   # localStorage theme persistence
│
├── pages/                            # Next.js Pages Router
│   ├── _app.tsx                      # App wrapper: ToastProvider, SEO, PageTransition
│   ├── index.tsx                     # Home: search bar, category filters, provider grid
│   ├── categories.tsx                # Category cards with provider counts
│   ├── saved.tsx                     # Bookmarked providers (empty state + grid)
│   ├── admin.tsx                     # Admin dashboard (password gate + CRUD)
│   │
│   ├── providers/
│   │   └── [slug].tsx               # Provider detail page
│   │
│   └── api/                          # Serverless API routes
│       ├── providers.ts              # GET: search, filter, paginate providers
│       ├── health.ts                 # GET: per-provider or all API health checks
│       ├── fetch-metadata.ts         # GET: scrape OG metadata from a URL
│       └── sitemap.ts                # GET: dynamic XML sitemap
│
├── public/                           # Static assets
│   ├── fonts/                        # Self-hosted Geist .woff2 files
│   ├── robots.txt
│   └── (og.png — pending)
│
├── stitch-ref/                       # Stitch-generated HTML design references
│   ├── home.html
│   ├── categories.html
│   └── saved.html
│
└── styles/
    └── globals.css                   # @font-face, CSS custom properties, Tailwind layers
```

---

## 4. Component Architecture

### 4.1 Component Tree

```
<App> (_app.tsx)
  ├── <ToastProvider>
  │     ├── <PageTransition>              # Opacity fade on route change
  │     │     └── <Component {...pageProps} />
  │     │           ├── Home:  <Layout> → <ProviderCard /> × N
  │     │           ├── Categories: <Layout> → Category cards
  │     │           ├── Saved:    <Layout> → Saved grid / empty state
  │     │           ├── Detail:   <Layout> → Provider hero, code snippets, features
  │     │           └── Admin:    <Layout> → Password gate → CRUD form + list
  │     └── <Toast> (portal, fixed position)
  └── Plausible Analytics script
```

### 4.2 Component Roles

| Component | Responsibility |
|-----------|---------------|
| `Layout` | Fixed header (80px) with nav + ThemeToggle; footer; mobile bottom nav (4 items). Accepts `activePage` for active nav state and `backLink` for detail pages. |
| `ProviderCard` | Glass card with icon, bookmark toggle, title, description, tags (max 2 + overflow count), "View Details" link. Uses `iconMap` + `accentBgs` from data layer. |
| `ThemeToggle` | Reads/writes `zerocost-theme` in localStorage. Toggles `.light`/`.dark` class on `<html>`. |
| `ToastProvider` | React context providing `toast(message, type)` to all children. Manages toast stack with auto-dismiss (3s). |
| `Toast` | Renders individual toast (success/error/info) with icon, message, and slide-in animation. |
| `PageTransition` | Listens to `router.events` for route changes; fades opacity 100% ↔ 60% over 200ms. |

### 4.3 Layout Structure

```
┌──────────────────────────────────────┐
│  HEADER (fixed, 80px, blur backdrop) │
│  [Logo] [Explore | Categories | Saved] [ThemeToggle] │
├──────────────────────────────────────┤
│                                      │
│  MAIN CONTENT (pt-32 = 128px offset) │
│  max-w-container-max (1200px)        │
│  px-margin-mobile (20px)             │
│  md:px-margin-desktop (64px)         │
│                                      │
├──────────────────────────────────────┤
│  FOOTER (bg-surface-container-lowest)│
├──────────────────────────────────────┤
│  BOTTOM NAV (mobile only, fixed)     │
│  [Explore] [Categories] [Saved] [Profile] │
└──────────────────────────────────────┘
```

---

## 5. Data Layer

### 5.1 Provider Data Model

```typescript
type Provider = {
  slug: string;              // URL-friendly ID (e.g., "hugging-face")
  name: string;              // Display name
  initials: string;          // 2-letter fallback icon (e.g., "HF")
  description: string;       // 1-2 sentence summary
  longDescription?: string;  // Full detail page text
  website: string;           // Main URL
  docsUrl?: string;          // API docs URL
  tags: string[];            // Categories (e.g., ["API", "Open Source", "Free Tier"])
  stats?: { label: string; value: string }[];  // Key metrics
  freeTier?: string[];       // Free tier bullet points
  codeExample?: {            // Curl/snippet for quickstart
    label: string;
    code: string;
    note?: string;
  };
  features?: string[];       // Feature bullet points
  relatedSlugs?: string[];   // Related provider links
  status?: 'published' | 'draft';  // Content workflow
  pricing?: 'free' | 'freemium' | 'paid';
  rateLimit?: string;        // Human-readable rate limit
};
```

### 5.2 Category Model

```typescript
type Category = {
  id: string;            // URL query param value (e.g., "llm")
  label: string;         // Display name (e.g., "LLM")
  description: string;   // Short description
  icon: string;          // Material Symbols icon name
  color: string;         // Tailwind color classes for accent
  filter: (tag: string) => boolean;  // Match a provider tag
};
```

**8 Categories:** All, LLM, API, Open Source, Image Gen, Multimodal, Embeddings, Deployment, Safety & Research.

### 5.3 Icon Map

```typescript
// data/iconMap.ts — Single source of truth for provider icons and accent colors
export const iconMap: Record<string, string> = {
  'nvidia-nim': 'memory',
  // e.g., 'hugging-face': 'token',
};
export const accentBgs: Record<string, string> = {
  'nvidia-nim': 'bg-green-500/10 text-green-400',
};
```

### 5.4 Data Flow

```
                    ┌─────────────┐
                    │  providers  │  ← Static TypeScript array (data/providers.ts)
                    │  .ts        │
                    └─────┬───────┘
                          │ imported by
          ┌───────────────┼───────────────────┐
          │               │                   │
          ▼               ▼                   ▼
   pages/index.tsx   pages/providers/    pages/saved.tsx
   pages/categories    [slug].tsx        (uses bookmarks
   (client-side                           to look up
    filter/memo)                          providerBySlug)

          │               │                   │
          ▼               ▼                   ▼
   <ProviderCard>    <ProviderDetail>     <Saved Grid>
   (destructures    (uses iconMap,       (uses iconMap,
    Provider)        accentBgs)           accentBgs)
```

---

## 6. Routing

### 6.1 Page Routes (Next.js Pages Router)

| Route | Page | Purpose |
|-------|------|---------|
| `/` | `pages/index.tsx` | Home: search bar, category filter chips, provider grid |
| `/categories` | `pages/categories.tsx` | Category cards with provider counts → links to `/?category=` |
| `/saved` | `pages/saved.tsx` | Bookmarked providers from localStorage |
| `/providers/[slug]` | `pages/providers/[slug].tsx` | Provider detail: hero, stats, free tier, code snippet, features |
| `/admin` | `pages/admin.tsx` | Admin dashboard: password gate, provider CRUD, health checks |

### 6.2 API Routes

| Route | File | Method | Purpose |
|-------|------|--------|---------|
| `/api/providers` | `pages/api/providers.ts` | GET | Search, filter by category, paginate published providers |
| `/api/health` | `pages/api/health.ts` | GET | Check API reachability for one or all providers (8s timeout) |
| `/api/fetch-metadata` | `pages/api/fetch-metadata.ts` | GET | Scrape OG title/description/favicon from a URL (10s timeout) |
| `/api/sitemap` | `pages/api/sitemap.ts` | GET | Dynamic XML sitemap of all published providers + static pages |

### 6.3 Route Transition

Page transitions use an opacity fade (100% → 60% → 100%) via `PageTransition` component, which listens to `router.events.on('routeChangeStart')` and `routeChangeComplete`.

---

## 7. State Management

There is no global state management library. State is handled via:

### 7.1 Client State (React `useState` / `useMemo`)

| Page | State | Mechanism |
|------|-------|-----------|
| Home | `search`, `activeCategory` | `useState` + `useMemo` for filtering |
| Home | `debouncedSearch` | `useDebounce(search, 300)` |
| Detail | (none — SSR-compatible, reads from query slug) | Static provider data |
| Admin | `authed`, `providers`, `form`, `editing`, `health` | Multiple `useState` |

### 7.2 Persistent State (localStorage)

| Key | Store | Used By |
|-----|-------|---------|
| `zerocost-bookmarks` | `useBookmarks` hook | Home, Saved, Detail pages |
| `zerocost-theme` | `useTheme` hook | ThemeToggle (dark/light) |
| `zerocost-admin-providers` | Admin page | Admin CRUD (client-side only) |

### 7.3 Shared Context

| Context | Provider | Consumer |
|---------|----------|----------|
| Toast | `ToastProvider` (in `_app.tsx`) | `useToast()` anywhere |

---

## 8. Design System Integration

### 8.1 CSS Architecture

```
styles/globals.css
├── @font-face declarations (Geist, Geist Mono — self-hosted)
├── @import Material Symbols Outlined
├── @tailwind base / components / utilities
│
├── @layer base
│   ├── :root          → Dark theme CSS custom properties
│   ├── .light          → Light theme overrides
│   ├── html/body       → Background, font, selection color
│   ├── ::-webkit-scrollbar
│   └── .material-symbols-outlined → Font variation defaults
│
├── @layer components
│   ├── .glass-card     → backdrop-blur(12px) + border + hover glow
│   ├── .search-glow    → focus box-shadow glow
│   ├── .chip-active    → Category chip selected state
│   ├── .pill-badge     → Provider tag pills
│   ├── .filled-icon    → FILL=1 for Material Symbols
│   ├── .code-block     → Monospace snippet block
│   ├── .btn-primary    → Primary CTA button
│   └── .btn-secondary  → Secondary/outline button
│
└── @layer utilities
    └── .no-scrollbar   → Hide scrollbar utility
```

### 8.2 Tailwind Design Tokens

Custom tokens in `tailwind.config.js` extend the default theme with:

- **Colors** — All `var(--color-*)` CSS custom properties mapped to semantic names (`surface`, `primary`, `on-surface`, etc.)
- **Border Radius** — Custom scale: DEFAULT (2px) → lg → xl (12px) → 2xl (16px)
- **Spacing** — 4px base unit scale: xs → sm → md → lg → xl + semantic aliases (`gutter`, `container-max`, `margin-mobile`, `margin-desktop`)
- **Typography** — Full type scale: `display-lg` → `h1` → `h2` → `h3` → `body-lg` → `body` → `body-sm` → `label` → `label-sm` → `code`
- **Font Families** — Geist for all, Geist Mono for code
- **Box Shadows** — `card`, `card-hover`, `glow-blue`, `glow-blue-lg`

---

## 9. Build & Deployment

### 9.1 Scripts

```bash
npm run dev       # next dev — development server
npm run build     # next build — production build
npm run start     # next start — production server
npm run lint      # next lint — ESLint
```

### 9.2 Build Configuration (next.config.js)

```javascript
const nextConfig = {
  reactStrictMode: true,   // Strict mode for development
  swcMinify: true,         // SWC-based minification
};
```

### 9.3 TypeScript Configuration

- **Target:** ES2022
- **Module resolution:** bundler
- **Strict mode:** enabled
- **Path aliases:** `@/*` → root, `@components/*` → components/
- **JSX:** preserve (Next.js handles compilation)

---

## 10. Data Flow Diagrams

### 10.1 Home Page Search & Filter

```
User types/search
       │
       ▼
  search state (useState)
       │
       ▼
  useDebounce(search, 300)
       │
       ▼
  debouncedSearch
       │
       ▼
  useMemo filter:
  ┌─────────────────────────────────────┐
  │ allProviders.filter(p =>            │
  │   matchSearch(debouncedSearch) &&   │
  │   matchCategory(activeCategory)     │
  │ )                                   │
  └──────────────────┬──────────────────┘
                     │
                     ▼
               Provider grid or empty state
```

### 10.2 Bookmark Flow

```
User clicks bookmark icon on ProviderCard
       │
       ▼
  toggleBookmark(slug)
       │
       ▼
  useBookmarks hook:
  ┌──────────────────────────────┐
  │ 1. Update bookmarks array    │
  │ 2. Persist to localStorage   │
  │ 3. Toast notification        │
  └──────────────────────────────┘
       │
       ▼
  Saved page reads:
  bookmarks.map(slug => providerBySlug(slug))
```

### 10.3 Admin CRUD Flow (Client-Side)

```
Admin authenticates (password: "zerocost2026")
       │
       ▼
  Loads providers from localStorage (zerocost-admin-providers)
  Falls back to allProviders from data/providers.ts
       │
       ▼
  CRUD operations:
  ┌───────────────────────────────────┐
  │ Add:    form → push to array      │
  │ Edit:   find by slug → update     │
  │ Delete: filter out slug           │
  │ Export: JSON blob download         │
  └───────────┬───────────────────────┘
              │
              ▼
  Persist: localStorage.setItem('zerocost-admin-providers', JSON.stringify)
```

### 10.4 Health Check Flow

```
Admin clicks "Check Health"
       │
       ▼
  GET /api/health
       │
       ▼
  API route:
  ┌──────────────────────────────────┐
  │ For each published provider:     │
  │   1. Fetch their API endpoint    │
  │   2. 8s timeout                  │
  │   3. Status: up (2xx/401/403)    │
  │            down (error/other)    │
  │   4. Record latency + timestamp  │
  └──────────┬───────────────────────┘
             │
             ▼
  Returns: { providers: HealthResult[] }
             │
             ▼
  Admin dashboard shows green/red dots per provider
```

---

## 11. Key Architectural Decisions

### Decision 1: Static Data vs. Database

**Choice:** Static TypeScript arrays (`data/providers.ts`, `data/categories.ts`).  
**Rationale:** Phase 1 has < 10 providers. Static data means zero infrastructure, instant deploys, and full type safety. A database (Supabase / PlanetScale) can be introduced in Phase 3 when providers exceed ~50.

### Decision 2: Pages Router vs. App Router

**Choice:** Next.js Pages Router.  
**Rationale:** Project started before App Router was stable. Pages Router is simpler for a directory site, well-understood, and all data is available at build time. No server components needed for static content.

### Decision 3: Client-Side Admin CRUD

**Choice:** localStorage-based persistence with a hardcoded password.  
**Rationale:** The admin (you) is the only editor. localStorage is sufficient for managing sub-50 providers. Provides easy JSON export. Server-side auth + database can be added in Phase 3.

### Decision 4: CSS Custom Properties for Theming

**Choice:** `:root` + `.light` CSS custom properties mapped to Tailwind via `var()`.  
**Rationale:** Enables dark/light mode without Tailwind dark variants everywhere. Single source of truth in `globals.css`. Tokens are accessible from both Tailwind classes and raw CSS (glass-card, search-glow, etc.).

### Decision 5: Single Type Family (Geist)

**Choice:** Geist for display, body, and monospace.  
**Rationale:** Design system rule ("The Single-Family Rule") — hierarchy comes from weight/size, not font switching. Geist's variable format provides all needed weights from one file. Monospace is a stylistic axis of the same family.

### Decision 6: Client-Side Search Only

**Choice:** No server-side search. All filtering in `useMemo` on the client.  
**Rationale:** With < 50 providers, client-side filtering is instant and avoids unnecessary API calls. The `/api/providers` endpoint exists for future client-server parity.

---

## 12. Performance Considerations

| Area | Current Approach | Future Optimization |
|------|------------------|-------------------|
| Bundle | Next.js code splitting by page | Dynamic imports for heavy pages (admin) |
| Fonts | Self-hosted Geist .woff2 files | Subset fonts for smaller payload |
| Images | Material Symbols from Google Fonts CDN | Self-host icon font |
| Data | Full array imported on every page | `providerBySlug` lazy lookup; paginated API |
| SSR | Pages use client-side `useMemo` filtering | Convert to static generation with `getStaticProps` |
| Caching | None | Add `stale-while-revalidate` headers to API routes |

---

## 13. Future Architecture Considerations

### Phase 3 — Database Migration

```
Current:                      Future:
data/providers.ts  ──────►   Supabase / PlanetScale
                              ├── providers table
                              ├── categories table (relational)
                              └── RLS for admin auth
```

### Phase 3 — Server-Side Auth

```
Current:                 Future:
useState(password)  ──►  NextAuth / Clerk
                          ├── Admin role
                          ├── Session cookies
                          └── Protected API routes
```

### Phase 3 — User Submissions

```
Current:                 Future:
Admin-only CRUD     ──►  /api/submit (moderated)
                          ├── Rate-limited endpoint
                          ├── Admin approval queue
                          └── Notification on publish
```
