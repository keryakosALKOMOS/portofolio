"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface ScrollWatermarkProps {
  text: string;
  light?: boolean;
  direction?: "left" | "right";
  className?: string;
}

export default function ScrollWatermark({
  text,
  light = false,
  direction = "left",
  className = "",
}: ScrollWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  const range = direction === "left" ? ["14%", "-14%"] : ["-14%", "14%"];
  const x = useTransform(smoothProgress, [0, 1], range);

  return (
    <div
      ref={ref}
      dir="ltr"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <motion.div
        style={{ x }}
        className={`watermark-text whitespace-nowrap ${
          light ? "watermark-text-light" : ""
        }`}
      >
        {text} &nbsp; {text}
      </motion.div>
    </div>
  );
}
