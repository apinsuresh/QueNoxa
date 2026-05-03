---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Global Button Micro-animations

## Objective
Enhance the global button classes (`.btn-primary`, `.btn-outline`) and utility classes to feature highly premium, neon glowing micro-animations on hover, reinforcing the #7CFF00 cyberpunk aesthetic.

## Context
- .gsd/SPEC.md
- src/index.css

## Tasks

<task type="auto">
  <name>Enhance CSS Button Hovers</name>
  <files>src/index.css</files>
  <action>
    Modify `.btn-primary:hover` and `.btn-outline:hover` to include:
    - A stronger inset and outset `box-shadow` using `var(--green)`.
    - Slightly increased `transform: translateY(-3px) scale(1.02)`.
    - Smooth `transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)`.
    Also enhance `.service-card:hover` to include a subtle green glow box-shadow instead of just a border color change.
  </action>
  <verify>grep -q "scale(1.02)" src/index.css</verify>
  <done>CSS file successfully updated with enhanced hover styles.</done>
</task>

## Success Criteria
- [ ] Buttons exhibit a noticeable glowing neon scaling effect on hover.
- [ ] Service cards glow subtly on hover.
