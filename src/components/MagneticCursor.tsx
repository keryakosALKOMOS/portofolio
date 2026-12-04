"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.3 });
  const smoothY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const onMove = (e: MouseEvent) => {
      setEnabled(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest("a, button, [role='button'], input"));
      setHovering(interactive);
    };

    const onLeave = () => setEnabled(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale: hovering ? 1.85 : 1,
        borderColor: hovering ? "#C8FF3D" : "#2563EB",
        backgroundColor: hovering ? "rgba(200, 255, 61, 0.14)" : "rgba(37, 99, 235, 0.06)",
      }}
      transition={{ duration: 0.16 }}
      className="fixed top-0 left-0 w-7 h-7 rounded-full border-2 pointer-events-none z-[90] hidden lg:block mix-blend-difference"
    />
  );
}
