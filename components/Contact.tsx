"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import emailjs from "@emailjs/browser";
import LightRays from "./LightRays";

type FormData = {
  name: string;
  email: string;
  service: string;
  message: string;
};

const services = [
  "Web Design",
  "Web App Development",
  "E-Commerce",
  "UI/UX Design",
  "SEO & Performance",
  "Maintenance & Support",
  "Custom Systems",
  "Other",
];

const contactInfo = [
  { label: "Email", value: "quenoxa.official@gmail.com" },
  { label: "Response Time", value: "< 24 hours" },
  { label: "Available", value: "Mon – Fri, 9AM – 6PM UTC" },
];

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      const templateParams = {
        name: data.name,
        email: data.email,
        service: data.service,
        message: data.message,
      };

      // Send the main 'Contact Us' email
      await emailjs.send(
        "service_g6yrgd6",
        "template_29p5ceo",
        templateParams,
        "rmRLrd35wwrxY-1y8"
      );

      // Trigger the 'Auto-Reply' email
      await emailjs.send(
        "service_g6yrgd6",
        "template_v9ocftq",
        templateParams,
        "rmRLrd35wwrxY-1y8"
      );

      toast.success("Message sent! We'll get back to you within 24 hours.", {
        duration: 5000,
      });
      reset();
    } catch (error) {
      console.error("Failed to send email:", error);
      toast.error("Failed to send message. Please try again later.");
    }
  };

  return (
    <section
      id="contact"
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: "var(--dark)" }}
    >
      <LightRays
        raysOrigin="top-center"
        raysColor="#ffffff"
        raysSpeed={1}
        lightSpread={0.5}
        rayLength={3}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0}
        distortion={0}
        className="opacity-40"
        pulsating={false}
        fadeDistance={1}
        saturation={1}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-tag">// Contact Us</p>
          <div className="divider" />
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Let&apos;s <span style={{ color: "var(--green)" }}>Build</span> Together
          </h2>
          <p className="text-white/50 mt-3 max-w-xl text-base leading-relaxed">
            Ready to start your next project? Tell us about your vision and we&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-3 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <input
                  {...register("name", { required: "Name is required" })}
                  className="form-field"
                  placeholder="Your Name"
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>
              <div>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                  })}
                  className="form-field"
                  placeholder="Email Address"
                  type="email"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div>
              <select
                {...register("service", { required: "Please select a service" })}
                className="form-field"
                defaultValue=""
              >
                <option value="" disabled>
                  Select a Service
                </option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>
              )}
            </div>

            <div>
              <textarea
                {...register("message", {
                  required: "Message is required",
                  minLength: { value: 20, message: "Please write at least 20 characters" },
                })}
                className="form-field resize-none"
                rows={6}
                placeholder="Tell us about your project..."
              />
              {errors.message && (
                <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-clip btn-primary self-start px-10 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div
              className="p-6 border"
              style={{ background: "var(--card)", borderColor: "rgba(76,255,76,0.15)" }}
            >
              <h3
                className="text-lg font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                Direct Contact
              </h3>
              <div className="flex flex-col gap-4">
                {contactInfo.map((c) => (
                  <div key={c.label}>
                    <p
                      className="text-xs uppercase tracking-widest mb-0.5"
                      style={{ color: "var(--green)", fontFamily: "var(--font-rajdhani)", fontWeight: 700 }}
                    >
                      {c.label}
                    </p>
                    <p className="text-white/70 text-sm">{c.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border border-white/5" style={{ background: "var(--card)" }}>
              <h3
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                We&apos;ve Worked With
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Startups", "Agencies", "E-Commerce", "Enterprises", "Non-profits", "SaaS"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 border"
                    style={{
                      color: "var(--green)",
                      borderColor: "rgba(76,255,76,0.2)",
                      fontFamily: "var(--font-rajdhani)",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
