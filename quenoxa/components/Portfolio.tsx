"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: "01",
    title: "NexLearn",
    category: "EdTech / AI Systems",
    desc: "A comprehensive learning platform featuring structured courses, internship modules, and an integrated AI tutor for real-time student guidance.",
    tech: ["React", "Node.js", "Firebase", "OpenAI"],
    link: "#",
  },
  {
    id: "02",
    title: "Expronix",
    category: "Enterprise / Fintech",
    desc: "A high-performance Point of Sale system engineered for complex inventory management, real-time sales tracking, and automated financial reporting.",
    tech: ["React", "Node.js", "PostgreSQL", "Redis"],
    link: "#",
  },
  {
    id: "03",
    title: "Vortex Hub",
    category: "SaaS / Cloud Infrastructure",
    desc: "Modern digital presence for scaling startups, featuring high-speed performance optimization and an immersive user experience design.",
    tech: ["Next.js", "Tailwind", "Framer Motion", "Vercel"],
    link: "#",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-32 md:mb-48">
        <p className="section-tag mb-4">// Case Studies</p>
        <h2 className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter" style={{ fontFamily: "var(--font-rajdhani)" }}>
          Selected <span style={{ color: "var(--green)" }}>Works</span>
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-40 md:gap-64">
        {projects.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-48 text-center"
      >
        <a href="#contact" className="group relative inline-flex items-center gap-6 text-white uppercase tracking-[0.3em] text-xs font-bold py-5 px-12 border border-white/10 overflow-hidden transition-colors duration-500 hover:border-[var(--green)]">
          <span className="relative z-10 transition-colors duration-500 group-hover:text-black">Partner With Us</span>
          <div className="absolute inset-0 bg-[var(--green)] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
        </a>
      </motion.div>
    </section>
  );
}

function ProjectItem({ project }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-start"
    >
      {/* Left: Oversized Title */}
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="group cursor-pointer relative"
      >
        <div className="flex items-baseline gap-4 mb-4">
           <span className="font-mono text-[10px] tracking-[0.4em] text-white/20">
            [{project.id}]
          </span>
        </div>
        <h3 
          className="text-7xl md:text-8xl lg:text-[10rem] font-bold uppercase tracking-tighter transition-all duration-700 ease-in-out group-hover:text-[var(--green)] text-white/5"
          style={{ 
            fontFamily: "var(--font-rajdhani)",
            lineHeight: 0.8,
            display: "inline-block"
          }}
        >
          {project.title}
        </h3>
      </motion.div>

      {/* Right: Detailed Info */}
      <div className="flex flex-col items-start pt-0 lg:pt-16">
        <p className="text-[var(--green)] font-mono text-[10px] uppercase tracking-[0.5em] font-bold mb-8">
          {project.category}
        </p>
        
        <h4 className="text-3xl md:text-4xl font-light text-white mb-8 leading-tight tracking-tight" style={{ fontFamily: "var(--font-rajdhani)" }}>
          Engineering <span className="font-bold">Next-Gen</span> solutions for the digital frontier.
        </h4>

        <p className="text-white/40 text-base md:text-lg font-light leading-relaxed mb-10 max-w-xl">
          {project.desc}
        </p>
        
        <div className="flex flex-wrap gap-3 mb-12">
          {project.tech.map((t: string) => (
            <span 
              key={t} 
              className="text-[9px] font-mono uppercase tracking-[0.3em] px-4 py-2 border border-white/5 text-white/30 bg-white/[0.02]"
            >
              {t}
            </span>
          ))}
        </div>

        <a 
          href={project.link} 
          className="group flex items-center gap-6 text-[var(--green)] uppercase tracking-[0.3em] text-xs font-bold transition-all duration-300"
        >
          <span className="group-hover:tracking-[0.5em] transition-all duration-300">View Project</span>
          <div className="relative w-12 h-px bg-[var(--green)] transition-all duration-500 group-hover:w-20 overflow-hidden">
            <motion.div 
              className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
            />
          </div>
        </a>
      </div>
    </motion.div>
  );
}
