"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "NexLearn",
    subtitle: "EdTech / SaaS",
    desc: "Learning platform with courses, internship content, and AI chatbot for guidance. Built responsive UI with interactive chatbot for better engagement.",
    tags: ["React", "Node.js", "Firebase"],
    color: "#1a2e1a",
    accent: "var(--green)",
    stat: "AI Chatbot",
  },
  {
    title: "Expronix POS System",
    subtitle: "Business / SaaS",
    desc: "Point of Sale system for managing sales, billing, and inventory. Simplified billing and inventory management for businesses.",
    tags: ["React", "Node.js", "Database"],
    color: "#1a1a2e",
    accent: "#6c63ff",
    stat: "Efficient Billing",
  },
  {
    title: "Freelance Business Website",
    subtitle: "Portfolio / Business Website",
    desc: "Developed a client website with modern UI and fully responsive design. Improved UI/UX and mobile responsiveness.",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "#2e1a1a",
    accent: "#ff6b35",
    stat: "Modern UI/UX",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-28 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="section-tag">// Portfolio</p>
        <div className="divider" />
        <h2
          className="text-4xl md:text-5xl font-bold text-white"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          Selected <span style={{ color: "var(--green)" }}>Work</span>
        </h2>
        <p className="text-white/50 mt-3 max-w-xl text-base leading-relaxed">
          A curated selection of projects that showcase our capabilities across industries and scales.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {projects.map((p) => (
          <motion.div 
            key={p.title} 
            variants={cardVariants} 
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="portfolio-card flex flex-col cursor-pointer"
          >
            {/* Placeholder image area */}
            <div
              className="relative h-52 flex items-center justify-center overflow-hidden"
              style={{ background: p.color }}
            >
              {/* Decorative grid inside card */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(${p.accent}22 1px, transparent 1px), linear-gradient(90deg, ${p.accent}22 1px, transparent 1px)`,
                  backgroundSize: "30px 30px",
                }}
              />
              {/* Project initials */}
              <span
                className="relative z-10 text-5xl font-bold opacity-30 tracking-widest"
                style={{ fontFamily: "var(--font-rajdhani)", color: p.accent }}
              >
                {p.title.split(" ").map((w) => w[0]).join("")}
              </span>
              {/* Drop logo.png images here */}
              {/* <Image src={`/portfolio/${p.title.toLowerCase().replace(/ /g,"-")}.png`} alt={p.title} fill className="object-cover" /> */}

              {/* Stat chip */}
              <div
                className="absolute top-3 right-3 px-3 py-1 text-xs font-bold tracking-wider"
                style={{
                  background: `${p.accent}22`,
                  border: `1px solid ${p.accent}44`,
                  color: p.accent,
                  fontFamily: "var(--font-rajdhani)",
                }}
              >
                {p.stat}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col gap-3 flex-1">
              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "var(--green)", fontFamily: "var(--font-rajdhani)", fontWeight: 600 }}
                >
                  {p.subtitle}
                </p>
                <h3
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                  {p.title}
                </h3>
              </div>
              <p className="text-white/50 text-sm leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {p.tags.map((tag) => (
                  <span key={tag} className="tech-badge">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-10 text-center"
      >
        <a href="#contact" className="btn-clip btn-outline px-8 py-3">
          Start Your Project
        </a>
      </motion.div>
    </section>
  );
}
