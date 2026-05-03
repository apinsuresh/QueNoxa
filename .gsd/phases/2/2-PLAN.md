---
phase: 2
plan: 2
wave: 1
---

# Plan 2.2: Refine Internship Stagger Reveals

## Objective
Improve the "What You Get" perks list in the Internship section by converting it from a block-level fade-in to a staggered item-by-item reveal. This matches the premium feel of the Services and Portfolio sections.

## Context
- .gsd/SPEC.md
- components/Internship.tsx

## Tasks

<task type="auto">
  <name>Implement Staggered Perks Reveal</name>
  <files>components/Internship.tsx</files>
  <action>
    Define `containerVariants` and `itemVariants` in `Internship.tsx`.
    Update the `motion.div` wrapping the perks mapping to use `variants={containerVariants}`, `initial="hidden"`, and `whileInView="visible"`.
    Change each `perk-card` from a standard `div` to a `motion.div` with `variants={itemVariants}` so they stagger in sequence.
  </action>
  <verify>grep -q "variants={containerVariants}" components/Internship.tsx</verify>
  <done>Internship perks elegantly stagger in when scrolled into view.</done>
</task>

## Success Criteria
- [ ] Internship perks animate sequentially instead of all at once.
