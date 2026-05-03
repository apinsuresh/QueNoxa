"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const values = [
  { title: "Precision", desc: "Every pixel, every line of code intentional." },
  { title: "Transparency", desc: "Clear communication at every project milestone." },
  { title: "Innovation", desc: "We build with tomorrow's stack, today." },
  { title: "Ownership", desc: "We treat your project as our own business." },
  { title: "Speed", desc: "Fast delivery without compromising quality." },
  { title: "Growth", desc: "Partnerships built to scale with you long-term." },
];

export default function About() {
  const { scrollYProgress } = useScroll();
  const yOrb = useTransform(scrollYProgress, [0, 1], [0, -300]);

  return (
    <section id="about" className="py-28 px-6 max-w-7xl mx-auto relative overflow-hidden">
      {/* Background Parallax Orb */}
      <motion.div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none blur-[100px] opacity-10 hidden md:block"
        style={{ background: "var(--green)", y: yOrb }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="section-tag">// About QUENOXA</p>
        <div className="divider" />
        <h2
          className="text-4xl md:text-5xl font-bold text-white"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          Built to <span style={{ color: "var(--green)" }}>Scale</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Rotating ring visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center"
        >
          <div className="relative w-72 h-72 flex items-center justify-center">
            {/* Outer ring */}
            <div
              className="ring-outer absolute inset-0 rounded-full border-2 border-dashed"
              style={{ borderColor: "rgba(76,255,76,0.3)" }}
            />
            {/* Middle ring */}
            <div
              className="ring-inner absolute"
              style={{
                inset: "20px",
                borderRadius: "50%",
                border: "1.5px solid rgba(76,255,76,0.5)",
              }}
            />
            {/* Inner ring static */}
            <div
              className="absolute"
              style={{
                inset: "45px",
                borderRadius: "50%",
                border: "1px solid rgba(76,255,76,0.2)",
              }}
            />
            {/* Center hex logo */}
            <div
              className="relative z-10 flex flex-col items-center justify-center"
              style={{
                width: 100,
                height: 115,
                background: "var(--card)",
                border: "1.5px solid rgba(76,255,76,0.4)",
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
            >
              <span
                className="text-3xl font-bold tracking-widest"
                style={{ fontFamily: "var(--font-rajdhani)", color: "var(--green)" }}
              >
                QX
              </span>
            </div>

            {/* Orbit dots */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <div
                key={deg}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: "var(--green)",
                  opacity: 0.6,
                  top: `${50 - 47 * Math.cos((deg * Math.PI) / 180)}%`,
                  left: `${50 + 47 * Math.sin((deg * Math.PI) / 180)}%`,
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Brand values grid + description */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="text-white/60 text-base leading-relaxed mb-8">
            QUENOXA is an internationally-distributed web development studio working with startups, 
            scale-ups, and enterprises across 12+ countries. We combine senior engineering talent with 
            a culture of mentorship — shipping products that matter, while growing the next generation 
            of developers through our acclaimed internship program.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="p-4 border border-white/5 bg-white/[0.02] hover:border-green-400/20 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.05)" }}
              >
                <h4
                  className="font-bold text-sm mb-1"
                  style={{ color: "var(--green)", fontFamily: "var(--font-rajdhani)", letterSpacing: "0.08em" }}
                >
                  {v.title}
                </h4>
                <p className="text-white/40 text-xs leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
