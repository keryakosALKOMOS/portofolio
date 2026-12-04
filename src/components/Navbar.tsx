"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Command, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/CommandPalette";

const SECTION_IDS = ["hero", "about", "projects", "skills", "experience", "devops", "contact"] as const;

export default function Navbar() {
  const { t, language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const navItems = [
    { id: "hero", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "skills", label: t.nav.skills },
    { id: "experience", label: t.nav.experience },
    { id: "devops", label: t.nav.devops },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.25, rootMargin: "-15% 0px -35% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#C8FF3D] to-[#FF5A36] origin-left z-[60] pointer-events-none"
      />

      {/* Desktop Floating Pill Navbar */}
      <nav
        aria-label="Primary navigation"
        className={`hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 items-center gap-1 px-2.5 py-2 rounded-full border-2 border-[#0B0F19] transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F4EE]/92 backdrop-blur-md shadow-[0_8px_0_#0B0F19,0_16px_30px_rgba(11,15,25,0.16)]"
            : "bg-[#FFFFFF]/88 backdrop-blur-sm shadow-[0_5px_0_#0B0F19]"
        }`}
      >
        <span className="px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#2563EB] select-none">
          KA.DEV
        </span>

        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative px-3.5 py-1.5 rounded-full text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                isActive ? "text-white" : "text-[#0B0F19] hover:bg-[#E8EEFB]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#2563EB] shadow-[0_3px_0_#0B0F19] z-0"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}

        <div className="w-[2px] h-5 bg-[#0B0F19]/15 mx-1" />

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
          aria-label="Open command palette"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#0B0F19] text-[#F6F4EE] text-xs font-mono font-bold hover:bg-[#2563EB] transition-colors cursor-pointer"
        >
          <Command className="w-3 h-3 text-[#C8FF3D]" />
          <span>K</span>
        </button>

        <button
          onClick={toggleLanguage}
          aria-label="Toggle language"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C8FF3D] text-[#0B0F19] border border-[#0B0F19] text-xs font-black hover:scale-105 transition-transform cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5" />
          {language === "en" ? "AR" : "EN"}
        </button>
      </nav>

      {/* Mobile Floating Controls */}
      <div className="md:hidden fixed top-4 inset-x-4 z-50 flex items-center justify-between pointer-events-none">
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="pointer-events-auto w-12 h-12 rounded-full bg-[#2563EB] text-white border-2 border-[#0B0F19] shadow-[0_4px_0_#0B0F19] flex items-center justify-center cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <button
          onClick={toggleLanguage}
          aria-label="Toggle language"
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 h-11 rounded-full bg-[#C8FF3D] text-[#0B0F19] border-2 border-[#0B0F19] shadow-[0_4px_0_#0B0F19] font-black text-xs cursor-pointer"
        >
          <Globe className="w-4 h-4" />
          {language === "en" ? "عربي" : "EN"}
        </button>
      </div>

      {/* Mobile Fullscreen Radial Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-[#2563EB] flex flex-col items-center justify-center gap-4 transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          clipPath: mobileOpen ? "circle(150% at 36px 36px)" : "circle(0px at 36px 36px)",
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`text-3xl font-black px-6 py-2 rounded-full transition-colors cursor-pointer ${
              active === item.id ? "bg-[#C8FF3D] text-[#0B0F19]" : "text-white hover:text-[#C8FF3D]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </>
  );
}
