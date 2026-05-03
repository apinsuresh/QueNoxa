"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "pointer" | "text">("default");
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement;
      if (!target) return;

      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable ||
        target.closest("input") ||
        target.closest("textarea")
      ) {
        setCursorType("text");
        return;
      }

      const isClickable = 
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("hover-target") ||
        window.getComputedStyle(target).cursor === "pointer";

      if (isClickable) {
        setCursorType("pointer");
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[10000] flex items-center justify-center"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: cursorType === "default" ? -1 : cursorType === "pointer" ? -16 : -12,
        translateY: cursorType === "default" ? -1 : cursorType === "pointer" ? -16 : -12,
      }}
      animate={{
        scale: cursorType === "pointer" ? 1.1 : 1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {cursorType === "default" && (
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
        >
          <path 
            d="M1 1L13 12L7.5 12.5L11 18.5L9 19.5L5 13.5L1 17.5V1Z" 
            fill="var(--green)" 
            stroke="var(--black)" 
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {cursorType === "pointer" && (
        <svg 
          width="32" 
          height="32" 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="16" cy="16" r="14" stroke="var(--green)" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="3" fill="var(--green)" />
        </svg>
      )}

      {cursorType === "text" && (
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="var(--green)" 
          strokeWidth="2" 
          strokeLinecap="round"
        >
          <path d="M12 4v16 M8 4h8 M8 20h8"/>
        </svg>
      )}
    </motion.div>
  );
}

