"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import ScrollWatermark from "@/components/ScrollWatermark";

const CLOUD_HIGHLIGHTS = [
  { name: "Next.js", tag: "WEB", z: 42, bg: "bg-[#0B0F19] text-white" },
  { name: "React", tag: "UI", z: 18, bg: "bg-white text-[#0B0F19]" },
  { name: "TypeScript", tag: "LANG", z: 54, bg: "bg-[#2563EB] text-white" },
  { name: "Flutter", tag: "MOBILE", z: 32, bg: "bg-[#C8FF3D] text-[#0B0F19]" },
  { name: "Node.js", tag: "API", z: 24, bg: "bg-white text-[#0B0F19]" },
  { name: "PostgreSQL", tag: "DB", z: 48, bg: "bg-[#E8EEFB] text-[#0B0F19]" },
  { name: "Docker", tag: "OPS", z: 36, bg: "bg-[#2563EB] text-white" },
  { name: "Kubernetes", tag: "CLUSTER", z: 60, bg: "bg-[#0B0F19] text-[#C8FF3D]" },
  { name: "AWS", tag: "CLOUD", z: 20, bg: "bg-white text-[#0B0F19]" },
  { name: "Tailwind", tag: "CSS", z: 40, bg: "bg-[#C8FF3D] text-[#0B0F19]" },
  { name: "Firebase", tag: "RTDB", z: 14, bg: "bg-[#FF5A36] text-white" },
  { name: "Prometheus", tag: "METRICS", z: 46, bg: "bg-white text-[#0B0F19]" },
  { name: "Grafana", tag: "OBS", z: 28, bg: "bg-[#0B0F19] text-white" },
  { name: "GitHub Actions", tag: "CI/CD", z: 34, bg: "bg-[#E8EEFB] text-[#0B0F19]" },
];

export default function Skills() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<number>(-1);
  const cloudRef = useRef<HTMLDivElement>(null);

  const handleCloudMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!cloudRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cloudRef.current.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
  };

  const resetCloud = () => {
    if (cloudRef.current) {
      cloudRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  const visibleCategories =
    selectedCategory === -1
      ? t.skills.categories
      : [t.skills.categories[selectedCategory]].filter(Boolean);

  return (
    <section
      id="skills"
      className="sheet-curve bg-[#F6F4EE] text-[#0B0F19] py-24 md:py-32 px-6 overflow-hidden z-30"
    >
      <ScrollWatermark
        text="TECH ARSENAL · STACK"
        direction="right"
        className="absolute top-6 inset-x-0 text-[16vw] tracking-tight"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block font-mono text-xs font-bold tracking-[0.22em] text-[#2563EB] mb-3">
            {t.skills.kicker}
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            {t.skills.title}{" "}
            <span className="px-3 py-0.5 bg-[#C8FF3D] border-2 border-[#0B0F19] rounded-xl shadow-[4px_4px_0_#0B0F19] inline-block">
              {t.skills.subtitle}
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#0B0F19]/70">{t.skills.desc}</p>
        </div>

        {/* Interactive 3D Depth Tech Cloud */}
        <div
          onMouseMove={handleCloudMove}
          onMouseLeave={resetCloud}
          className="mb-14 py-6"
          style={{ perspective: "1100px" }}
        >
          <div
            ref={cloudRef}
            className="flex flex-wrap justify-center gap-3.5 md:gap-4 transition-transform duration-200 ease-out"
            style={{ transformStyle: "preserve-3d" }}
          >
            {CLOUD_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.name}
                style={{
                  transform: `translateZ(${item.z}px)`,
                  animationDelay: `${-(idx % 6) * 0.85}s`,
                }}
                className={`float-gentle group relative px-4 py-3 rounded-2xl border-2 border-[#0B0F19] shadow-[4px_4px_0_#0B0F19] hover:-translate-y-1.5 hover:shadow-[7px_7px_0_#2563EB] transition-all cursor-default ${item.bg}`}
              >
                <span className="block font-mono text-[10px] font-bold opacity-65 mb-0.5">
                  {item.tag}
                </span>
                <span className="font-display font-bold text-sm md:text-base">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          <button
            onClick={() => setSelectedCategory(-1)}
            className={`px-4 py-2 rounded-full text-sm font-bold border-2 border-[#0B0F19] transition-all cursor-pointer ${
              selectedCategory === -1
                ? "bg-[#0B0F19] text-[#C8FF3D] shadow-[3px_3px_0_#2563EB]"
                : "bg-white text-[#0B0F19] hover:bg-[#E8EEFB]"
            }`}
          >
            {t.skills.allTab}
          </button>
          {t.skills.categories.map((cat, idx) => (
            <button
              key={cat.title}
              onClick={() => setSelectedCategory(idx)}
              className={`px-4 py-2 rounded-full text-sm font-bold border-2 border-[#0B0F19] transition-all cursor-pointer ${
                selectedCategory === idx
                  ? "bg-[#2563EB] text-white shadow-[3px_3px_0_#0B0F19]"
                  : "bg-white text-[#0B0F19] hover:bg-[#E8EEFB]"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Structured Skill Cards */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? "max-w-2xl mx-auto grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleCategories.map((category) => (
            <motion.div
              key={category.title}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-3xl bg-white border-2 border-[#0B0F19] shadow-[6px_6px_0_#0B0F19]"
            >
              <h3 className="text-lg font-black text-[#0B0F19] mb-4 flex items-center justify-between">
                <span>{category.title}</span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#E8EEFB] text-[#2563EB] border border-[#2563EB]/30">
                  {category.skills.length}
                </span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-xl bg-[#F6F4EE] border border-[#0B0F19]/20 text-xs font-bold text-[#0B0F19] hover:bg-[#C8FF3D] hover:border-[#0B0F19] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
