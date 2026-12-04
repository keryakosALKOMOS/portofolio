"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, Copy, Mail, MapPin, Smartphone } from "lucide-react";
import {
  GithubIcon as Github,
  LinkedinIcon as Linkedin,
  FacebookIcon as Facebook,
  InstagramIcon as Instagram,
} from "@/components/Icons";
import { useLanguage } from "@/i18n/LanguageContext";
import ScrollWatermark from "@/components/ScrollWatermark";

const FLOATING_CHIPS = [
  { text: "Next.js", top: "16%", left: "7%", delay: "0s" },
  { text: "Flutter", top: "20%", right: "8%", delay: "-1.5s" },
  { text: "Docker", bottom: "20%", left: "10%", delay: "-2.5s" },
  { text: "Kubernetes", bottom: "18%", right: "9%", delay: "-3.4s" },
];

export default function Footer() {
  const { t, language } = useLanguage();
  const [selectedScope, setSelectedScope] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const ctaRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end end"],
  });
  const chipsY = useTransform(scrollYProgress, [0, 1], [50, -30]);

  const activeScopeLabel = t.cta.scopes[selectedScope] || t.cta.scopes[0];
  const whatsappText = encodeURIComponent(
    language === "ar"
      ? `أهلاً كيرياكوس، مهتم نشتغل مع بعض على مشروع: ${activeScopeLabel}`
      : `Hi Keryakos, I'd love to collaborate on a ${activeScopeLabel} project.`
  );
  const whatsappUrl = `https://wa.me/201272964356?text=${whatsappText}`;

  const copyEmail = () => {
    navigator.clipboard?.writeText("kerooegypt2030@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/keryakos-alkis/", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/keryakosALKOMOS", label: "GitHub" },
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=100005073047721", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/kero._._alkomos/", label: "Instagram" },
    { icon: Mail, href: "mailto:kerooegypt2030@gmail.com", label: "Email" },
  ];

  return (
    <>
      {/* Bold Finale CTA Sheet */}
      <section
        ref={ctaRef}
        id="contact"
        className="sheet-curve bg-[#2563EB] text-white py-28 md:py-36 px-6 overflow-hidden relative z-[60]"
      >
        <ScrollWatermark
          text="LET'S BUILD · CONTACT"
          direction="left"
          className="absolute inset-x-0 top-8 text-[15vw] [&>div]:![-webkit-text-stroke:2px_rgba(255,255,255,0.16)]"
        />

        {/* Floating Badges */}
        <motion.div
          style={{ y: chipsY }}
          className="hidden md:block absolute inset-0 pointer-events-none"
        >
          {FLOATING_CHIPS.map((chip) => (
            <span
              key={chip.text}
              style={{
                top: chip.top,
                bottom: chip.bottom,
                left: chip.left,
                right: chip.right,
                animationDelay: chip.delay,
              }}
              className="float-gentle absolute px-4 py-2 rounded-2xl bg-[#0B0F19] text-[#C8FF3D] border-2 border-white/25 font-mono text-xs font-bold shadow-[4px_4px_0_rgba(0,0,0,0.4)]"
            >
              {chip.text}
            </span>
          ))}
        </motion.div>

        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <span className="inline-block px-4 py-1 rounded-full bg-[#0B0F19] text-[#C8FF3D] font-mono text-xs font-bold tracking-widest mb-6">
            {t.cta.kicker}
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-5">
            {t.cta.title}{" "}
            <motion.span
              whileHover={{ rotate: -2, scale: 1.04 }}
              className="inline-block px-3 py-0.5 bg-[#C8FF3D] text-[#0B0F19] border-2 border-[#0B0F19] rounded-2xl shadow-[6px_6px_0_#0B0F19] rotate-1"
            >
              {t.cta.highlight}
            </motion.span>
          </h2>

          <p className="text-base sm:text-xl text-white/85 max-w-xl mx-auto mb-8 leading-relaxed">
            {t.cta.subtitle}
          </p>

          {/* Interactive Project Scope Selector */}
          <div className="mb-8">
            <p className="font-mono text-xs font-bold text-[#C8FF3D] mb-3">{t.cta.scopeLabel}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {t.cta.scopes.map((scope, idx) => (
                <button
                  key={scope}
                  type="button"
                  onClick={() => setSelectedScope(idx)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-black border-2 border-[#0B0F19] transition-all cursor-pointer ${
                    selectedScope === idx
                      ? "bg-[#C8FF3D] text-[#0B0F19] shadow-[3px_3px_0_#0B0F19]"
                      : "bg-[#0B0F19]/45 text-white hover:bg-[#0B0F19]/80"
                  }`}
                >
                  {scope}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn tactile-btn-lime px-8 py-4 text-base"
            >
              <Smartphone className="w-5 h-5" />
              {t.cta.whatsapp}
            </a>
            <a
              href="mailto:kerooegypt2030@gmail.com"
              className="tactile-btn tactile-btn-light px-7 py-4 text-base"
            >
              <Mail className="w-5 h-5" />
              {t.cta.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="tactile-btn px-6 py-4 text-sm bg-[#0B0F19] text-[#C8FF3D] shadow-[0_6px_0_#0B0F19] hover:-translate-y-0.5"
            >
              {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedEmail ? t.cta.copied : t.cta.copyEmail}</span>
            </button>
          </div>

          <div className="flex justify-center items-center gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="w-12 h-12 rounded-full bg-white text-[#0B0F19] border-2 border-[#0B0F19] shadow-[0_5px_0_#0B0F19] flex items-center justify-center hover:-translate-y-1 hover:bg-[#C8FF3D] transition-all"
              >
                <item.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Grounded Footer */}
      <footer className="bg-[#0B0F19] text-[#F6F4EE] pt-14 pb-8 px-6 relative z-[70]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <h3 className="text-2xl font-black text-white mb-3">{t.hero.name}</h3>
              <p className="text-sm text-white/65 leading-relaxed max-w-sm">{t.footer.desc}</p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold tracking-widest text-[#C8FF3D] mb-4">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <a href="#about" className="hover:text-[#C8FF3D] transition-colors">
                    {t.footer.links[0]}
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-[#C8FF3D] transition-colors">
                    {t.footer.links[1]}
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-[#C8FF3D] transition-colors">
                    {t.footer.links[2]}
                  </a>
                </li>
                <li>
                  <a href="mailto:kerooegypt2030@gmail.com" className="hover:text-[#C8FF3D] transition-colors">
                    {t.footer.links[3]}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold tracking-widest text-[#C8FF3D] mb-4">
                {t.footer.contact}
              </h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href="mailto:kerooegypt2030@gmail.com"
                    className="inline-flex items-center gap-2 hover:text-[#C8FF3D] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    kerooegypt2030@gmail.com
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-white/55">
                  <MapPin className="w-4 h-4" />
                  Egypt
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
            <p>
              © {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}
            </p>
            <span className="font-mono text-[#C8FF3D]">{t.footer.designedIn}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
