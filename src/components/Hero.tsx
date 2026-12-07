"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download, Mail, Smartphone, Terminal } from "lucide-react";
import {
  GithubIcon as Github,
  LinkedinIcon as Linkedin,
  FacebookIcon as Facebook,
  InstagramIcon as Instagram,
} from "@/components/Icons";
import { useLanguage } from "@/i18n/LanguageContext";
import ScrollWatermark from "@/components/ScrollWatermark";

const FLOATING_BADGES = [
  { label: "Next.js", tag: "WEB", x: "5%", y: "18%", depth: 36, delay: "0s", accent: "bg-[#C8FF3D] text-[#0B0F19]" },
  { label: "Flutter", tag: "APP", x: "83%", y: "15%", depth: 50, delay: "-1.8s", accent: "bg-[#2563EB] text-white" },
  { label: "Docker", tag: "OPS", x: "3%", y: "76%", depth: 28, delay: "-3.1s", accent: "bg-[#0B0F19] text-[#C8FF3D]" },
  { label: "K8s", tag: "CLOUD", x: "89%", y: "80%", depth: 44, delay: "-2.4s", accent: "bg-[#FF5A36] text-white" },
];

export default function Hero() {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const badgesY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const handleMove = (e: MouseEvent) => {
      if (!stageRef.current) return;
      const mx = (e.clientX / window.innerWidth - 0.5) * 2;
      const my = (e.clientY / window.innerHeight - 0.5) * 2;
      stageRef.current.style.setProperty("--mx", mx.toFixed(3));
      stageRef.current.style.setProperty("--my", my.toFixed(3));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={stageRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 px-6 overflow-hidden bg-[#F6F4EE]/85"
      style={{ perspective: "1300px" }}
    >
      {/* Dual Moving Outlined Watermarks */}
      <ScrollWatermark
        text="FULLSTACK · FLUTTER · DEVOPS"
        direction="right"
        className="absolute inset-x-0 top-24 text-[10vw] md:text-[7vw] tracking-tight opacity-60 z-0"
      />
      <ScrollWatermark
        text="ENGINEER"
        direction="left"
        className="absolute inset-x-0 bottom-6 text-[19vw] md:text-[15vw] tracking-tighter z-0"
      />

      {/* Floating 3D Parallax Stack Chips (desktop) */}
      <motion.div
        style={{ y: badgesY }}
        className="hidden lg:block absolute inset-0 pointer-events-none z-10"
      >
        {FLOATING_BADGES.map((badge, i) => (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.1, type: "spring", stiffness: 220 }}
            className="absolute transition-transform duration-150 ease-out"
            style={{
              left: badge.x,
              top: badge.y,
              transform: `translate3d(calc(var(--mx, 0) * ${badge.depth}px), calc(var(--my, 0) * ${badge.depth}px), 0)`,
            }}
          >
            <div
              className="float-gentle px-4 py-3 rounded-2xl bg-white border-2 border-[#0B0F19] shadow-[6px_6px_0_#0B0F19] flex items-center gap-2.5"
              style={{ animationDelay: badge.delay }}
            >
              <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold ${badge.accent}`}>
                {badge.tag}
              </span>
              <span className="font-display font-bold text-sm text-[#0B0F19]">{badge.label}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="container mx-auto max-w-6xl relative z-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left / Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 240 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0B0F19] text-[#F6F4EE] text-xs font-bold tracking-wide mb-6 shadow-[4px_4px_0_#2563EB]"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF3D] animate-pulse" />
              <span>{t.hero.availableForWork}</span>
              <span className="text-white/40">|</span>
              <span className="font-mono text-[#C8FF3D]">{t.hero.statusTag}</span>
            </motion.div>

            <p className="font-mono text-sm sm:text-base font-bold text-[#2563EB] tracking-wide mb-2">
              {t.hero.hi}
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] text-[#0B0F19] mb-4">
              <span className="underline decoration-[#2563EB] decoration-4 underline-offset-8">
                {t.hero.name}
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-[1.35] text-[#0B0F19]/90 mb-5">
              {t.hero.headlineLead}{" "}
              <motion.span
                initial={{ rotate: -4, scale: 0.9 }}
                animate={{ rotate: -1, scale: 1 }}
                transition={{ delay: 0.25, type: "spring", stiffness: 240 }}
                whileHover={{ rotate: 1, scale: 1.04 }}
                className="inline-block px-3 py-0.5 bg-[#C8FF3D] border-2 border-[#0B0F19] rounded-xl shadow-[4px_4px_0_#0B0F19]"
              >
                {t.hero.headlineHighlight}
              </motion.span>{" "}
              {t.hero.headlineTail}
            </h2>

            <p className="font-mono text-sm sm:text-base font-bold text-[#0B0F19]/80 mb-3">
              {t.hero.roles}
            </p>

            <p className="text-base sm:text-lg text-[#0B0F19]/70 max-w-xl mb-8 leading-relaxed">
              {t.hero.quote}
            </p>

            {/* Tactile CTA Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-9">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToProjects}
                className="tactile-btn tactile-btn-primary px-7 py-3.5 text-base"
              >
                {t.hero.viewProjects}
                <ArrowDownRight className="w-5 h-5 rtl:rotate-90" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="/portofolio/cv/Keryakos_Alkis_FullStack_CV.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn tactile-btn-light px-6 py-3.5 text-sm sm:text-base"
              >
                <Download className="w-4 h-4" />
                {t.hero.downloadFullstackCV}
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="/portofolio/cv/Keryakos_Alkis_Flutter_CV.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn tactile-btn-lime px-6 py-3.5 text-sm sm:text-base"
              >
                <Download className="w-4 h-4" />
                {t.hero.downloadFlutterCV}
              </motion.a>
            </div>

            {/* Social Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/in/keryakos-alkis/", label: "LinkedIn" },
                { icon: Github, href: "https://github.com/keryakosALKOMOS", label: "GitHub" },
                { icon: Mail, href: "mailto:kerooegypt2030@gmail.com", label: "Email" },
                { icon: Smartphone, href: "https://wa.me/201272964356", label: "WhatsApp" },
                { icon: Facebook, href: "https://www.facebook.com/profile.php?id=100005073047721", label: "Facebook" },
                { icon: Instagram, href: "https://www.instagram.com/kero._._alkomos/", label: "Instagram" },
              ].map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.05 }}
                  whileHover={{ y: -4, rotate: -6 }}
                  className="w-11 h-11 rounded-full bg-white border-2 border-[#0B0F19] shadow-[3px_3px_0_#0B0F19] flex items-center justify-center text-[#0B0F19] hover:bg-[#2563EB] hover:text-white transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right / Architectural Portrait + Floating Preview Window */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              className="relative w-[280px] sm:w-[330px] pb-10 transition-transform duration-150 ease-out"
              style={{
                transform:
                  "rotateX(calc(var(--my, 0) * -6deg)) rotateY(calc(var(--mx, 0) * 8deg))",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Spinning Dashed Orbit Halo */}
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute -inset-6 rounded-full border-2 border-dashed border-[#2563EB]/35 pointer-events-none"
              />

              {/* Decorative Back Accent Card */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[160px] rounded-b-[32px] bg-[#2563EB] border-2 border-[#0B0F19]"
              />

              {/* Arched Portrait Frame */}
              <div className="relative aspect-[4/5] rounded-t-[160px] rounded-b-[28px] overflow-hidden border-4 border-[#0B0F19] bg-[#0B0F19] shadow-[0_24px_50px_rgba(11,15,25,0.22)]">
                <img
                  src="/portofolio/profile/profile.jpg"
                  alt="Keryakos Alkis Felopater"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Overlapping Tilted Mini Browser Preview */}
              <motion.a
                href="#projects"
                whileHover={{ rotate: 0, scale: 1.06, y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="block absolute -bottom-2 -end-4 sm:-end-10 w-[205px] rounded-2xl bg-white border-2 border-[#0B0F19] shadow-[8px_8px_0_#0B0F19] overflow-hidden -rotate-3"
              >
                <div className="h-6 bg-[#0B0F19] px-2.5 flex items-center justify-between">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#FF5A36]" />
                    <span className="w-2 h-2 rounded-full bg-[#C8FF3D]" />
                    <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  </div>
                  <span className="font-mono text-[9px] text-white/80 flex items-center gap-1">
                    <Terminal className="w-2.5 h-2.5 text-[#C8FF3D]" />
                    {t.hero.featuredLabel}
                  </span>
                </div>
                <img
                  src="/portofolio/projects/al-mustashar/01-dashboard.png"
                  alt="Al-Mustashar Wood ERP preview"
                  className="w-full h-24 object-cover object-top"
                />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
