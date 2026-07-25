# ZeroCost AI Providers — Development Scope

## Visi

Website direktori sederhana yang menampilkan daftar AI provider yang **sudah diuji manual** dan **terbukti bisa dipakai** (gratis atau ada free tier). User hanya bisa melihat — tidak bisa input, edit, atau ubah apapun.

## Workflow

```
Kamu (manual test) → Bilang ke AI "provider X bisa" → AI tambah card + isi data → Deploy
```

1. **Kamu test** provider secara manual (buka website, daftar, coba API)
2. **Kamu kasih tau** saya: nama provider + link dokumentasi (opsional)
3. **Saya yang cari** info: deskripsi, free tier apa, rate limit, code snippet
4. **Saya yang buat** card-nya di codebase
5. **Kamu review** → approve → push ke Vercel

User tidak bisa apa-apa selain browse, search, bookmark.

---

## Scope PHASE 1 — Core Directory (Saat Ini)

### Yang Sudah Ada & Dipertahankan

| Hal | Status | Keterangan |
|-----|--------|------------|
| Home page + search + filter | ✅ | Sudah jalan |
| Provider detail page | ✅ | Sudah jalan |
| Categories page | ✅ | Perlu sinkronisasi category |
| Saved/bookmark | ✅ | localStorage, cukup untuk MVP |
| Dark/light theme | ✅ | Sudah jalan |
| Toast notification | ✅ | Sudah jalan |
| SEO (meta, sitemap) | ✅ | Sudah jalan |
| Responsive (mobile+desktop) | ✅ | Sudah jalan |

### Yang Perlu Diperbaiki (Bug Fix)

| # | Issue | Severity | Keterangan |
|---|-------|----------|------------|
| 1 | iconMap/accentBgs duplikasi 4 file | Medium | Extract ke `data/iconMap.ts` |
| 2 | Category sync (categories page vs home) | Medium | Satukan source of truth |
| 3 | useDebounce inline di index.tsx | Low | Pindah ke `hooks/useDebounce.ts` |
| 4 | Geist font import salah | Low | Fix ke npm package atau self-host |
| 5 | `@shadcn/ui` unused dependency | Low | Hapus dari package.json |

### Yang BELUM Dikerjakan (New Features)

| # | Feature | Priority | Keterangan |
|---|---------|----------|------------|
| 1 | Tambah provider baru (by me) | HIGH | Core workflow. Cukup tambah object di `data/providers.ts` |
| 2 | Category yang lebih akurat | Medium | Sesuaikan categories dengan provider yang ada |
| 3 | "Last updated" timestamp | Low | Info ke user kapan data terakhir diupdate |

---

## Scope PHASE 2 — Content Quality (Nanti)

Feature yang bikin website lebih berguna tanpa ubah workflow inti:

| # | Feature | Keterangan |
|---|---------|------------|
| 1 | "Why this provider?" section | Singkat: kenapa provider ini masuk daftar |
| 2 | Comparison table | Side-by-side 2-3 provider |
| 3 | "Quick Start" guide | Step-by-step buat developer pemula |
| 4 | Provider status badge | Free / Freemium / Limited trial |
| 5 | "How to get API key" mini tutorial | Screenshot atau step-by-step |

---

## Scope PHASE 3 — Skalabilitas (Jauh)

Kalau provider makin banyak dan perlu lebih dari sekadar static data:

| # | Feature | Keterangan |
|---|---------|------------|
| 1 | Admin dashboard yang proper | Auth server-side, CRUD yang persist |
| 2 | Database / CMS | Supabase, PlanetScale, atau MDX files |
| 3 | User submission (moderated) | User suggest provider, kamu approve |
| 4 | RSS feed | Update notify ke subscriber |
| 5 | Newsletter signup | Email blast kalau ada provider baru |

---

## Data Model (Saat Ini)

```typescript
// Cukup untuk Phase 1 — simpel dan cukup
type Provider = {
  slug: string;          // URL-friendly ID
  name: string;          // "Hugging Face"
  initials: string;      // "HF" (untuk icon placeholder)
  description: string;   // 1-2 kalimat
  longDescription?: string; // Deskripsi lengkap (untuk detail page)
  website: string;       // URL utama
  docsUrl?: string;      // URL dokumentasi/API
  tags: string[];        // ["Open Source", "API", "Free Tier"]
  stats?: { label: string; value: string }[];  // "Models: 300K+"
  freeTier?: string[];   // ["1000 req/day", "No credit card"]
  codeExample?: {
    label: string;       // "Quick Start"
    code: string;        // curl command
    note?: string;       // "Get API key at ..."
  };
  features?: string[];   // ["Free inference API", "100K+ models"]
  relatedSlugs?: string[]; // Provider terkait
  pricing?: 'free' | 'freemium' | 'paid';
  rateLimit?: string;    // "1000 req/day"
};
```

---

## Cara Kerja: Kamu Tambah Provider

### Cara 1: Kasih tau saya langsung

```
Kamu: "Groq bisa, gratis, API-nya di console.groq.com"

Saya:
- Cari info lengkap (deskripsi, free tier, rate limit, features)
- Buat code snippet (curl example)
- Tambah ke data/providers.ts
- Update iconMap dan accentBgs
- Kamu review → push
```

### Cara 2: Kasih link dokumentasi

```
Kamu: "DeepSeek bisa, ini docs-nya: https://platform.deepseek.com"

Saya:
- Baca documentation page
- Ekstrak semua info yang dibutuhkan
- Buat card lengkap
- Kamu review → push
```

### Cara 3: Cuma kasih nama

```
Kamu: "Cohere juga bisa"

Saya:
- Cari semua info dari website resmi + documentation
- Buat card lengkap
- Kamu review → pastikan info-nya benar → push
```

---

## File Structure (Phase 1 Target)

```
zerocost/
├── components/
│   ├── Layout.tsx           # Shared layout
│   ├── ProviderCard.tsx     # Card component
│   ├── ThemeToggle.tsx      # Dark/light toggle
│   ├── Toast.tsx            # Toast notification
│   ├── ToastProvider.tsx    # Toast context
│   └── PageTransition.tsx   # Route transition
├── data/
│   ├── providers.ts         # ← DATA UTAMA: tambah provider di sini
│   ├── categories.ts        # ← Kategori (sinkron dengan providers)
│   └── iconMap.ts           # ← NEW: icon + warna per provider (single source)
├── hooks/
│   ├── index.ts
│   ├── useBookmarks.ts
│   ├── useDebounce.ts       # ← NEW: pindah dari index.tsx
│   └── useTheme.ts
├── pages/
│   ├── _app.tsx
│   ├── index.tsx            # Home: search + filter + grid
│   ├── categories.tsx       # Category browser
│   ├── saved.tsx            # Bookmarked providers
│   └── providers/
│       └── [slug].tsx       # Provider detail
├── styles/
│   └── globals.css          # Design tokens + components
├── tailwind.config.js
├── tsconfig.json
├── package.json
├── DESIGN.md                # Design system reference
└── README.md
```

---

## Commit Convention

```
feat(provider): add [Provider Name]
fix: [description]
refactor: [description]
```

Contoh:
```
feat(provider): add DeepSeek
feat(provider): add Cohere
fix: sync categories between pages
refactor: extract iconMap to shared constants
```
