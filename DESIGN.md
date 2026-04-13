# Design Brief

## Direction

**SpiceBox Kitchen** — Warm, food-first showcase for a cloud kitchen brand targeting young professionals and students with fast, affordable delivery.

## Tone

Playful maximalism with intentional warmth — bold orange primary and red accents create appetite appeal; rounded typography and generous spacing feel approachable and energetic, not corporate.

## Differentiation

Food imagery is the dominant visual hierarchy; bestseller badges use accent red and yellow to highlight premium items; sticky orange nav keeps brand visible on scroll; section alternation with warm cream creates rhythm.

## Color Palette

| Token      | OKLCH         | Role                                    |
| ---------- | ------------- | --------------------------------------- |
| background | 0.97 0.01 70  | Warm cream, very light                  |
| foreground | 0.18 0.03 30  | Deep warm brown, high contrast text     |
| card       | 1.0 0.005 70  | Pure white for menu item containers     |
| primary    | 0.56 0.22 35  | Warm orange (#FF6B35), buttons & nav    |
| accent     | 0.54 0.2 25   | Red (#E63946), badges & highlights      |
| secondary  | 0.92 0.02 70  | Pale warm cream, section alternation    |
| muted      | 0.92 0.02 70  | Light grey, subtle UI elements          |

## Typography

- Display: **Fraunces** — Bold, editorial serif for hero headlines and section titles; creates appetite appeal through confident scale
- Body: **Plus Jakarta Sans** — Warm, rounded sans-serif for descriptions, menu items, body text; friendly tone for young audience
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold uppercase tracking-widest`, body `text-base md:text-lg`

## Elevation & Depth

Cards use soft shadows (`shadow-card`, `shadow-elevated`) to create depth without heaviness; food images are unshaded for maximum prominence; sections alternate subtle background colors for rhythm.

## Structural Zones

| Zone    | Background                 | Border           | Notes                                        |
| ------- | -------------------------- | ---------------- | -------------------------------------------- |
| Header  | White (`--card`)           | Orange underline | Sticky, logo + nav + primary CTA             |
| Hero    | Gradient cream to pale     | None             | Full-width, centered hero text + dual CTAs   |
| Content | Alternating cream/white    | None             | Menu grid, about, testimonials, delivery     |
| Footer  | Dark orange (`0.38 0.2 35`)| White top border | Deep warm tone, white text, social links     |

## Spacing & Rhythm

Section gaps use 4rem/6rem (`gap-16` `gap-24`); content grouped in cards with 1.5rem padding; menu grid is 2 cols mobile, 3 cols tablet, 4 cols desktop; micro-spacing (16px gaps between menu items) creates breathing room.

## Component Patterns

- **Buttons**: Orange primary (`bg-primary`) with white text, 12px border radius, scale hover effect; secondary buttons use outline style
- **Cards**: White background, 12–16px border radius, soft shadow on hover, scale effect for interactivity (food items); bestseller badge absolutely positioned top-right
- **Badges**: Pill-shaped (`rounded-full`), accent red background, white text, `px-3 py-1 text-xs font-semibold`

## Motion

- **Entrance**: Staggered fade-in + slide-up for menu items (0.4–0.5s ease-out), creates perception of activity
- **Hover**: Food cards scale 1.05x with shadow elevation on hover, duration 0.3s smooth cubic-bezier
- **Decorative**: Subtle pulse on bestseller badges, no excessive bounce or motion

## Constraints

- No dark mode (light mode only for food-focused warm aesthetic)
- Max-width 1400px on desktop for readable content
- Mobile-first responsive: 320px, 768px (tablet), 1280px (desktop)
- Food images never compressed; use high-quality photography
- Sticky nav only appears after scroll on mobile to maximize hero real estate

## Signature Detail

Bestseller badges combine accent red background with yellow icon or text highlight — a warm, appetizing detail that makes popular items unmissable and reinforces the warm color palette identity.
