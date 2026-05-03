"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import PixelBlast from "./PixelBlast";

const steps = [
  {
    id: "01",
    title: "Discover",
    description: "Analyze vision, define requirements, and establish a strategic technical roadmap.",
    pos: { top: "5%", left: "10%" },
  },
  {
    id: "02",
    title: "Design",
    description: "Crafting intuitive UX/UI and creating high-fidelity prototypes for your product.",
    pos: { top: "20%", right: "10%" },
  },
  {
    id: "03",
    title: "Build",
    description: "Rigorous engineering, clean architecture, and robust software development.",
    pos: { top: "45%", left: "30%" },
  },
  {
    id: "04",
    title: "Launch",
    description: "Comprehensive testing, optimization, and seamless deployment to production.",
    pos: { top: "60%", right: "15%" },
  },
  {
    id: "05",
    title: "Scale",
    description: "Continuous monitoring, performance tuning, and infrastructure scaling.",
    pos: { top: "75%", left: "10%" },
  },
];

export default function HowWeBuild() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const orbX = useSpring(useTransform(mouseX, [-1000, 1000], [-100, 100]), { damping: 30, stiffness: 100 });
  const orbY = useSpring(useTransform(mouseY, [-1000, 1000], [-100, 100]), { damping: 30, stiffness: 100 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Center of the container
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section id="process" className="relative bg-black pt-28 pb-32 overflow-hidden">
      <PixelBlast
        variant="square"
        pixelSize={4}
        color="#7CFF00"
        patternScale={2}
        patternDensity={1}
        pixelSizeJitter={0}
        enableRipples
        rippleSpeed={0.4}
        rippleThickness={0.12}
        rippleIntensityScale={1.5}
        liquid={false}
        liquidStrength={0.12}
        liquidRadius={1.2}
        liquidWobbleSpeed={5}
        speed={0.5}
        edgeFade={0.25}
        transparent
        className="opacity-20"
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center md:mb-16">
        <p className="section-tag mb-4">// Process</p>
        <h2 className="text-5xl md:text-7xl font-bold text-white uppercase tracking-wider" style={{ fontFamily: "var(--font-rajdhani)" }}>
          How We <span style={{ color: "var(--green)" }}>Build</span>
        </h2>
      </div>

      {isMobile ? (
        // Mobile Layout (Vertical Tap-Based)
        <div className="px-6 py-10 max-w-lg mx-auto flex flex-col gap-6 relative z-10">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <div 
                key={step.id} 
                onClick={() => setActiveStep(isActive ? null : index)}
                className="border p-6 cursor-pointer transition-all duration-300"
                style={{ 
                  backgroundColor: isActive ? "rgba(124, 255, 0, 0.03)" : "transparent",
                  borderColor: isActive ? "var(--green)" : "rgba(255,255,255,0.05)"
                }}
              >
                <div className="flex items-center gap-4 mb-2">
                  <span className="font-mono text-sm" style={{ color: isActive ? "var(--green)" : "rgba(255,255,255,0.4)" }}>
                    [{step.id}]
                  </span>
                  <h3 className="text-2xl font-bold uppercase tracking-wider text-white" style={{ fontFamily: "var(--font-rajdhani)" }}>
                    {step.title}
                  </h3>
                </div>
                <AnimatePresence>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-white/60 font-light leading-relaxed mt-4"
                    >
                      {step.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : (
        // Desktop Spatial Interactive Layout
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => { mouseX.set(0); mouseY.set(0); setActiveStep(null); }}
          className="relative w-full h-[1000px] max-w-7xl mx-auto my-10"
        >
          {/* Central Glowing Orb reacting to mouse */}
          <motion.div
            className="absolute w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
            style={{ 
              top: 'calc(50% - 200px)',
              left: 'calc(50% - 200px)',
              background: "var(--green)", 
              opacity: 0.12,
              x: orbX,
              y: orbY,
            }}
          />

          {steps.map((step, index) => {
            const isActive = activeStep === index;
            const isDimmed = activeStep !== null && !isActive;

            return (
              <MagneticItem 
                key={step.id}
                step={step}
                isActive={isActive}
                isDimmed={isDimmed}
                onHover={() => setActiveStep(index)}
                onLeave={() => setActiveStep(null)}
              />
            );
          })}
        </div>
      )}

      {/* Why QUENOXA Statement */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center mt-20 px-6 relative z-10"
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent to-[var(--green)] mx-auto mb-10 opacity-50"></div>
        <p className="text-sm tracking-[0.3em] text-[var(--green)] uppercase mb-6 font-mono font-bold">
          Why Quenoxa
        </p>
        <h3 className="text-3xl md:text-5xl lg:text-6xl font-light text-white/80 leading-tight" style={{ fontFamily: "var(--font-rajdhani)" }}>
          We engineer <span className="font-bold text-white">high-performance systems</span> with a relentless focus on <span style={{ color: "var(--green)" }} className="font-bold tracking-wide">quality, scalability, and architecture</span>.
        </h3>
      </motion.div>
    </section>
  );
}

function MagneticItem({ step, isActive, isDimmed, onHover, onLeave }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 150, mass: 0.2 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Magnetic pull strength
    x.set((clientX - centerX) * 0.3);
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    onLeave();
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHover}
      onMouseLeave={handleMouseLeave}
      style={{ 
        ...step.pos,
        x: springX, 
        y: springY,
        zIndex: isActive ? 50 : 10
      }}
      className="absolute p-8 cursor-pointer flex flex-col items-center justify-center min-w-[300px]"
    >
      <motion.div
        animate={{ 
          scale: isActive ? 1.15 : 1,
          opacity: isDimmed ? 0.2 : 1
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-center text-center"
      >
        <span 
          className="font-mono text-sm tracking-widest mb-2 transition-colors duration-300"
          style={{ color: isActive ? "var(--green)" : "rgba(255,255,255,0.3)" }}
        >
          [ 0{step.id.replace("0", "")} ]
        </span>
        <h3 
          className="text-5xl md:text-7xl font-bold uppercase tracking-widest transition-colors duration-300"
          style={{ 
            fontFamily: "var(--font-rajdhani)",
            color: isActive ? "var(--green)" : "var(--white)",
            textShadow: isActive ? "0 0 30px rgba(124, 255, 0, 0.4)" : "none"
          }}
        >
          {step.title}
        </h3>
        <AnimatePresence>
          {isActive && (
            <motion.p
              initial={{ opacity: 0, y: 15, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 15, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-white/70 font-light mt-4 max-w-[280px] text-base leading-relaxed"
            >
              {step.description}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
