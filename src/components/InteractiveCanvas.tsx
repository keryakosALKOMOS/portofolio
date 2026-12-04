"use client";

import { useEffect, useRef } from "react";

export default function InteractiveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let mouseX = -999;
    let mouseY = -999;
    let visible = !document.hidden;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onVisibilityChange = () => {
      visible = !document.hidden;
      if (visible && !reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const gap = 36;
      const radius = 140;

      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const dist = Math.hypot(x - mouseX, y - mouseY);
          const influence = dist < radius ? 1 - dist / radius : 0;

          if (influence > 0.05) {
            ctx.fillStyle = `rgba(37, 99, 235, ${0.28 + influence * 0.62})`;
          } else {
            ctx.fillStyle = "rgba(11, 15, 25, 0.12)";
          }

          const size = 2.5 + influence * 6.5;
          const lift = influence > 0 ? -influence * 5 : 0;
          ctx.fillRect(x - size / 2, y - size / 2 + lift, size, size);
        }
      }

      if (visible && !reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-75"
    />
  );
}
