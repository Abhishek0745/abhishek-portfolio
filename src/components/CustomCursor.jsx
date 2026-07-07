import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Position of mouse
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring animations for a smooth lag-following effect
  const springConfig = { damping: 40, stiffness: 250, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if device supports touch
    const checkTouch = () => {
      setIsTouchDevice(
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window
      );
    };

    checkTouch();

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - 16); // offset half of width (32px / 2)
      mouseY.set(e.clientY - 16);
    };

    const handleMouseOverInteractive = (e) => {
      // If hover over buttons, links, clickable items, expand cursor
      const target = e.target;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("clickable")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    if (!isTouchDevice) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseover", handleMouseOverInteractive);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOverInteractive);
    };
  }, [isTouchDevice, mouseX, mouseY]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Outer ambient glow */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: isHovered ? 2.2 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-50 border border-cyanAccent/40 bg-cyanAccent/10 backdrop-blur-[1px]"
      />
      {/* Dynamic trailing light blob in background */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-40%",
          translateY: "-40%",
        }}
        className="fixed top-0 left-0 w-64 h-64 rounded-full pointer-events-none -z-10 bg-radial-gradient opacity-15 filter blur-[60px]"
        animate={{
          background: isHovered
            ? "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(0, 0, 0, 0) 70%)"
            : "radial-gradient(circle, rgba(6, 182, 212, 0.35) 0%, rgba(0, 0, 0, 0) 70%)",
        }}
      />
    </>
  );
};

export default CustomCursor;
