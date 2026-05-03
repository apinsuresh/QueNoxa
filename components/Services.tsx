"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  {
    icon: "◈",
    title: "Web Design",
    desc: "Pixel-perfect, visually striking websites engineered to captivate and convert — from concept to launch.",
    details: "Our web design process focuses on user experience, responsive layouts, and modern aesthetics. We create wireframes, high-fidelity mockups, and interactive prototypes tailored to your brand.",
  },
  {
    icon: "⬡",
    title: "Web App Development",
    desc: "Scalable, high-performance web applications built with modern stacks: Next.js, React, Node.js & beyond.",
    details: "We build powerful web applications tailored to your business needs. From custom dashboards to SaaS platforms, our stack ensures speed, security, and enterprise-grade scalability.",
  },
  {
    icon: "◉",
    title: "E-Commerce",
    desc: "Full-featured online stores with seamless checkout, inventory management, and payment integrations.",
    details: "Our e-commerce solutions integrate seamlessly with leading providers. We optimize for high conversion rates, fast page loads, and intuitive inventory management.",
  },
  {
    icon: "◈",
    title: "UI/UX Design",
    desc: "User-first design systems that balance aesthetics with intuitive functionality across every device.",
    details: "We map out user journeys and craft interfaces that are both beautiful and easy to use. Our designs reduce friction, improve user retention, and elevate the overall product feel.",
  },
  {
    icon: "⬡",
    title: "SEO & Performance",
    desc: "Technical SEO audits, Core Web Vitals optimization, and performance engineering for maximum visibility.",
    details: "We ensure your site ranks high on search engines. We optimize code, compress assets, and structure data to drastically boost your organic traffic and site speed.",
  },
  {
    icon: "◉",
    title: "Maintenance & Support",
    desc: "Proactive monitoring, regular updates, and rapid-response support to keep your digital presence flawless.",
    details: "Our support plans keep your software up to date and secure. We handle bug fixes, feature updates, and server maintenance so you can focus entirely on growing your business.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="py-28 px-6 max-w-7xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="section-tag">// Our Services</p>
        <div className="divider" />
        <h2
          className="text-4xl md:text-5xl font-bold text-white"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          What We <span style={{ color: "var(--green)" }}>Build</span>
        </h2>
        <p className="text-white/50 mt-3 max-w-xl text-base leading-relaxed">
          From elegant landing pages to complex web platforms — we deliver across the full digital spectrum.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((s) => (
          <motion.div 
            key={s.title} 
            variants={cardVariants} 
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="service-card group cursor-pointer"
            onClick={() => setSelectedService(s)}
          >
            <div
              className="text-3xl mb-4 leading-none"
              style={{ color: "var(--green)" }}
            >
              {s.icon}
            </div>
            <h3
              className="text-xl font-bold text-white mb-3 tracking-wide"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              {s.title}
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            <div
              className="mt-6 text-xs font-bold tracking-widest uppercase flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ color: "var(--green)", fontFamily: "var(--font-rajdhani)" }}
            >
              Learn More <span>→</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Details Modal Popup */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#121A12] border p-8 rounded-2xl max-w-lg w-full relative"
              style={{
                borderColor: "rgba(76, 255, 76, 0.2)",
                boxShadow: "0 10px 40px rgba(76, 255, 76, 0.1), inset 0 0 0 1px rgba(76, 255, 76, 0.05)"
              }}
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              <div
                className="text-4xl mb-4"
                style={{ color: "var(--green)" }}
              >
                {selectedService.icon}
              </div>
              <h3
                className="text-3xl font-bold text-white mb-2 tracking-wide"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {selectedService.title}
              </h3>
              <p className="text-white/70 text-base leading-relaxed mb-8">
                {selectedService.details}
              </p>

              <div className="flex justify-end">
                <a
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="btn-clip btn-primary text-sm px-6 py-2.5"
                >
                  Start Project
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
