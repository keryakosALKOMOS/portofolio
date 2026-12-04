"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Globe } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { ProjectDetails } from "@/data/projectsData";
import { GithubIcon } from "@/components/Icons";

export default function ProjectClient({
  project,
  screenshots,
}: {
  project: ProjectDetails;
  screenshots: string[];
}) {
  const { language, toggleLanguage } = useLanguage();
  const isAr = language === "ar";

  return (
    <main className="min-h-screen bg-[#F6F4EE] text-[#0B0F19] selection:bg-[#C8FF3D] selection:text-[#0B0F19]">
      <div className="container mx-auto max-w-6xl px-6 py-10 md:py-16">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 mb-12">
          <Link
            href="/"
            className="tactile-btn tactile-btn-light px-5 py-2.5 text-sm"
          >
            <ArrowLeft
              className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`}
            />
            {isAr ? "العودة للرئيسية" : "Back to Home"}
          </Link>

          <button
            type="button"
            onClick={toggleLanguage}
            className="tactile-btn tactile-btn-lime px-4 py-2 text-xs"
          >
            <Globe className="w-4 h-4" />
            {isAr ? "EN" : "عربي"}
          </button>
        </div>

        {/* Hero Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 md:p-12 rounded-[32px] bg-white border-3 border-[#0B0F19] shadow-[10px_10px_0_#2563EB] mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#C8FF3D] border border-[#0B0F19] font-mono text-xs font-black mb-4">
            {project.role}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-5">{project.title}</h1>
          <p className="text-base sm:text-lg text-[#0B0F19]/80 max-w-4xl leading-relaxed mb-8">
            {project.longDescription[language]}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.codeLink && (
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn tactile-btn-light px-6 py-3 text-sm"
              >
                <GithubIcon className="w-4 h-4" />
                {isAr ? "الكود" : "Code"}
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn tactile-btn-primary px-6 py-3 text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                {isAr ? "معاينة" : "Live Demo"}
              </a>
            )}
          </div>
        </motion.div>

        {/* Features + Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 p-8 rounded-[28px] bg-[#0B0F19] text-[#F6F4EE] border-2 border-[#0B0F19] shadow-[8px_8px_0_#C8FF3D]">
            <h2 className="text-2xl font-black mb-6 text-[#C8FF3D]">
              {isAr ? "الميزات الرئيسية" : "Key Features"}
            </h2>
            <ul className="space-y-4">
              {project.features[language].map((feature, idx) => (
                <li key={idx} className="flex gap-3 text-white/85">
                  <span className="text-[#C8FF3D] font-black mt-0.5">✦</span>
                  <span className="leading-relaxed text-sm sm:text-base">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-[28px] bg-[#E8EEFB] border-2 border-[#0B0F19] shadow-[8px_8px_0_#0B0F19] h-fit">
            <h2 className="text-2xl font-black mb-5">
              {isAr ? "التقنيات المستخدمة" : "Technologies"}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl bg-white border-2 border-[#0B0F19] font-mono text-xs font-bold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Architecture */}
        {project.technicalDetails && (
          <div className="mb-14 p-8 md:p-10 rounded-[28px] bg-[#2563EB] text-white border-2 border-[#0B0F19] shadow-[8px_8px_0_#0B0F19]">
            <h2 className="text-2xl sm:text-3xl font-black mb-4 flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-lg bg-[#C8FF3D] text-[#0B0F19] font-mono text-sm">
                {"</>"}
              </span>
              {isAr ? "البنية التقنية والتفاصيل" : "Technical Architecture & Details"}
            </h2>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              {project.technicalDetails[language]}
            </p>
          </div>
        )}

        {/* Screenshots Gallery */}
        {screenshots.length > 0 && (
          <div>
            <h2 className="text-3xl font-black mb-8 text-center">
              {isAr ? "معرض الصور" : "Screenshots Gallery"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {screenshots.map((src, idx) => (
                <a
                  key={src}
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl overflow-hidden aspect-video border-2 border-[#0B0F19] bg-[#0B0F19] shadow-[5px_5px_0_#0B0F19] hover:-translate-y-1 transition-transform"
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
