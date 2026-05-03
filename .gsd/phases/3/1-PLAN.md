---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: Hero Parallax Depth

## Objective
Add deep parallax scrolling to the Hero section by introducing background elements that move at different speeds relative to the scroll position, creating a 3D effect.

## Context
- .gsd/SPEC.md
- components/Hero.tsx

## Tasks

<task type="auto">
  <name>Implement Hero Background Parallax</name>
  <files>components/Hero.tsx</files>
  <action>
    Define 2-3 new `useTransform` hooks based on `scrollYProgress` to control the `y` position of background elements.
    Example: `const yLayer1 = useTransform(scrollYProgress, [0, 0.5], [0, -200]);`
    Add 2 glowing geometric shapes (e.g., circles or hexagons with blur) positioned absolutely in the background of the Hero section. Apply the `yLayer1` and `yLayer2` transforms to their `style` props.
  </action>
  <verify>grep -q "yLayer" components/Hero.tsx</verify>
  <done>Hero section features floating background elements that scroll at different speeds.</done>
</task>

## Success Criteria
- [ ] At least 2 background elements in the Hero section exhibit parallax scrolling.
