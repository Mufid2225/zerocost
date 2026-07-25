# ZeroCost AI Providers

> Curated directory of free AI providers, APIs, and developer tools. A single source of truth for developers looking to integrate AI without upfront costs.

## Overview

**ZeroCost** is a web directory that catalogs AI providers offering free tiers, open-source models, and developer tools. Users can browse, search, filter by category, and get instant access to code snippets for quick integration.

**Key Principle:** This is a **curated directory** — only the admin (you) tests and adds providers after verifying they work. Users can only view and try the providers, not submit or modify content.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (Pages Router) |
| Language | TypeScript 5.4 |
| Styling | Tailwind CSS 3.4 + custom design tokens |
| Icons | Material Symbols Outlined (Google Fonts) |
| Font | Geist (Google Fonts) |
| Design Tool | Stitch (MCP) for UI prototyping |
| UI Skills | ui-styling, ui-ux-pro-max |

## Current Status

### ✅ Completed

- **Home Page** — Hero with blue glow, search bar (⌘K shortcut), category filter chips, provider grid, empty state
- **Provider Detail Page** — Hero card, stats strip, free tier details, code snippet with copy button, features list, related providers
- **Categories Page** — 8 category cards with icons, provider counts, and "Explore" links
- **Saved Page** — Empty state + saved providers grid with bookmark indicators
- **Shared Layout** — Consistent header, footer, bottom nav across all pages
- **Dark Theme** — Deep navy (#0b1326) background, blue primary accents, glassmorphism cards
- **9 Providers** — Hugging Face, Anthropic, Google Gemini, Mistral AI, Groq, Replicate, OpenAI, Cohere, DeepSeek
- **Design System** — Lumina Directory Dark (Stitch), Material 3 color tokens, Geist typography
- **Responsive** — Mobile-first with bottom nav, desktop with top nav

### 🔲 Not Yet

- API integration (currently static data)
- Dark/Light mode toggle
- Bookmark/Saved functionality (localStorage)
- Search with debouncing
- Category page filtering (links to home with query)
- Submit provider form (admin only)
- Analytics/tracking
- SEO optimization (meta tags, sitemap, OG images)
- Performance optimization (lazy loading, image optimization)
- Testing (unit, integration, e2e)
- CI/CD pipeline
- Deployment (Vercel/Netlify)
- Documentation site

## Project Structure

```
free-ai-providers/
├── components/
│   ├── Layout.tsx          # Shared header, footer, bottom nav
│   └── ProviderCard.tsx    # Provider card component
├── data/
│   └── providers.ts        # Provider data (9 providers)
├── pages/
│   ├── _app.tsx            # App wrapper with fonts
│   ├── index.tsx           # Home page (Explore)
│   ├── categories.tsx      # Categories page
│   ├── saved.tsx           # Saved providers page
│   └── providers/
│       └── [slug].tsx      # Provider detail page
├── public/                 # Static assets
├── stitch-ref/             # Stitch design references
│   ├── home.html
│   ├── categories.html
│   └── saved.html
├── styles/
│   └── globals.css         # Global styles + design tokens
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies
└── README.md               # This file
```

## Development Roadmap

### Phase 1: Foundation ✅
- [x] Project setup (Next.js + TypeScript + Tailwind)
- [x] Design system (Stitch + dark theme)
- [x] Shared layout component
- [x] Home page with search and filters
- [x] Provider detail page
- [x] Categories page
- [x] Saved page (static)
- [x] 9 providers with full data

### Phase 2: Interactivity ✅
- [x] Bookmark system (localStorage)
- [x] Category filtering (query params → home page)
- [x] Search debouncing (300ms)
- [x] Toast notifications (success/error/info)
- [x] Copy code button feedback
- [x] Smooth page transitions

### Phase 3: Content Management ✅
- [x] Admin dashboard (`/admin`, password: `zerocost2026`)
- [x] Add/edit/remove providers (localStorage + export JSON)
- [x] Auto-fetch provider metadata from URL (title, description, slug)
- [x] Draft/publish workflow (status toggle per provider)
- [x] Code snippet editor (textarea in form)

### Phase 4: Data & API ✅
- [x] JSON API endpoint (`/api/providers`)
- [x] Search API with filtering (`?search=`, `?category=`, `?page=`, `?limit=`)
- [x] Rate limit information (per-provider `rateLimit` field)
- [x] Pricing tier tracking (`pricing`: free/freemium/paid)
- [x] Provider status checking (API health via `/api/health`)

### Phase 5: Polish & Deploy
- [x] SEO (meta tags, sitemap.xml, robots.txt)
- [x] OG images (og:meta tags for social sharing)
- [x] Performance optimization (CSS variables, transitions)
- [x] Accessibility (skip-to-content link, aria labels)
- [x] Dark/Light mode toggle (with localStorage + CSS vars)
- [x] Analytics (Plausible script)
- [ ] Deployment (Vercel) — pending

## Design System

### Colors (Dark Theme)
| Token | Value | Usage |
|-------|-------|-------|
| `surface` | `#0b1326` | Background |
| `surface-container` | `#171f33` | Cards |
| `primary` | `#adc6ff` | Primary text/accents |
| `primary-container` | `#4d8eff` | Buttons, active states |
| `on-surface` | `#dae2fd` | Primary text |
| `on-surface-variant` | `#c2c6d6` | Secondary text |
| `outline-variant` | `#424754` | Borders |

### Typography
- **Font:** Geist (Google Fonts)
- **Scale:** display-lg → headline-md → body-lg → body → body-sm → label-sm

### Components
- **Glass Card:** `bg-[#171f33]` + `border-[#424754]` + hover glow
- **Pill Badge:** `bg-primary/10` + `border-primary/20`
- **Code Block:** `bg-[#020617]` + `text-emerald-400`

## Adding a New Provider

1. Open `data/providers.ts`
2. Add new provider object to `allProviders` array:
```typescript
{
  slug: 'new-provider',
  name: 'New Provider',
  initials: 'NP',
  description: 'Short description',
  website: 'https://example.com',
  tags: ['API', 'Free Tier'],
  // ... optional fields
}
```
3. Add icon mapping in `components/ProviderCard.tsx`:
```typescript
const iconMap: Record<string, string> = {
  // ...
  'new-provider': 'icon_name',
};
```
4. Run `npm run build` to verify

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Design References

Stitch-generated HTML files in `stitch-ref/` serve as the source of truth for the UI design. When updating components, refer to these files for accurate styling:

- `home.html` — Home page with hero, search, provider grid
- `categories.html` — Category grid layout
- `saved.html` — Saved providers page

## License

MIT License - see [LICENSE](LICENSE) for details.
