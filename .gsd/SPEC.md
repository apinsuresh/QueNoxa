# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision
Transform the existing QueNoxa landing page into a highly interactive, premium, and futuristic experience. By introducing deep parallax scrolling, buttery-smooth scroll reveals, and highly responsive micro-animations, the site will match the high-end cyberpunk aesthetic established by the neon green custom cursor.

## Goals
1. **Implement Scroll Reveals**: Elements should elegantly fade and slide into view as the user scrolls down the page.
2. **Add Depth via Parallax**: Create a 3D feel using background elements or layered sections that move at different scroll speeds.
3. **Elevate Micro-animations**: Enhance hover states on buttons, cards, and interactive elements with glowing borders, scaling, and lighting effects.

## Non-Goals (Out of Scope)
- Complete structural redesigns of the existing component layouts.
- Backend, API, or database changes.
- Altering the core dark theme and neon green (`#7CFF00`) palette.

## Users
Site visitors, potential clients, and internship applicants who expect a state-of-the-art digital experience from a premium tech brand.

## Constraints
- **Technical**: Must utilize the existing stack (React, Vite, TailwindCSS) and rely primarily on `framer-motion` for complex physics and scroll animations.
- **Performance**: Animations must be performant, avoiding jank or excessive layout thrashing.

## Success Criteria
- [ ] At least 3 major sections (e.g., Hero, About, Services) utilize scroll-triggered reveal animations.
- [ ] At least 1 section utilizes a parallax scrolling effect.
- [ ] Buttons and interactive cards feature updated, premium hover micro-animations (glow/scale).
