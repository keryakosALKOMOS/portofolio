"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Award, Code, Smartphone } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import ScrollWatermark from "@/components/ScrollWatermark";

const CREDENTIAL_ASSETS = [
  { logo: "/portofolio/logos/AASTMT.png", bg: "bg-white", accent: "bg-[#2563EB] text-white" },
  { logo: "/portofolio/logos/ITI.jpg", bg: "bg-white", accent: "bg-[#FF5A36] text-white" },
  { logo: "/portofolio/logos/DEPI.png", bg: "bg-white", accent: "bg-[#C8FF3D] text-[#0B0F19]" },
  { logo: "/portofolio/micro/micro1-certificate.jpeg", bg: "bg-[#0B0F19]", accent: "bg-[#38BDF8] text-[#0B0F19]" },
];

export default function Experience() {
  const { t } = useLanguage();
  const [frontCard, setFrontCard] = useState(0);

  const icons = [Code, Smartphone, Activity];
  const cardAccents = [
    "border-s-[#2563EB]",
    "border-s-[#C8FF3D]",
    "border-s-[#FF5A36]",
  ];

  const credentials = t.education.items;

  return (
    <section
      id="experience"
      className="sheet-curve bg-[#0B0F19] text-[#F6F4EE] py-24 md:py-32 px-6 overflow-hidden z-40"
    >
      <ScrollWatermark
        text="JOURNEY · CREDENTIALS"
        light
        direction="left"
        className="absolute top-6 inset-x-0 text-[15vw] tracking-tight"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="mb-14">
          <span className="inline-block font-mono text-xs font-bold tracking-[0.22em] text-[#C8FF3D] mb-3">
            {t.experience.kicker}
          </span>
          <h2 className="text-4xl md:text-5xl font-black">
            {t.experience.title}{" "}
            <span className="text-[#C8FF3D]">{t.experience.subtitle}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Experience Column */}
          <div className="lg:col-span-6 space-y-5">
            {t.experience.items.map((exp, i) => {
              const Icon = icons[i] || Code;
              return (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`p-6 rounded-3xl bg-[#141B2D] border-2 border-white/15 border-s-8 ${cardAccents[i % cardAccents.length]} shadow-[6px_6px_0_rgba(37,99,235,0.45)] hover:-translate-y-1 transition-transform`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-[#C8FF3D] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white">{exp.role}</h3>
                        <p className="font-mono text-xs text-white/60">{exp.company}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/10 font-mono text-[11px] font-bold text-[#C8FF3D] shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed">{exp.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive 3D Stacked Credential Deck */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#C8FF3D] mb-6">
              <Award className="w-4 h-4" />
              <span>{t.experience.deckHint}</span>
            </div>

            <div
              className="relative w-full max-w-[360px] h-[360px] sm:h-[380px] mb-6"
              style={{ perspective: "1000px" }}
            >
              {credentials.map((item, idx) => {
                const offset = (idx - frontCard + credentials.length) % credentials.length;
                const isFront = offset === 0;
                const asset = CREDENTIAL_ASSETS[idx % CREDENTIAL_ASSETS.length];

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setFrontCard(idx)}
                    aria-label={item.title}
                    style={{
                      transform: isFront
                        ? "translate3d(0, 0, 40px) rotateY(0deg)"
                        : `translate3d(${offset * 18}px, ${offset * 10}px, ${-offset * 55}px) rotateY(-10deg)`,
                      zIndex: credentials.length - offset,
                      opacity: offset > 3 ? 0 : 1 - offset * 0.14,
                    }}
                    className="absolute inset-0 w-full h-full rounded-[28px] bg-[#F6F4EE] text-[#0B0F19] border-3 border-[#0B0F19] p-6 shadow-[0_24px_45px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out text-start flex flex-col justify-between cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className={`px-3 py-1 rounded-full font-mono text-xs font-black border border-[#0B0F19] ${asset.accent}`}>
                        {item.date}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#0B0F19]/45">
                        0{idx + 1} / 0{credentials.length}
                      </span>
                    </div>

                    <div className={`w-full h-36 rounded-2xl ${asset.bg} border-2 border-[#0B0F19]/15 p-3 flex items-center justify-center overflow-hidden my-3`}>
                      <img
                        src={asset.logo}
                        alt={item.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-black leading-snug text-[#0B0F19] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#0B0F19]/70 line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Credential Selector Pills */}
            <div className="flex flex-wrap justify-center gap-2">
              {credentials.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setFrontCard(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    frontCard === idx
                      ? "bg-[#C8FF3D] text-[#0B0F19] border-[#C8FF3D]"
                      : "bg-white/5 text-white/75 border-white/15 hover:bg-white/15"
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
