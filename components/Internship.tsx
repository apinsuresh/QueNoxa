"use client";

import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Apply", desc: "Submit your application with portfolio, resume, and a brief intro about your goals." },
  { num: "02", title: "Screening", desc: "A short technical assessment and 30-min video call with our team." },
  { num: "03", title: "Live Projects", desc: "Dive into real client work from day one — no mock assignments." },
  { num: "04", title: "Graduate", desc: "Earn your certificate, build references, and potentially join full-time." },
];

const perks = [
  { icon: "⬡", title: "Real Client Work", desc: "Contribute to live projects that ship to thousands of users globally." },
  { icon: "◈", title: "Mentorship", desc: "1-on-1 guidance from senior devs and designers with 5–10 years of experience." },
  { icon: "◉", title: "Flexible Remote", desc: "Work from anywhere — fully remote, async-friendly culture." },
  { icon: "⬡", title: "Certificate & LOR", desc: "Receive verified credentials and a detailed letter of recommendation." },
  { icon: "◈", title: "Career Support", desc: "Resume reviews, mock interviews, and introductions to our hiring partners." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Internship() {
  return (
    <section
      id="internship"
      className="py-28 px-6"
      style={{ background: "var(--dark)" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-tag">// Internship Program</p>
          <div className="divider" />
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Launch Your <span style={{ color: "var(--green)" }}>Career</span>
          </h2>
          <p className="text-white/50 mt-3 max-w-xl text-base leading-relaxed">
            Our structured internship gives you real-world experience from day one — not coffee runs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Steps */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="flex flex-col gap-8"
          >
            {steps.map((step, i) => (
              <div key={step.num} className="flex gap-5 items-start">
                <div className="step-circle">{step.num}</div>
                <div className="flex-1 pt-2">
                  <h3
                    className="text-lg font-bold text-white mb-1"
                    style={{ fontFamily: "var(--font-rajdhani)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div
                    className="absolute ml-6 mt-14 w-0.5 h-8"
                    style={{ background: "rgba(76,255,76,0.2)" }}
                  />
                )}
              </div>
            ))}
            <div className="mt-4">
              <a href="#contact" className="btn-clip btn-primary px-8 py-3">
                Apply Now
              </a>
            </div>
          </motion.div>

          {/* Perks */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-4"
          >
            <motion.p
              variants={itemVariants}
              className="text-xs uppercase tracking-widest mb-2"
              style={{ color: "var(--green)", fontFamily: "var(--font-rajdhani)", fontWeight: 700 }}
            >
              What You Get
            </motion.p>
            {perks.map((perk) => (
              <motion.div key={perk.title} variants={itemVariants} className="perk-card">
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5" style={{ color: "var(--green)" }}>
                    {perk.icon}
                  </span>
                  <div>
                    <h4
                      className="text-base font-bold text-white mb-1"
                      style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                      {perk.title}
                    </h4>
                    <p className="text-white/50 text-sm leading-relaxed">{perk.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
