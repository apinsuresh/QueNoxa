---
phase: 3
plan: 2
wave: 1
---

# Plan 3.2: About Section Parallax

## Objective
Add a multi-speed parallax watermark or glowing orb behind the content in the About section to give the page a continuous 3D feel.

## Context
- .gsd/SPEC.md
- components/About.tsx

## Tasks

<task type="auto">
  <name>Implement About Section Parallax</name>
  <files>components/About.tsx</files>
  <action>
    Import `useScroll` and `useTransform` from `framer-motion`.
    Extract the `scrollYProgress` using `useScroll`.
    Create a parallax transform: `const yOrb = useTransform(scrollYProgress, [0, 1], [0, -300]);`
    Add a large, blurry, low-opacity glowing orb (using absolute positioning) behind the main content of the About section, mapping its `y` style to `yOrb`. Ensure the section has `position: relative` and `overflow: hidden`.
  </action>
  <verify>grep -q "useScroll" components/About.tsx</verify>
  <done>About section features a subtle, parallax background element.</done>
</task>

## Success Criteria
- [ ] About section has at least one parallax element enhancing its depth.
