"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Code2, Server, Smartphone, Cpu, Monitor } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import ScrollWatermark from "@/components/ScrollWatermark";

function CountUpStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.35,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="p-4 rounded-2xl bg-[#141B2D] border border-white/15 shadow-[4px_4px_0_#2563EB]"
    >
      <div className="font-display text-2xl sm:text-3xl font-black text-[#C8FF3D]">
        {display.toLocaleString("en-US")}
        {suffix}
      </div>
      <div className="text-xs font-bold text-white/70 mt-0.5">{label}</div>
    </div>
  );
}

function TiltCapabilityCard({
  index,
  title,
  desc,
  Icon,
}: {
  index: number;
  title: string;
  desc: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const accents = [
    "bg-[#2563EB] text-white",
    "bg-[#C8FF3D] text-[#0B0F19]",
    "bg-[#FF5A36] text-white",
    "bg-[#38BDF8] text-[#0B0F19]",
    "bg-[#A78BFA] text-[#0B0F19]",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="relative p-6 rounded-3xl bg-[#141B2D] border-2 border-white/15 shadow-[6px_6px_0_#2563EB] transition-transform duration-150 ease-out hover:border-[#C8FF3D]/60 overflow-hidden"
    >
      {/* Dynamic Specular Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(200, 255, 61, 0.14), transparent 70%)`,
        }}
      />

      <div className="flex items-center justify-between mb-4 relative z-10" style={{ transform: "translateZ(24px)" }}>
        <span className={`px-3 py-1 rounded-full font-mono text-xs font-black ${accents[index % accents.length]}`}>
          0{index + 1}
        </span>
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#C8FF3D]">
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <h3 className="text-xl font-black text-white mb-2 relative z-10" style={{ transform: "translateZ(18px)" }}>
        {title}
      </h3>
      <p className="text-sm text-white/70 leading-relaxed relative z-10">{desc}</p>
    </motion.div>
  );
}

export default function About() {
  const { t } = useLanguage();
  const icons = [Code2, Smartphone, Monitor, Server, Cpu];

  return (
    <section
      id="about"
      className="sheet-curve bg-[#0B0F19] text-[#F6F4EE] py-24 md:py-32 px-6 overflow-hidden z-10"
    >
      <ScrollWatermark
        text="ABOUT · CAPABILITIES"
        light
        direction="right"
        className="absolute top-6 inset-x-0 text-[15vw] tracking-tight"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Intro + Animated Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <span className="inline-block font-mono text-xs font-bold tracking-[0.22em] text-[#C8FF3D] mb-3">
              {t.about.kicker}
            </span>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              {t.about.title}{" "}
              <span className="text-[#C8FF3D] underline decoration-[#2563EB] decoration-4 underline-offset-8">
                {t.about.subtitle}
              </span>
            </h2>
            <div className="space-y-4 text-base md:text-lg text-white/75 leading-relaxed mb-8">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            {/* 4 Animated Counter Cards */}
            <div className="grid grid-cols-2 gap-3.5">
              {t.about.stats.map((stat) => (
                <CountUpStat
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </motion.div>

          {/* 3D Tilt Capability Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {t.about.cards.map((card, i) => (
              <div key={card.title} className={i === 4 ? "sm:col-span-2" : ""}>
                <TiltCapabilityCard
                  index={i}
                  title={card.title}
                  desc={card.desc}
                  Icon={icons[i] || Code2}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
