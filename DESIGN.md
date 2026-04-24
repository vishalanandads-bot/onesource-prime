# Design Brief

## Direction

**Clean Corporate Minimal** — Professional staffing consulting website with trust-focused visual language, crisp navy primary and warm orange accent, light-mode editorial clarity.

## Tone

Refined simplicity meets purposeful warmth — trustworthy corporate B2B aesthetic inspired by premium HR consulting firms. Navy commands authority while orange adds approachability without informality.

## Differentiation

Navy-to-orange gradient hero with seamless scroll-triggered animations creates immediate visual distinctiveness. Strategic use of orange accent on CTAs and stats drives conversion focus.

## Color Palette

| Token      | OKLCH           | Role                               |
| ---------- | --------------- | ---------------------------------- |
| background | 0.98 0.008 230  | Clean off-white, primary surface   |
| foreground | 0.20 0.02 250   | Dark navy text for readability     |
| card       | 1.0 0.004 230   | Pure white elevated surfaces       |
| primary    | 0.30 0.14 290   | Navy #0A2342 — authority, trust    |
| accent     | 0.58 0.22 60    | Orange/gold #F47920 — energy, CTA  |
| muted      | 0.94 0.008 230  | Subtle backgrounds, dividers       |
| border     | 0.90 0.008 230  | Light grey dividers                |

## Typography

- Display: Lora — elegant, editorial serif for headings and hero text
- Body: General Sans — clean, modern sans-serif for body, labels, UI
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight` | h2 `text-3xl md:text-5xl font-bold` | label `text-sm font-semibold uppercase tracking-widest` | body `text-base md:text-lg leading-relaxed`

## Elevation & Depth

Single shadow hierarchy: subtle `shadow-subtle` for cards at rest, `shadow-elevated` with orange-navy blend for hover lift. No gradients on surfaces; gradient reserved for hero and accent elements only.

## Structural Zones

| Zone           | Background | Border              | Notes                                           |
| -------------- | ---------- | ------------------- | ----------------------------------------------- |
| Header/Navbar  | bg-card    | border-b border     | Sticky, transparent→solid on scroll             |
| Hero           | hero-grad  | —                   | Full-viewport gradient navy→orange              |
| Section Odd    | bg-muted   | —                   | Alternating subtle grey for rhythm              |
| Section Even   | bg-card    | —                   | White surfaces for contrast                     |
| Footer         | bg-primary | border-t border     | Navy background with light text                 |

## Spacing & Rhythm

Generous vertical rhythm: 4rem section gaps desktop, 2.5rem mobile. Internal cards use 1.5rem padding. Micro-spacing (0.5rem) for form inputs, tight tracking (1px) on labels.

## Component Patterns

- Buttons: navy `bg-primary text-primary-foreground` solid, orange `bg-accent text-accent-foreground` for primary CTAs, hover lift with shadow
- Cards: `rounded-lg` subtle shadow, `bg-card`, navy text, full padding at rest, hover scale 105% + elevated shadow
- Badges: `bg-muted text-foreground` with orange border on accent badges

## Motion

- Entrance: fade-in-up (0.6s ease-out) on scroll for sections, 150ms stagger per element
- Hover: scale-105 + shadow-elevated on service cards, border glow on inputs
- Decorative: smooth scroll navigation, counter animation on stats (1.5s), subtle rotate on hover for industry icons

## Constraints

- No animations auto-play (scroll-triggered only)
- Navy and orange never fully saturated (use primary/accent vars, no #0A2342 literals)
- Minimum 0.7 lightness delta for foreground-background contrast
- Icons always navy except accent highlights (orange)

## Signature Detail

Sticky navbar transitions from transparent (with blur) to solid white on scroll — signals page content progression and anchors user context without interruption.


