<!-- ZEROCOST.ai SVG Logo -->
<p align="center">
  <svg width="320" height="64" viewBox="0 0 320 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="64" rx="12" fill="#0b1326"/>
    <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#f1f5f9" letter-spacing="-0.02em">
      <tspan fill="#3b82f6">ZERO</tspan><tspan>COST</tspan><tspan fill="#3b82f6">.ai</tspan>
    </text>
  </svg>
</p>

<p align="center">
  <svg width="380" height="28" viewBox="0 0 380 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="400" fill="#64748b" letter-spacing="0.02em">Curated Directory of Free AI Providers, APIs & Developer Tools</text>
  </svg>
</p>

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-14.2.3-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"></a>
  <a href="https://github.com/anomalyco/opencode"><img src="https://img.shields.io/badge/Providers-15-22C55E?style=flat-square" alt="Providers"></a>
  <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square" alt="MIT License"></a>
</p>

---

## Overview

**ZeroCost** is a production-ready web directory cataloging AI providers with free tiers, open-source models, and developer tools. Built as a **curated directory** — only the admin tests and adds providers after verification. Users browse, search, filter, and access code snippets for instant integration.

| Metric | Value |
|--------|-------|
| **Providers** | 15 (all verified, hand-tested) |
| **Categories** | 8 |
| **Status** | Production build ✅ |
| **Architecture** | Next.js 14 Pages Router, static export ready |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 14 (Pages Router) |
| **Language** | TypeScript 5.4 |
| **Styling** | Tailwind CSS 3.4 + CSS custom properties |
| **Icons** | Material Symbols Outlined (Google Fonts) |
| **Typography** | Geist (Google Fonts) |
| **Package Manager** | npm |

---

## Project Structure

```
free-ai-providers/
├── components/
│   ├── Layout.tsx              # Shared header, footer, bottom nav
│   ├── ProviderCard.tsx        # Provider card (grid & list)
│   ├── ToastProvider.tsx       # Toast notification system
│   └── ThemeToggle.tsx         # Dark/light mode toggle
├── data/
│   ├── providers.ts            # Provider data (15 providers)
│   ├── categories.ts           # Category definitions (8)
│   └── iconMap.ts              # Icon + accent color mappings
├── hooks/
│   ├── useBookmarks.ts         # localStorage bookmark system
│   ├── useTheme.ts             # Theme persistence
│   └── useDebounce.ts          # Search debouncing
├── pages/
│   ├── _app.tsx                # App wrapper + global providers
│   ├── index.tsx               # Home (Explore) — search, filters, grid
│   ├── categories.tsx          # Category grid
│   ├── saved.tsx               # Bookmarked providers
│   ├── admin.tsx               # Admin dashboard (password-gated)
│   └── providers/
│       └── [slug].tsx          # Provider detail page
├── public/                     # Static assets
├── styles/
│   └── globals.css             # Design tokens + global styles
├── tailwind.config.js          # Tailwind + custom tokens
├── tsconfig.json               # TypeScript config
└── package.json
```

---

## Features

### Core Functionality
- **Search & Filter** — Real-time search (⌘K shortcut), 8 category chips
- **Provider Cards** — Pricing badges, stats, tags, bookmark toggle
- **Detail Pages** — Long description, key stats, free tier, code snippets, features, rate limits, related providers
- **Bookmarks** — localStorage persistence, dedicated Saved page
- **Dark/Light Mode** — System preference + manual toggle, persisted

### Admin Dashboard (`/admin`, password: `zerocost2026`)
- Add / edit / remove providers with live preview
- Auto-fetch metadata from provider URL (title, description, favicon)
- Draft / publish workflow
- Code snippet editor
- JSON export for backup

### API Endpoints
- `GET /api/providers` — List with filtering (`?search=`, `?category=`, `?page=`, `?limit=`)
- `GET /api/health` — Health check
- `POST /api/fetch-metadata` — Auto-fetch provider info from URL
- `GET /api/sitemap` — Auto-generated sitemap.xml

---

## Providers (15)

| Provider | Type | Pricing | Free Tier |
|----------|------|---------|-----------|
| **NVIDIA NIM** | API | Free | Serverless endpoints, 50+ models |
| **OpenRouter** | Gateway | Freemium | 20+ free models |
| **Morph** | API | Freemium | Coding-optimized models |
| **BluesMinds** | Gateway | Freemium | Free credits |
| **Agent Router** | Gateway | Free | 30+ providers |
| **xKiro** | Gateway | Freemium | 120+ models |
| **Aerolink** | API | Freemium | Managed keys |
| **Ollama** | Local | Free | 100+ models, MIT |
| **Cloudflare Workers AI** | Serverless | Freemium | 200+ edge locations |
| **Cerebras** | API | Freemium | 1M tokens/day |
| **Mistral AI** | API | Freemium | Open-weight models |
| **FreeModel** | Gateway | Free | Auto-routing |
| **Freebuff** | CLI Agent | Free | Terminal-based |
| **KIRO** | IDE/CLI/Web | Freemium | 50 credits/mo |
| **OpenCode** | Agent | Freemium | Open source (MIT) |

---

## Design System

### Colors (Dark Theme)
| Token | Value | Usage |
|-------|-------|-------|
| `--color-surface` | `#0b1326` | Background |
| `--color-surface-card` | `#171f33` | Cards |
| `--color-primary` | `#3b82f6` | Primary accent |
| `--color-on-surface` | `#dae2fd` | Primary text |
| `--color-on-surface-variant` | `#c2c6d6` | Secondary text |
| `--color-outline-variant` | `#424754` | Borders |

### Typography
- **Display:** Georgia serif, 56px, weight 700
- **Headings:** Georgia serif, 30-42px, weight 600
- **Body:** Inter sans-serif, 18px, weight 400

### Components
- **Cards:** Solid surface, 1px border, hover lift + accent border
- **Buttons:** Primary (dark bg, white text), Secondary (bordered)
- **Badges:** Pricing-coded (green/yellow/red)
- **Search:** Pill-shaped, focus ring with accent glow

---

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev        # http://localhost:3000

# Production build
npm run build
npm run start

# Lint
npm run lint
```

---

## Adding a Provider

1. **Edit** `data/providers.ts` — Add provider object to `allProviders`
2. **Edit** `data/iconMap.ts` — Add icon + accent color mapping
3. **Verify** — Run `npm run lint && npm run build`

```typescript
// Example provider object
{
  slug: 'provider-name',
  name: 'Provider Name',
  initials: 'PN',
  description: 'One-line description for cards.',
  longDescription: 'Full paragraph for detail page.',
  website: 'https://provider.com',
  docsUrl: 'https://provider.com/docs',
  tags: ['API', 'Free Tier'],
  stats: [{ label: 'Models', value: '50+' }],
  freeTier: ['Free tier detail'],
  codeExample: { label: 'Quick Start', code: 'curl ...', note: 'Note' },
  features: ['Feature 1', 'Feature 2'],
  relatedSlugs: ['existing-slug'],
  pricing: 'free', // or 'freemium' / 'paid'
  rateLimit: 'Description',
}
```

---

## Roadmap

- [ ] **Analytics** — Plausible / Umami integration
- [ ] **SEO** — Meta tags, OG images, structured data
- [ ] **RSS Feed** — New provider announcements
- [ ] **API Keys** — Rate-limited public API access
- [ ] **Mobile PWA** — Service worker + install prompt
- [ ] **Multi-language** — i18n support

---

## Design Inspiration

UI/UX inspired by **Eleken** — pragmatic SaaS design agency principles:
- Clean typography hierarchy (serif headlines, sans-serif body)
- Generous whitespace, clear visual hierarchy
- Single accent color, no decorative noise
- Professional, developer-focused aesthetic

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

<p align="center">
  <svg width="280" height="36" viewBox="0 0 280 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="600" fill="#3b82f6" letter-spacing="-0.01em">ZeroCost.ai</text>
  </svg>
</p>

<p align="center" style="color: #64748b; font-size: 13px;">
  Built with Next.js • TypeScript • Tailwind CSS
</p>