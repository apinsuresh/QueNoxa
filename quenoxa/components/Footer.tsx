"use client";

import { motion } from "framer-motion";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Internship", href: "#internship" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ background: "#050505", borderColor: "rgba(255,255,255,0.05)" }}
    >
      <motion.div 
        className="max-w-7xl mx-auto px-6 py-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-0.5">
            <span
              className="text-xl font-bold text-white tracking-widest"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              QUENO
            </span>
            <span
              className="text-xl font-bold tracking-widest"
              style={{ fontFamily: "var(--font-rajdhani)", color: "var(--green)" }}
            >
              X
            </span>
            <span
              className="text-xl font-bold text-white tracking-widest"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              A
            </span>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-white/40 hover:text-white/80 transition-colors uppercase tracking-widest"
                style={{ fontFamily: "var(--font-rajdhani)", fontWeight: 600 }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p
            className="text-white/30 text-xs tracking-wider"
            style={{ fontFamily: "var(--font-exo2)" }}
          >
            © {year} QUENOXA. All rights reserved.
          </p>
        </div>

        {/* Tagline divider */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p
            className="text-white/15 text-xs tracking-[0.35em] uppercase"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            BUILD · SCALE · INNOVATE
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
