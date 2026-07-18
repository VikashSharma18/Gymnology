# Gymnology — Homepage

The Future Operating System for Modern Gyms. This repo currently ships the
marketing homepage only, built so future product modules (Super Admin, Gym
Owner, Trainer, Member dashboards, billing, attendance, AI, etc.) can be
added without restructuring.

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · GSAP ·
Lenis smooth scroll · Lucide icons

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Structure
```
src/
  app/                 route + layout + global styles
  components/
    navbar/            site header
    hero/               landing hero, load animation
    statistics/         animated counters
    features/            feature grid
    how-it-works/        "Path to Scale" timeline
    premium-section/     "OS Concept" node graph
    pricing/              pricing tiers
    coming-soon/          roadmap
    footer/
    animations/          NodeMesh, Spotlight, Reveal, SmoothScroll — shared motion primitives
    ui/                   Button, GlowCard — shared UI primitives
  hooks/                 useMousePosition, etc.
  utils/                 cn() class merge helper
  lib/                   shared framer-motion variants
  constants/             all copy/data lives here — edit content without touching components

  # Future module placeholders (empty — do not build yet)
  admin/ super-admin/ gym-owner/ trainer/ member/ analytics/
  attendance/ billing/ payments/ notifications/ reports/
  membership/ settings/ qr-checkin/ ai/
```

## Design tokens
- Background: `#05070C` (obsidian) / `#0B0F17` (panel)
- Accent: `#5EC8FF` (ice) with `#8B7CF6` (violet) as secondary glow
- Display type: Space Grotesk · Body type: Inter
- Signature motif: `NodeMesh` — an animated, mouse-reactive connected-node
  canvas representing Gymnology's "unified data backbone." Reused at
  different densities in the hero and the OS Concept diagram so the same
  visual idea threads through the page instead of being a one-off hero effect.

## Notes for whoever builds the next module
- Add new dashboards under their matching placeholder folder in `src/`
  (e.g. `src/gym-owner/`) as their own route group / feature folder — the
  homepage code in `components/` and `app/page.tsx` does not need to change.
- Reuse `components/ui/Button.tsx`, `components/ui/GlowCard.tsx`, and the
  animation primitives in `components/animations/` rather than
  re-implementing motion patterns.
- All homepage copy lives in `src/constants/` — update data there first.
