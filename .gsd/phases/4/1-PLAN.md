---
phase: 4
plan: 1
wave: 1
---

# Plan 4.1: Mobile Responsiveness & Layout Polish

## Objective
Ensure that the newly added parallax effects and animations do not interfere with the mobile user experience or cause layout issues (like horizontal scrolling).

## Context
- .gsd/SPEC.md
- components/Hero.tsx
- components/About.tsx
- src/index.css

## Tasks

<task type="auto">
  <name>Responsive Parallax Audit</name>
  <files>components/Hero.tsx, components/About.tsx</files>
  <action>
    Update the parallax elements in `Hero.tsx` and `About.tsx` to be hidden on smaller screens (e.g., add `hidden md:block` classes) to avoid cluttering the mobile UI and saving performance.
  </action>
  <verify>grep -q "hidden md:block" components/Hero.tsx</verify>
  <done>Parallax elements are appropriately managed for mobile devices.</done>
</task>

<task type="auto">
  <name>Fix Potential Overflow Issues</name>
  <files>src/index.css</files>
  <action>
    Double-check that `html` and `body` have `overflow-x: hidden` and ensure that the `main` or `section` containers do not allow parallax elements to create horizontal scrollbars.
  </action>
  <verify>grep -q "overflow-x: hidden" src/index.css</verify>
  <done>No horizontal scroll issues on mobile.</done>
</task>

## Success Criteria
- [ ] Site remains fully responsive with no horizontal scrolling.
- [ ] Mobile performance is optimized by hiding heavy parallax layers.
