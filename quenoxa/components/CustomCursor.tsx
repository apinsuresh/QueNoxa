"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorType, setCursorType] = useState<"default" | "pointer" | "text">("default");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      if (!target) return;

      // Check for text inputs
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

      // Check for clickable elements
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

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] flex items-center justify-center"
        style={{
          // Adjust offset so the active point of the cursor aligns with the mouse
          x: cursorType === "default" ? mousePosition.x - 1 : mousePosition.x - 12,
          y: cursorType === "default" ? mousePosition.y - 1 : mousePosition.y - 12,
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
            style={{ filter: "drop-shadow(0 0 6px rgba(124, 255, 0, 0.8))" }}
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
            width="28" 
            height="28" 
            viewBox="0 0 24 24" 
            fill="var(--green)" 
            stroke="var(--black)" 
            strokeWidth="1.5" 
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 8px rgba(124, 255, 0, 0.9))" }}
          >
            <path d="M10 11V3c0-1.1.9-2 2-2s2 .9 2 2v7.5M14 9.5h1c1.1 0 2 .9 2 2v1.5M17 11.5h1c1.1 0 2 .9 2 2V17c0 3.3-2.7 6-6 6h-2c-2.8 0-5.5-1.7-6.8-4.3l-2.4-4.8c-.5-1-.2-2.3.8-2.8s2.3-.2 2.8.8l1.6 3.1V9c0-1.1.9-2 2-2s2 .9 2 2v2"/>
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
            style={{ filter: "drop-shadow(0 0 6px rgba(124, 255, 0, 0.8))" }}
          >
            <path d="M12 4v16 M8 4h8 M8 20h8"/>
          </svg>
        )}
      </motion.div>
    </>
  );
}
