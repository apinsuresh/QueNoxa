"use client";

import { motion, useScroll, useTransform } from "framer-motion";
const stats = [
  { value: "50+", label: "Projects" },
  { value: "12+", label: "Countries" },
  { value: "30+", label: "Interns" },
  { value: "98%", label: "Satisfaction" },
];

export default function Hero() {
  const { scrollYProgress } = useScroll();

  const xDrop = useTransform(scrollYProgress, [0, 0.15], [0, 800]);
  const xRotate = useTransform(scrollYProgress, [0, 0.15], [0, 180]);
  const xScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.2]);
  const xOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const xBlur = useTransform(scrollYProgress, [0, 0.12], ["blur(0px)", "blur(10px)"]);

  const quenoaGlow = useTransform(
    scrollYProgress,
    [0, 0.15],
    ["0px 0px 0px rgba(255,255,255,0)", "0px 0px 20px rgba(255,255,255,0.8)"]
  );

  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  const yLayer1 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], [0, 500]);

  return (
    <>
      {/* Global Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "0%",
          background: "var(--green)",
        }}
      />

      <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-grid"
    >
      {/* Radial glow overlay */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      {/* Corner accents */}
      <div className="absolute top-20 left-8 w-12 h-12 border-l-2 border-t-2 opacity-30" style={{ borderColor: "var(--green)" }} />
      <div className="absolute top-20 right-8 w-12 h-12 border-r-2 border-t-2 opacity-30" style={{ borderColor: "var(--green)" }} />
      <div className="absolute bottom-20 left-8 w-12 h-12 border-l-2 border-b-2 opacity-30" style={{ borderColor: "var(--green)" }} />
      <div className="absolute bottom-20 right-8 w-12 h-12 border-r-2 border-b-2 opacity-30" style={{ borderColor: "var(--green)" }} />

      {/* Parallax Depth Elements */}
      <motion.div
        className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none blur-[120px] hidden md:block"
        style={{ background: "rgba(124, 255, 0, 0.08)", y: yLayer1 }}
      />
      <motion.div
        className="absolute top-[60%] right-[5%] w-64 h-64 border border-dashed rounded-full pointer-events-none opacity-20 hidden md:block"
        style={{ borderColor: "var(--green)", y: yLayer2, rotate: xRotate }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-tag mb-6"
        >
          // Digital Products & Tech Solutions
        </motion.p>

        {/* Logo text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-2"
        >
          <h1
            className="text-[clamp(3.5rem,12vw,9rem)] font-bold leading-none tracking-widest text-white flex justify-center"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            <motion.span style={{ textShadow: quenoaGlow }}>QUENO</motion.span>
            <motion.span
              style={{
                color: "var(--green)",
                display: "inline-block",
                y: xDrop,
                rotate: xRotate,
                scale: xScale,
                opacity: xOpacity,
                filter: xBlur,
              }}
            >
              X
            </motion.span>
            <motion.span style={{ textShadow: quenoaGlow }}>A</motion.span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-white/50 tracking-[0.35em] uppercase mb-10 font-light"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          BUILD{" "}
          <span style={{ color: "var(--green)" }}>·</span> SCALE{" "}
          <span style={{ color: "var(--green)" }}>·</span> INNOVATE
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-20"
        >
          <a href="#services" className="btn-clip btn-primary px-8 py-3">
            Explore Services
          </a>
          <a href="#portfolio" className="btn-clip btn-outline px-8 py-3">
            View Portfolio
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="flex flex-col items-center gap-1 p-4 border border-white/5 bg-white/[0.02]"
            >
              <span className="stat-number">{stat.value}</span>
              <span
                className="text-white/50 text-xs tracking-widest uppercase"
                style={{ fontFamily: "var(--font-rajdhani)", fontWeight: 600 }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: scrollHintOpacity }}
      >
        <span className="text-white/30 text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-rajdhani)" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-8 bg-gradient-to-b from-transparent"
          style={{ background: "linear-gradient(to bottom, transparent, var(--green))" }}
        />
      </motion.div>
    </section>
    </>
  );
}
