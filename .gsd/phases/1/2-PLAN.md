---
phase: 1
plan: 2
wave: 1
---

# Plan 1.2: Interactive Component Hovers

## Objective
Implement physics-based `whileHover` and `whileTap` animations on key components (like the Service cards and Portfolio items) using `framer-motion` for buttery smooth interaction.

## Context
- .gsd/SPEC.md
- components/Services.tsx
- components/Portfolio.tsx

## Tasks

<task type="auto">
  <name>Add Framer Motion Hovers</name>
  <files>components/Services.tsx</files>
  <action>
    Update the `motion.div` representing the `.service-card` in `Services.tsx` to include `whileHover={{ scale: 1.03, y: -5 }}` and `whileTap={{ scale: 0.98 }}`. Ensure the physics feel premium.
  </action>
  <verify>grep -q "whileHover" components/Services.tsx</verify>
  <done>Service cards scale and elevate smoothly using framer-motion.</done>
</task>

<task type="auto">
  <name>Enhance Portfolio Cards</name>
  <files>components/Portfolio.tsx</files>
  <action>
    Similar to the service cards, update the portfolio items in `Portfolio.tsx` to include `whileHover={{ scale: 1.02 }}` on the outer container, giving them a responsive feel.
  </action>
  <verify>grep -q "whileHover" components/Portfolio.tsx</verify>
  <done>Portfolio cards scale smoothly on hover.</done>
</task>

## Success Criteria
- [ ] Cards react fluidly to mouse movement with spring-based scaling.
