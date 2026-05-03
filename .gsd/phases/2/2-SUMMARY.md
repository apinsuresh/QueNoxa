# Plan 2.2 Summary

- Defined `containerVariants` and `itemVariants` in `Internship.tsx` to handle stagger delays.
- Refactored the `perks` wrapper into a `<motion.div>` using the container variants and `whileInView="visible"`.
- Upgraded the "What You Get" title and individual `.perk-card` divs into `<motion.div>` elements mapped to the item variants.
- Verified that the perks now reveal sequentially down the page as the user scrolls.
