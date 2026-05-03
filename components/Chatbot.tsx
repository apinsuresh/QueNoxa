"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  sender: "bot" | "user";
  text?: string;
  isTyping?: boolean;
};

type QuickReply = {
  label: string;
  action: string;
};

const initialReplies: QuickReply[] = [
  { label: "🌐 Website Development", action: "web" },
  { label: "📱 Mobile App", action: "mobile" },
  { label: "🎨 UI/UX Design", action: "design" },
  { label: "⚙️ SaaS Product", action: "saas" },
  { label: "💼 Consulting", action: "consulting" },
  { label: "💰 View Pricing", action: "pricing" },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "Hi! 👋 I’m the Quenoxa Assistant. How can I help you today?",
    },
  ]);
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>(initialReplies);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, quickReplies, isOpen]);

  const handleSend = (text: string, action?: string) => {
    if (!text.trim()) return;

    if (action === "email") {
      window.location.href = "mailto:quenoxa.official@gmail.com";
      return;
    }
    if (action === "whatsapp") {
      window.open("https://wa.me/916369480281", "_blank");
      return;
    }

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setQuickReplies([]);

    // Add typing indicator
    const typingId = (Date.now() + 1).toString();
    setMessages((prev) => [...prev, { id: typingId, sender: "bot", isTyping: true }]);

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => prev.filter((m) => m.id !== typingId));

      let botResponse = "I can definitely help with that! Let's connect you with our team.\n\nCONTACT ON:\nquenoxa.official@gmail.com\n+91 63694 80281";
      let newReplies: QuickReply[] = [
        { label: "Back to Menu", action: "start" },
        { label: "Ask Something Else", action: "start" },
      ];

      if (action === "web") {
        botResponse = "We build fast, responsive, and modern websites tailored to your business.";
        newReplies = [
          { label: "Business Website", action: "web_details" },
          { label: "E-commerce Website", action: "web_details" },
          { label: "Custom Website", action: "web_details" },
        ];
      } else if (action === "web_details") {
        botResponse = "Includes SEO basics, responsive design, and fast performance.";
        newReplies = [
          { label: "Get Pricing", action: "pricing" },
          { label: "Contact Team", action: "contact" },
          { label: "Back to Menu", action: "start" },
        ];
      } else if (action === "mobile") {
        botResponse = "We develop Android & iOS apps with high performance.";
        newReplies = [
          { label: "Android", action: "mobile_details" },
          { label: "iOS", action: "mobile_details" },
          { label: "Cross-platform", action: "mobile_details" },
        ];
      } else if (action === "design") {
        botResponse = "We create modern and user-friendly designs.";
        newReplies = [
          { label: "App Design", action: "design_details" },
          { label: "Website Design", action: "design_details" },
          { label: "UX Audit", action: "design_details" },
        ];
      } else if (action === "saas") {
        botResponse = "We build scalable SaaS platforms.";
        newReplies = [
          { label: "MVP Development", action: "saas_details" },
          { label: "Dashboard Systems", action: "saas_details" },
          { label: "Custom SaaS", action: "saas_details" },
        ];
      } else if (action === "consulting") {
        botResponse = "We provide expert guidance for your project.";
        newReplies = [
          { label: "Project Idea", action: "consulting_details" },
          { label: "Scaling", action: "consulting_details" },
          { label: "Tech Stack Help", action: "consulting_details" },
        ];
      } else if (action === "mobile_details" || action === "design_details" || action === "saas_details" || action === "consulting_details") {
        botResponse = "Awesome choice! Would you like to check pricing or contact our team?";
        newReplies = [
          { label: "Get Pricing", action: "pricing" },
          { label: "Contact Team", action: "contact" },
          { label: "Back to Menu", action: "start" },
        ];
      } else if (action === "pricing") {
        botResponse = "Pricing depends on complexity. Approx range:\nWebsite: ₹10K–₹50K\nApp: ₹25K–₹1L+\nUI/UX: ₹5K–₹30K\nSaaS: Custom";
        newReplies = [
          { label: "Contact for Quote", action: "contact" },
          { label: "Send Requirements", action: "contact" },
          { label: "Back to Menu", action: "start" },
        ];
      } else if (action === "contact") {
        botResponse = "Let’s connect 🚀\n\nEmail: quenoxa.official@gmail.com\nPhone: +91 63694 80281";
        newReplies = [
          { label: "Email Now", action: "email" },
          { label: "WhatsApp", action: "whatsapp" },
          { label: "Back to Menu", action: "start" },
        ];
      } else if (action === "start") {
        botResponse = "Hi! 👋 I’m the Quenoxa Assistant. How can I help you today?";
        newReplies = initialReplies;
      }

      setMessages((prev) => [...prev, { id: (Date.now() + 2).toString(), sender: "bot", text: botResponse }]);
      setQuickReplies(newReplies);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" style={{ fontFamily: "var(--font-exo2)" }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="mb-4 overflow-hidden flex flex-col"
            style={{
              width: "380px",
              height: "580px",
              borderRadius: "20px",
              backgroundColor: "#121A12",
              boxShadow: "0 10px 40px rgba(57, 255, 20, 0.15), 0 0 0 1px rgba(57, 255, 20, 0.1)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ backgroundColor: "#0A0F0A", borderBottom: "1px solid rgba(57,255,20,0.1)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center relative"
                  style={{ backgroundColor: "#39FF14" }}
                >
                  <span className="text-black text-lg">✨</span>
                  <div
                    className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0A0F0A]"
                    style={{ backgroundColor: "#39FF14" }}
                  />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm" style={{ fontFamily: "var(--font-rajdhani)" }}>
                    Quenoxa Assistant
                  </h3>
                  <p className="text-xs text-white/50 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#39FF14", boxShadow: "0 0 5px #39FF14" }} />
                    Online now
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none" }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "bot" ? (
                    <div className="flex gap-2 max-w-[85%]">
                      <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mt-1" style={{ backgroundColor: "#39FF14" }}>
                         <span className="text-black text-[10px]">✨</span>
                      </div>
                      <div
                        className="p-3 text-sm rounded-2xl rounded-tl-sm text-gray-200 whitespace-pre-wrap"
                        style={{ backgroundColor: "#1A241A", border: "1px solid rgba(255,255,255,0.05)" }}
                      >
                        {msg.isTyping ? (
                          <div className="flex gap-1 items-center h-5 px-1">
                            <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-white/50" />
                            <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-white/50" />
                            <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-white/50" />
                          </div>
                        ) : (
                          msg.text
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      className="p-3 text-sm rounded-2xl rounded-tr-sm text-black font-medium max-w-[85%] whitespace-pre-wrap"
                      style={{
                        background: "linear-gradient(135deg, #39FF14, #2bbd0f)",
                      }}
                    >
                      {msg.text}
                    </div>
                  )}
                </div>
              ))}

              {quickReplies.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {quickReplies.map((qr) => (
                    <button
                      key={qr.label}
                      onClick={() => handleSend(qr.label, qr.action)}
                      className="text-xs px-3 py-1.5 rounded-full transition-all hover:bg-[rgba(57,255,20,0.1)]"
                      style={{
                        backgroundColor: "rgba(57, 255, 20, 0.05)",
                        border: "1px solid rgba(57, 255, 20, 0.3)",
                        color: "#39FF14",
                      }}
                    >
                      {qr.label}
                    </button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-4" style={{ backgroundColor: "#0A0F0A", borderTop: "1px solid rgba(57,255,20,0.1)" }}>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSend(inputValue);
                  }}
                  placeholder="Ask about services, pricing..."
                  className="w-full bg-[#121A12] text-white text-sm rounded-full pl-4 pr-12 py-3 outline-none focus:border-[#39FF14]"
                  style={{ border: "1px solid rgba(255,255,255,0.1)", transition: "border-color 0.2s" }}
                />
                <button
                  onClick={() => handleSend(inputValue)}
                  className="absolute right-2 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105"
                  style={{ backgroundColor: "#39FF14" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{
          backgroundColor: "#39FF14",
          boxShadow: "0 0 20px rgba(57, 255, 20, 0.4)",
        }}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </motion.button>
    </div>
  );
}
