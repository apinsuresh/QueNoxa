---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: Footer Scroll Reveal

## Objective
Implement `whileInView` framer-motion variants on the Footer component to ensure the end of the page smoothly fades and slides into view, matching the rest of the site's flow.

## Context
- .gsd/SPEC.md
- components/Footer.tsx

## Tasks

<task type="auto">
  <name>Add Framer Motion to Footer</name>
  <files>components/Footer.tsx</files>
  <action>
    Import `motion` from `framer-motion`.
    Wrap the `div.max-w-7xl` inside the `footer` with a `motion.div`.
    Apply `initial={{ opacity: 0, y: 30 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true }}`, and `transition={{ duration: 0.6 }}`.
  </action>
  <verify>grep -q "whileInView" components/Footer.tsx</verify>
  <done>Footer smoothly fades in when scrolled into view.</done>
</task>

## Success Criteria
- [ ] Footer content animates in instead of appearing statically.
