---
name: ZeroCost AI Providers
description: A curated directory of free AI providers, APIs, and developer tools
colors:
  surface: "#0f172a"
  surface-dim: "#0a0f1e"
  surface-bright: "#1e293b"
  surface-container: "#1a2538"
  surface-container-low: "#131b2e"
  surface-container-lowest: "#060e20"
  surface-container-high: "#212d42"
  surface-container-highest: "#28354a"
  surface-variant: "#1e293b"
  on-surface: "#e2e8f0"
  on-surface-variant: "#94a3b8"
  primary: "#60a5fa"
  primary-container: "#2563eb"
  on-primary: "#0f172a"
  on-primary-container: "#dbeafe"
  outline: "#475569"
  outline-variant: "#334155"
  background: "#0f172a"
  on-background: "#e2e8f0"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: "56px"
    letterSpacing: "-0.02em"
  h1:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "40px"
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: "36px"
    letterSpacing: "-0.01em"
  h3:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "32px"
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  label-sm:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.05em"
  code:
    fontFamily: "Geist, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
rounded:
  DEFAULT: "0.125rem"
  lg: "0.375rem"
  xl: "0.75rem"
  2xl: "1rem"
  full: "9999px"
spacing:
  unit-xs: "4px"
  unit-sm: "8px"
  unit-md: "16px"
  unit-lg: "24px"
  unit-xl: "48px"
  gutter: "24px"
  container-max: "1200px"
  margin-mobile: "20px"
  margin-desktop: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    padding: "24px 48px"
    fontWeight: 700
  button-secondary:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: "12px 24px"
    border: "1px solid {colors.outline-variant}"
  card-glass:
    backgroundColor: "rgba(30, 41, 59, 0.7)"
    rounded: "{rounded.xl}"
    padding: "{spacing.unit-lg}"
    backdropFilter: "blur(12px)"
    border: "1px solid {colors.outline-variant}"
  chip-default:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface-variant}"
    rounded: "{rounded.full}"
    border: "1px solid rgba(51, 65, 85, 0.3)"
  chip-active:
    backgroundColor: "rgba(59, 130, 246, 0.15)"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    border: "1px solid {colors.primary}"
  pill-badge:
    backgroundColor: "color-mix(in srgb, {colors.primary} 10%, transparent)"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    border: "1px solid color-mix(in srgb, {colors.primary} 20%, transparent)"
---

# Design System: ZeroCost AI Providers

## Overview

**Creative North Star: "The Developer's Observatory"**

A precision instrument for exploring the AI provider landscape — clean, dark, and observatory-quiet. The interface recedes so the data speaks. Every surface is a deliberate layer in the dark, like star charts on a black field, with blue phosphor accents that signal interactivity without competing for attention. Cards float as glass specimens in the dark, each one a curated artifact you can pick up, inspect, and bookmark.

This is not a marketplace or a directory listing. It is a focused research tool for developers who value speed, clarity, and zero friction. The design is dark-first (light mode is a secondary concern), uses glassmorphism to create depth without heavy shadows, and treats whitespace as a premium asset. The single blue primary color is used sparingly — on interactive elements, active states, and the logo — preserving its signal value.

**Key Characteristics:**
- Dark-first, light-secondary: dark mode is the default and the hero experience
- Glass cards with blur: depth through frosted transparency, not drop shadows
- Single blue accent: primary used on ≤10% of any screen
- Mono-type system: Geist throughout, relying on weight and size for hierarchy
- Developer-focused: code blocks in emerald, keyboard shortcuts exposed, API-first copy

## Colors

The palette is a cold-neutral dark expanded from the Material 3 surface schema. The primary blue sits in a narrow chroma range — bright enough to glow against the dark, never pastel or cyan.

### Primary
- **Phosphor Blue** (#60a5fa): The sole accent. Used for the logo, active chips, bookmark-filled state, link underlines, hover borders on glass cards, and the hero glow. Applied selectively — its rarity is what makes it feel deliberate.

### Primary Container
- **Signal Blue** (#2563eb): Button backgrounds, active bottom-nav items, main call-to-action fill. Darker than the accent so buttons feel solid, not glowing.

### Neutral
- **Midnight Surface** (#0f172a): Page background. The blackest blue in the system.
- **Deep Space** (#0a0f1e): Scrollbar track, subtle separators.
- **Surface Container** (#1a2538): Glass card base, inputs before focus.
- **Star Text** (#e2e8f0): Primary body text. High contrast against dark surfaces.
- **Dim Star Text** (#94a3b8): Secondary text, placeholder, metadata. Deliberately lower contrast to create hierarchy.
- **Faint Outline** (#334155): Subtle borders on cards, dividers. Almost invisible — designed to define shape without adding visual noise.
- **Surface Container Lowest** (#060e20): Footer background. The deepest surface, anchoring the bottom of every page.

### Light Mode (`.light` class)
Surface inverts to off-white (#f7f9fb), primary shifts to a deep royal blue (#004ac6) for contrast against light backgrounds. Text becomes dark slate (#191c1e). All surface-container layers lighten by ~80 luminance steps while preserving the relative hierarchy.

### Named Rules
**The Rarity Rule.** Primary blue appears on less than 10% of any screen at rest. Interactive elements earn the accent only in active, hover, or selected state. At rest, they sit in surface-container and outline-variant. The glow is earned, not default.

## Typography

**Display Font:** Geist (variable weight 100–900, with system-ui fallback)
**Body Font:** Geist
**Code Font:** Geist (monospace, same family)

**Character:** A single sans-serif family carries the entire hierarchy through weight and size alone — no secondary face, no serif for display. This gives the system a precise, technical consistency. Geist's moderate letter-spacing in display sizes and tight metrics at body text make it feel engineered rather than expressive.

### Hierarchy
- **Display** (700, 48px/56px, -0.02em): Hero headers only. One per page.
- **H1** (700, 36px/40px, -0.02em): Page titles, section heroes. On mobile, collapses to 30px/36px.
- **H2** (600, 30px/36px, -0.01em): Section headings inside pages.
- **H3** (600, 24px/32px, -0.01em): Card titles, subheadings.
- **Body Large** (400, 18px/28px): Hero subtitles, lead paragraphs.
- **Body** (400, 16px/24px): Primary reading text. Max line length should not exceed 75 characters.
- **Body Small** (400, 14px/20px): Secondary text, metadata, provider descriptions.
- **Label** (500, 14px/20px): Button text, navigation, form labels.
- **Label Small** (600, 12px/16px, 0.05em uppercase): Tag pills, badges, small metadata. Always uppercase for distinction.
- **Code** (400, 13px/18px): Code snippets in emerald monospace. Only for actual code, not for technical posturing.

### Named Rules
**The Single-Family Rule.** Geist is the only typeface. Hierarchy comes from weight, size, and tracking — never from switching to a second family. The one exception is code blocks, which use Geist's monospace axis.

## Layout

The layout centers on a 1200px max-width container with asymmetric horizontal margins: 20px on mobile, 64px on desktop. The page structure is a fixed header (80px, blurred backdrop) + main content area with top padding of 128px (32px header clearance + spacing) + optional floating bottom nav on mobile.

The provider grid is a 3-column responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) with 24px gutter. Cards within the grid are equal-height via flex-column stretching.

Section vertical rhythm follows a 4px base unit scaled as: 4px / 8px / 16px / 24px / 48px. Heading-to-content spacing is consistently larger than content-to-next-heading (48px after hero, 32px after section titles, 24px between card groups).

- **Container max:** 1200px
- **Mobile margin:** 20px
- **Desktop margin:** 64px
- **Grid gutter:** 24px
- **Column count:** 1 (mobile) → 2 (md) → 3 (lg)
- **Fixed header height:** 80px
- **Main content top offset:** 128px (pt-32)
- **Footer top padding:** 48px (mt-12)

## Elevation & Depth

The system uses a **glass-and-glow** model — depth is created through backdrop blur and colored halos, not drop shadows. Surfaces are transparent, not lifted. Shadows exist only as accent-tinted glows on interactive states (hover, focus) and as subdued ambient shadows on cards.

At rest, the design is flat. The glass card background (`rgba(30, 41, 59, 0.7)` with `blur(12px)`) is the primary depth mechanism — it lets the page background show through, creating layered space without stacking shadows.

### Shadow Vocabulary
- **Card Rest** (`0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)`): Minimal ambient shadow for card definition. Does the job, does not call attention.
- **Card Hover** (`0 4px 12px rgba(0,0,0,0.4), 0 0 20px rgba(59,130,246,0.1)`): Elevated state with a blue hint. Appears only on hover — the card lifts 4px into the glow.
- **Search Glow** (`0 0 20px rgba(59,130,246,0.15)`): The search bar's focus halo. The only element that glows at rest.
- **Hero Ambient Glow** (`blur(120px)` on a 600px primary circle behind the hero): Atmospheric depth behind the headline. Not a shadow — a radial light field.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. Elevation is a response to state — hover, focus, active — and is always accompanied by motion (0.3s cubic-bezier transition). No surface is lifted without a reason.

## Shapes

Corners follow a deliberate scale: tight at small sizes, generous at large ones.

- **2px** (rounded, DEFAULT): Tiny utility corners, code block interiors.
- **6px** (rounded-lg): Icon containers, small interactive elements.
- **12px** (rounded-xl): Cards, buttons, search bar, toasts, inputs. This is the dominant corner radius — almost every significant component uses it.
- **16px** (rounded-2xl): Reserved for mobile bottom nav top corners.
- **Full** (rounded-full): Chips, pill badges, circular icon frames. Only pill-shaped elements use full rounding.

Borders are thin (1px) and use outline-variant at rest, shifting to primary on hover for glass cards. Glass cards, search bars, and toasts use backdrop blur as a shape-defining technique — the blur radius (12px) is itself a shape parameter that should stay consistent across all glass surfaces.

## Components

### Buttons
- **Shape:** Rounded-xl (12px). Inline-flex with centered content.
- **Primary:** Primary-container background (#2563eb), on-primary text, 700 weight, 24px horizontal / 12px vertical padding. Hover brightens to 110% brightness. Active scales to 95%. Transition on all properties, 0.15s.
- **Secondary:** Surface-container background, outline-variant border (1px), on-surface text, 500 weight, 24px horizontal / 12px vertical padding. Hover uses surface-container-high background. Active scales to 95%. No shadow, no glow — deliberately subdued.
- **Ghost:** No dedicated class exists. Use transparent secondary buttons or text links as needed.

### Cards / Glass Containers
- **Corner Style:** Rounded-xl (12px).
- **Background:** RGBA(30, 41, 59, 0.7) with backdrop-filter blur(12px). In light mode, RGBA(255, 255, 255, 0.7).
- **Border:** 1px solid outline-variant (#334155). On hover, shifts to primary (#60a5fa).
- **Hover:** Translates up 4px with a blue glow shadow. Transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1).
- **Internal Padding:** 24px (p-6).
- **Layout:** Flex column with full height. Bookmark icon + provider icon at top, title, description, tags at bottom, then a secondary button.

### Chips / Tags
- **Shape:** Rounded-full (pill style). Consistent padding: 12px horizontal / 8px vertical.
- **Default:** Surface-container background, outline-variant border, on-surface-variant text. Hover shifts border and text to primary.
- **Active (chip-active):** 15% opacity primary background, primary text, primary border. Applied to the selected category chip.
- **Provider Tags:** Primary/10 background, primary text, 12px/6px padding. Overflow tag uses surface-container-high with on-surface-variant text.

### Inputs / Search Bar
- **Shape:** Rounded-full (pill). Height ~56px (py-4).
- **Rest:** Surface-container-low background, outline-variant/30 border, placeholder in outline-variant.
- **Focus (search-glow):** Border shifts to primary. Box-shadow: 0 0 20px rgba(59,130,246,0.15). Transition: all 0.3s.
- **Icon:** Search icon in outline color, placed to the left inside the bar.
- **Keyboard Shortcut:** Pill badge with "⌘ K" displayed on desktop.

### Navigation
- **Header (desktop):** Fixed top, 80px height, surface/80 background with backdrop-blur-xl, bottom border outline-variant/30. Logo left, centered nav links, ThemeToggle right. Active nav link uses primary + bold. Inactive links use on-surface-variant, hover to primary.
- **Bottom Nav (mobile):** Fixed bottom, surface-container/90 with backdrop-blur-lg, top border outline-variant/20, rounded-t-xl. 4 items: Explore, Categories, Saved, Profile. Active item gets primary-container background pill shape. Icons use Material Symbols Outlined.
- **Footer:** Surface-container-lowest background, thin top border. 4 links (Terms, Privacy, Contact, GitHub) in body-sm, on-surface-variant hover-to-primary. Logo repeated with reduced opacity.

### Toast Notifications
- **Shape:** Rounded-xl (12px), backdrop-blur-lg, shadow-lg.
- **Position:** Fixed bottom-20 (above bottom nav), center-aligned, stacked with 8px gap.
- **Color by type:** Success (green-500/10 bg + green-400 text), Error (red-500/10 bg + red-400 text), Info (primary/10 bg + primary text). All with matching border at 30% opacity.
- **Duration:** 3 seconds auto-dismiss. Slide-in animation via `animate-in slide-in-from-bottom-4`.
- **Icon:** Leading icon per type (check_circle, error, info).

### Code Blocks
- **Shape:** Rounded-xl (12px) with inset shadow.
- **Background:** #020617 (near-black blue), emerald text (#4ade80), 1px border at 60% opacity of outline-variant.
- **Padding:** 16px. Monospace Geist at 13px/1.5.
- **Max-width:** Overflow-x: auto with horizontal scroll.
- **Usage:** Only for actual code snippets on provider detail pages.

### Page Transition
- **Mechanism:** Opacity fade between page changes. The wrapper component dims to opacity-0 during route transitions and fades back in on the new page. Implemented via `onRouteChangeComplete` / `onRouteChangeStart`.
- **Duration:** ~200ms.

## Do's and Don'ts

### Do:
- **Do** use the glass card pattern for all content containers — never use solid-filled cards.
- **Do** apply primary sparingly. An active chip, a hover state, or a bookmark icon is enough blue for one card.
- **Do** keep the search bar as the hero's centerpiece. It is the primary interaction on the home page.
- **Do** use Material Symbols Outlined (FILL=0 at rest, FILL=1 for active) for all icons. Never replace with emoji.
- **Do** maintain a 65-75 character max line length for body text in cards and detail views.
- **Do** use the 4px spacing scale (unit-xs through unit-xl) consistently for all margins and padding.

### Don't:
- **Don't** use drop shadows as the primary depth mechanism. Use glass blur + ambient glow instead.
- **Don't** add secondary or tertiary accent colors. The system supports only one accent (primary blue).
- **Don't** use gradient text, ornate borders, or decorative illustrations. The design is technical and minimal.
- **Don't** add glass/blur effects as decoration without a purpose — every blurred surface should have content behind it worth seeing.
- **Don't** use rounded corners larger than 12px (rounded-xl) on primary surfaces. Reserve 16px for the bottom nav only.
- **Don't** split the type system — Geist everywhere, at every size. No secondary font, no serif, no handwritten.
- **Don't** hardcode colors. Every surface, text, and border must reference CSS custom properties from `globals.css`.