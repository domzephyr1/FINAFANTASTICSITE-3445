# HVAC QR Landing Page — Design System

## Concept
Elite, premium mobile-first landing page for direct-mail HVAC campaigns. Feels like a high-security ops dashboard, not a plumber's website. Every pixel earns trust and drives conversion.

## Themes

### Liquid Nitrogen
- Background: `#020617` (deep obsidian navy)
- Accent: `#38bdf8` (ice blue) → `#67e8f9` (glowing cyan)
- CTA buttons: cyan glow, `box-shadow: 0 0 24px #38bdf8aa`
- Aurora: cyan + blue gradients

### Solcore Flare
- Background: `#0f0f11` (matte carbon)
- Accent: `#f59e0b` (solar amber) → `#fcd34d`
- CTA buttons: amber glow, `box-shadow: 0 0 24px #f59e0baa`
- Aurora: amber + orange gradients

### Emerald Grid
- Background: `#080b11` (cyber coal)
- Accent: `#10b981` (emerald) → `#34d399`
- CTA buttons: emerald glow, glassmorphism layers
- Aurora: emerald + teal gradients

## Typography
- Display: `Inter` (700–900 weight), tight tracking `-0.04em`
- Body: `Inter` (400–500), `0.9rem–1rem`
- Monospace readouts: `JetBrains Mono` for countdowns, codes, price reveals

## Spacing & Layout
- Mobile: edge-to-edge, `max-width: 480px`, `padding: 16px`
- Desktop: centered device shell mockup, 480px constrained
- Tap targets: minimum `48px` height on all interactives
- Sections separated by `1px` border lines with `opacity: 0.08–0.12`

## Motion
- Page mount: staggered reveal (50ms delays between sections)
- Transitions: `ease: [0.23, 1, 0.32, 1]` cubic (spring-like)
- Countdown pulse: 1s sine wave scale
- Skeleton: shimmer gradient loop 1.2s
- Price stamp: scale from 0 + rotate -8deg → 1 + 0deg, 0.4s bounce

## Component Patterns
- Glassmorphism: `backdrop-filter: blur(12px)`, `background: rgba(255,255,255,0.04)`, `border: 1px solid rgba(255,255,255,0.08)`
- Glow borders: `border: 1px solid accent/30`
- Status dots: pulsing radial with `animation: ping` + static center dot
