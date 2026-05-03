"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const values = [
  { title: "Precision", desc: "Every pixel and line of code is intentional." },
  { title: "Transparency", desc: "Clear communication at every milestone." },
  { title: "Innovation", desc: "We build with tomorrow's stack, today." },
  { title: "Ownership", desc: "We treat your project as our own business." },
  { title: "Speed", desc: "Fast delivery without compromising quality." },
  { title: "Growth", desc: "Partnerships built to scale long-term." },
];

const metrics = [
  { label: "120+ Projects", angle: 0 },
  { label: "12 Countries", angle: 90 },
  { label: "99% Uptime", angle: 180 },
  { label: "4x Faster Delivery", angle: 270 },
];

export default function About() {
  const { scrollYProgress } = useScroll();
  const yOrb = useTransform(scrollYProgress, [0, 1], [0, -400]);

  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto relative overflow-hidden">
      {/* Background Ambience */}
      <motion.div
        className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none blur-[140px] opacity-10 hidden md:block"
        style={{ background: "var(--green)", y: yOrb }}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Growth Rings Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center order-2 lg:order-1"
        >
          <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center scale-75 md:scale-100">
            {/* Central Hexagon */}
            <motion.div
              animate={{ 
                boxShadow: ["0 0 20px rgba(124, 255, 0, 0.1)", "0 0 40px rgba(124, 255, 0, 0.3)", "0 0 20px rgba(124, 255, 0, 0.1)"] 
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 w-24 h-28 bg-black flex items-center justify-center border border-[var(--green)]/40"
              style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
            >
              <span className="text-3xl font-bold tracking-tighter text-[var(--green)] drop-shadow-[0_0_10px_rgba(124,255,0,0.5)]" style={{ fontFamily: "var(--font-rajdhani)" }}>
                QX
              </span>
            </motion.div>

            {/* Concentric Rings */}
            {/* Inner */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-44 h-44 border border-[var(--green)]/20 rounded-full"
            />
            {/* Middle */}
            <motion.div
              animate={{ rotate: -360, scale: [1, 1.05, 1] }}
              transition={{ 
                rotate: { duration: 45, repeat: Infinity, ease: "linear" },
                scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute w-64 h-64 border border-[var(--green)]/10 rounded-full"
            />
            {/* Outer */}
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ 
                rotate: { duration: 60, repeat: Infinity, ease: "linear" },
                scale: { duration: 7, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute w-80 h-80 border border-[var(--green)]/5 rounded-full"
            />

            {/* Orbiting Metrics */}
            {metrics.map((m, i) => (
              <MetricOrbit key={i} label={m.label} startAngle={m.angle} radius={120 + i * 20} speed={40 + i * 15} />
            ))}

            {/* Glowing Particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ rotate: 360 }}
                transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
                className="absolute flex items-center justify-center"
                style={{ width: 440, height: 440 }}
              >
                <div 
                  className="absolute right-0 w-1 h-1 rounded-full bg-[var(--green)] blur-[1px] shadow-[0_0_8px_var(--green)]" 
                  style={{ opacity: 0.4 }} 
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Content Side */}
        <div className="order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <p className="section-tag mb-4">// Core Identity</p>
            <h2 className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter mb-8" style={{ fontFamily: "var(--font-rajdhani)" }}>
              Built for <span style={{ color: "var(--green)" }}>Global</span> Scale
            </h2>
            <p className="text-white/50 text-base md:text-lg font-light leading-relaxed mb-10 max-w-xl">
              QUENOXA is an elite engineering collective dedicated to high-performance systems. 
              We build resilient software architectures that power startups and scale-ups 
              across 12+ countries, combining surgical precision with relentless innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="group border-l border-white/5 pl-6 hover:border-[var(--green)]/30 transition-all duration-500"
              >
                <h4
                  className="font-bold text-xs uppercase tracking-[0.3em] mb-2 transition-colors duration-300 group-hover:text-white"
                  style={{ color: "var(--green)", fontFamily: "var(--font-rajdhani)" }}
                >
                  {v.title}
                </h4>
                <p className="text-white/30 text-xs md:text-sm font-light leading-relaxed group-hover:text-white/50 transition-colors duration-300">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricOrbit({ label, startAngle, radius, speed }: any) {
  return (
    <motion.div
      initial={{ rotate: startAngle }}
      animate={{ rotate: startAngle + 360 }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      className="absolute flex items-center justify-center pointer-events-none"
      style={{ width: radius * 2, height: radius * 2 }}
    >
      <motion.div
        animate={{ rotate: -(startAngle + 360) }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="absolute right-0 flex items-center gap-3 group pointer-events-auto cursor-pointer"
        style={{ transform: "translateX(50%)" }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--green)] shadow-[0_0_12px_var(--green)]" />
        <span className="hidden md:block text-[9px] font-mono uppercase tracking-[0.3em] text-white/20 group-hover:text-[var(--green)] group-hover:tracking-[0.4em] transition-all duration-500">
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}
