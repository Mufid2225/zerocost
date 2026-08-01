---
name: ZeroCost AI Providers
description: Design system for a curated directory of free AI providers, APIs, and developer tools
---

# ZeroCost AI Providers — Design System

## Design Philosophy

**Pragmatic Directory.** Clean, spacious, trustworthy. Every element earns its place.

Inspired by Eleken.co's professional SaaS aesthetic — generous whitespace, bold
typography, clear visual hierarchy — adapted for a dark-theme developer directory.

---

## Design Principles

1. **Clarity over decoration** — users scan for providers, not pretty pictures
2. **Trust through transparency** — every entry is hand-tested, verified, curated
3. **Spacious rhythm** — generous padding, clear section separation, breathing room
4. **Consistent hierarchy** — one font family, one accent color, predictable patterns
5. **Mobile-first responsive** — works beautifully on any screen

---

## Color System

### Dark Theme (Default)

| Token               | Value      | Usage                          |
|---------------------|------------|--------------------------------|
| `surface`           | `#0b0f19`  | Page background                |
| `surface-dim`       | `#070a12`  | Deepest layer                  |
| `surface-card`      | `#111827`  | Card background                |
| `surface-elevated`  | `#1a2332`  | Hover states, elevated cards   |
| `surface-border`    | `#1e293b`  | Subtle borders                 |
| `text-primary`      | `#f1f5f9`  | Headings, primary text         |
| `text-secondary`    | `#94a3b8`  | Body text, descriptions        |
| `text-tertiary`     | `#64748b`  | Labels, meta text              |
| `accent`            | `#3b82f6`  | CTAs, links, active states     |
| `accent-hover`      | `#2563eb`  | Accent hover                   |
| `accent-subtle`     | `rgba(59,130,246,0.08)` | Tinted backgrounds    |
| `success`           | `#22c55e`  | Free badge, verified           |
| `warning`           | `#eab308`  | Freemium badge                 |
| `error`             | `#ef4444`  | Paid badge, errors             |

### Light Theme

| Token               | Value      | Usage                          |
|---------------------|------------|--------------------------------|
| `surface`           | `#ffffff`  | Page background                |
| `surface-card`      | `#f8fafc`  | Card background                |
| `surface-elevated`  | `#f1f5f9`  | Hover states                   |
| `surface-border`    | `#e2e8f0`  | Borders                        |
| `text-primary`      | `#0f172a`  | Headings                       |
| `text-secondary`    | `#475569`  | Body text                      |
| `text-tertiary`     | `#94a3b8`  | Labels                         |
| `accent`            | `#2563eb`  | CTAs, links                    |

---

## Typography

**Font:** Geist (system-ui fallback). Single weight family, no secondary fonts.

| Role        | Size | Weight | Line Height | Tracking   | Usage                    |
|-------------|------|--------|-------------|------------|--------------------------|
| `display`   | 48px | 800    | 56px        | -0.025em   | Hero headlines           |
| `h1`        | 36px | 700    | 44px        | -0.02em    | Page titles              |
| `h2`        | 28px | 700    | 36px        | -0.02em    | Section headings         |
| `h3`        | 20px | 600    | 28px        | -0.01em    | Card titles              |
| `body-lg`   | 18px | 400    | 28px        | 0          | Hero descriptions        |
| `body`      | 16px | 400    | 24px        | 0          | Standard text            |
| `body-sm`   | 14px | 400    | 20px        | 0          | Secondary text           |
| `label`     | 12px | 600    | 16px        | 0.05em     | Uppercase labels, badges |
| `code`      | 13px | 400    | 20px        | 0          | Code blocks              |

---

## Spacing Scale

| Token     | Value  | Usage                          |
|-----------|--------|--------------------------------|
| `2`       | 8px    | Tight gaps                     |
| `3`       | 12px   | Small gaps                     |
| `4`       | 16px   | Default gaps                   |
| `5`       | 20px   | Card padding                   |
| `6`       | 24px   | Section gaps                   |
| `8`       | 32px   | Large section gaps             |
| `12`      | 48px   | Major section spacing          |
| `16`      | 64px   | Hero spacing                   |
| `20`      | 80px   | Page-level breathing room      |

**Container:** max-width 1200px, auto margins.
**Page margins:** 20px mobile, 64px desktop.

---

## Component Patterns

### Header

- Fixed top, blurred background (`backdrop-blur-xl`)
- Logo left, nav center (desktop), theme toggle right
- Height: 64px
- Bottom border: 1px `surface-border`

### Provider Card

- Background: `surface-card`
- Border: 1px `surface-border`
- Border-radius: 12px
- Padding: 24px
- Hover: border-color transitions to `accent`, subtle lift (translateY -2px)
- Content: icon badge → title + pricing badge → description → tags → stats row → CTA link
- NO glassmorphism — clean solid backgrounds

### Buttons

**Primary:**
- Background: `accent`
- Text: `#ffffff`
- Padding: 12px 28px
- Border-radius: 10px
- Font: 14px 600
- Hover: `accent-hover`, scale(1.02)
- Active: scale(0.98)

**Secondary:**
- Background: `surface-card`
- Border: 1px `surface-border`
- Text: `text-primary`
- Same padding/radius
- Hover: `surface-elevated`

### Badges

- Free: green tint (`success` text, subtle bg)
- Freemium: amber tint
- Paid: red tint
- All: pill shape, 10px font, uppercase, bold

### Search Bar

- Full width, max-width 640px
- Background: `surface-card`
- Border: 1px `surface-border`
- Border-radius: 999px (pill)
- Padding: 16px 24px
- Focus: border-color `accent`, subtle glow
- Keyboard shortcut hint on right

### Section Layout

- Each major section has clear visual separation
- Section headings: bold, left-aligned or centered
- Generous vertical spacing between sections (48-64px)
- No ambient glows — clean, professional look

---

## Icons

**Family:** Material Symbols Outlined
- Rest: FILL 0, wght 400
- Active/selected: FILL 1
- Size: 20-24px default, 32-48px decorative

---

## Elevation & Depth

No glassmorphism. Use clean layers instead:

| Level  | Style                                       |
|--------|---------------------------------------------|
| Base   | `surface` background                        |
| Card   | `surface-card` bg + 1px border              |
| Hover  | `surface-elevated` bg + accent border       |
| Header | `surface` bg + backdrop-blur + bottom border|

---

## Animations

- Card hover: 200ms ease, translateY(-2px), border-color transition
- Button press: 100ms scale(0.98)
- Page transitions: 300ms fade
- Search focus: 200ms border + shadow transition
- All animations: prefers-reduced-motion respected

---

## Page Structure

### Home Page
1. **Hero** — Bold headline, subtitle, search bar, filter chips
2. **Stats Strip** — 3-column: provider count, categories, verified
3. **Provider Grid** — Responsive 1/2/3 column grid
4. **CTA Section** — "Know a provider?" with action buttons

### Categories Page
1. **Hero** — Title + stats
2. **Category Grid** — Cards with icon, name, provider count

### Saved Page
1. **Header** — Title + bookmark count
2. **Saved Grid** — Provider cards (or empty state)

### Detail Page
1. **Header** — Back link, provider icon + name + badges
2. **Content** — Description, stats, features, code example
3. **Related** — Similar provider cards

---

## Accessibility

- All colors meet WCAG AA contrast (4.5:1 text, 3:1 large text)
- Focus visible on all interactive elements
- Semantic HTML (nav, main, article, section)
- ARIA labels on icon-only buttons
- Keyboard navigable (Tab, Enter, Escape)
- prefers-reduced-motion disables animations
