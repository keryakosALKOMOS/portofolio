"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Grid,
  Layers,
  Pause,
  Play,
  Terminal,
  X,
} from "lucide-react";
import { GithubIcon as Github } from "@/components/Icons";
import { useLanguage } from "@/i18n/LanguageContext";
import { projectsData } from "@/data/projectsData";
import ScrollWatermark from "@/components/ScrollWatermark";

const PROJECT_COVERS: Record<string, string> = {
  "al-mustashar": "/portofolio/projects/al-mustashar/01-dashboard.png",
  re3aya: "/portofolio/projects/re3aya/02-admin-dashboard.png",
  "educational-platform": "/portofolio/projects/educational-platform/Screenshot 2026-09-10 101949.png",
  dokran: "/portofolio/projects/dokran/1786542110187.jpg",
  "healing-touch": "/portofolio/projects/healing-touch/1786540846909.jpg",
  elda7e7: "/portofolio/projects/elda7e7/Screenshot 2026-09-09 182854.png",
  "coffee-shop": "/portofolio/projects/coffee-shop/Screenshot 2026-09-09 182219.png",
  "chicko-web": "/portofolio/projects/chicko-web/Screenshot 2026-09-09 181145.png",
};

const EXTRA_METADATA: Record<
  string,
  { tech: string[]; codeLink?: string; liveLink?: string; badgeColor: string }
> = {
  "Sugar Mate": {
    tech: ["Flutter", "Firebase", "Machine Learning"],
    codeLink: "https://github.com/beshoyArmia/Sugar_Mate",
    badgeColor: "bg-[#FF5A36] text-white",
  },
  "URL Shortener & Monitoring": {
    tech: ["Docker", "Prometheus", "Grafana", "Node.js"],
    codeLink: "https://github.com/keryakosALKOMOS/URL_Shortener_v1",
    badgeColor: "bg-[#C8FF3D] text-[#0B0F19]",
  },
  "Budget App": {
    tech: ["Flutter", "Dart", "SQLite"],
    badgeColor: "bg-[#38BDF8] text-[#0B0F19]",
  },
  "DevOps CI/CD Pipeline": {
    tech: ["Docker", "Jenkins", "GitHub Actions"],
    badgeColor: "bg-[#C8FF3D] text-[#0B0F19]",
  },
  "Kubernetes Deployment": {
    tech: ["Kubernetes", "Nginx", "Linux"],
    badgeColor: "bg-[#A78BFA] text-[#0B0F19]",
  },
};

type FilterKey = "all" | "fullstack" | "mobile" | "devops";

export default function Projects() {
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  const [filter, setFilter] = useState<FilterKey>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [compactViewport, setCompactViewport] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const dragStart = useRef<number | null>(null);
  const dragDelta = useRef(0);

  const enrichedProjects = useMemo(() => {
    return t.projects.items.map((item) => {
      const pd = item.id ? projectsData[item.id] : undefined;
      const extra = EXTRA_METADATA[item.title];
      return {
        ...item,
        cover: item.id ? PROJECT_COVERS[item.id] : undefined,
        tech: pd?.technologies || extra?.tech || [],
        codeLink: pd?.codeLink || extra?.codeLink || "",
        liveLink: pd?.liveLink || extra?.liveLink || "",
        badgeColor: extra?.badgeColor || "bg-[#C8FF3D] text-[#0B0F19]",
      };
    });
  }, [t.projects.items]);

  const filteredProjects = useMemo(() => {
    if (filter === "all") return enrichedProjects;
    return enrichedProjects.filter((p) => p.category === filter);
  }, [enrichedProjects, filter]);

  useEffect(() => {
    const updateViewport = () => setCompactViewport(window.innerWidth < 768);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (!autoPlay || modalIndex !== null || filteredProjects.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [autoPlay, modalIndex, filteredProjects.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIndex(null);
      if (modalIndex === null) {
        if (e.key === "ArrowLeft") {
          setCurrentIndex((prev) => Math.max(0, prev - 1));
        } else if (e.key === "ArrowRight") {
          setCurrentIndex((prev) => Math.min(filteredProjects.length - 1, prev + 1));
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filteredProjects.length, modalIndex]);

  const go = (delta: number) => {
    setCurrentIndex((prev) =>
      Math.max(0, Math.min(filteredProjects.length - 1, prev + delta))
    );
  };

  const modalProject = modalIndex !== null ? filteredProjects[modalIndex] : null;

  return (
    <section
      id="projects"
      className="sheet-curve bg-[#2563EB] text-white py-24 md:py-32 px-6 overflow-hidden z-20"
    >
      <ScrollWatermark
        text="SELECTED WORK · PROJECTS"
        direction="left"
        className="absolute top-6 inset-x-0 text-[15vw] tracking-tight opacity-85 [&>div]:![-webkit-text-stroke:2px_rgba(255,255,255,0.16)]"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-mono text-xs font-bold tracking-[0.22em] text-[#C8FF3D] mb-3">
              {t.projects.kicker}
            </span>
            <h2 className="text-4xl md:text-5xl font-black">
              {t.projects.title}{" "}
              <span className="text-[#C8FF3D]">{t.projects.subtitle}</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["all", "fullstack", "mobile", "devops"] as FilterKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  setCurrentIndex(0);
                }}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-black border-2 border-[#0B0F19] transition-colors cursor-pointer ${
                  filter === key
                    ? "text-[#0B0F19]"
                    : "bg-white/95 text-[#0B0F19] hover:bg-white"
                }`}
              >
                {filter === key && (
                  <motion.span
                    layoutId="projectFilterActive"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#C8FF3D] shadow-[3px_3px_0_#0B0F19] z-0"
                  />
                )}
                <span className="relative z-10">{t.projects.filters[key]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3D Coverflow Stage */}
        <div
          className="relative h-[470px] sm:h-[490px] my-4 select-none touch-pan-y"
          style={{ perspective: "1500px", direction: "ltr" }}
          onPointerDown={(e) => {
            dragStart.current = e.clientX;
            dragDelta.current = 0;
          }}
          onPointerMove={(e) => {
            if (dragStart.current !== null) {
              dragDelta.current = Math.max(
                dragDelta.current,
                Math.abs(e.clientX - dragStart.current)
              );
            }
          }}
          onPointerUp={(e) => {
            if (dragStart.current !== null && dragDelta.current > 40) {
              go(e.clientX < dragStart.current ? 1 : -1);
            }
            dragStart.current = null;
          }}
        >
          {filteredProjects.map((project, idx) => {
            const offset = idx - currentIndex;
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const hidden = absOffset > 3;

            return (
              <article
                key={project.title}
                onClick={() => {
                  if (dragDelta.current > 40) return;
                  if (isCenter) {
                    setModalIndex(idx);
                  } else {
                    setCurrentIndex(idx);
                  }
                }}
                style={{
                  display: hidden ? "none" : "flex",
                  transform: `translateX(${offset * (compactViewport ? 145 : 265)}px) translateZ(${isCenter ? 70 : -105
                    }px) rotateY(${-Math.sign(offset) * 24}deg) scale(${isCenter ? 1 : Math.max(0.76, 1 - absOffset * 0.08)
                    })`,
                  opacity: Math.max(0.25, 1 - absOffset * 0.24),
                  filter: isCenter ? "none" : `brightness(${1 - absOffset * 0.14})`,
                  zIndex: 20 - absOffset,
                  direction: isAr ? "rtl" : "ltr",
                }}
                className={`absolute left-1/2 top-0 -translate-x-1/2 w-[285px] sm:w-[360px] h-[440px] flex-col rounded-[26px] bg-[#F6F4EE] text-[#0B0F19] border-3 border-[#0B0F19] overflow-hidden cursor-pointer transition-all duration-500 ease-out ${isCenter
                    ? "shadow-[10px_12px_0_#0B0F19,0_30px_60px_rgba(11,15,25,0.45)] ring-4 ring-[#C8FF3D]"
                    : "shadow-[0_25px_45px_rgba(11,15,25,0.35)]"
                  }`}
              >
                {/* Cover Preview */}
                <div className="h-[205px] bg-[#0B0F19] relative overflow-hidden border-b-2 border-[#0B0F19]">
                  {project.cover ? (
                    <img
                      src={project.cover}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top pointer-events-none"
                    />
                  ) : (
                    <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#0B0F19] via-[#141B2D] to-[#1E3A8A] text-white">
                      <div className="flex items-center justify-between">
                        <Terminal className="w-6 h-6 text-[#C8FF3D]" />
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-[#C8FF3D]">
                          {project.category.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-mono text-xs text-white/60 mb-1">
                          $ architecture --inspect
                        </p>
                        <p className="font-display text-xl font-bold text-white leading-tight">
                          {project.title}
                        </p>
                      </div>
                    </div>
                  )}
                  <span
                    className={`absolute top-3 inset-inline-start-3 px-3 py-1 rounded-full text-[11px] font-black border border-[#0B0F19] ${project.badgeColor}`}
                  >
                    {project.role}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-black text-[#0B0F19] mb-1.5 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B0F19]/75 line-clamp-2 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 my-3">
                    {project.tech.slice(0, 3).map((techName) => (
                      <span
                        key={techName}
                        className="px-2.5 py-0.5 rounded-md bg-white border border-[#0B0F19]/20 font-mono text-[11px] font-bold text-[#0B0F19]"
                      >
                        {techName}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center justify-between pt-2 border-t border-[#0B0F19]/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-3">
                      {project.codeLink && (
                        <a
                          href={project.codeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-black text-[#0B0F19] hover:text-[#2563EB]"
                        >
                          <Github className="w-4 h-4" />
                          {t.projects.code}
                        </a>
                      )}
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-black text-[#2563EB] hover:underline"
                        >
                          <ExternalLink className="w-4 h-4" />
                          {t.projects.live}
                        </a>
                      )}
                    </div>

                    {project.id && (
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0B0F19] text-[#C8FF3D] text-xs font-bold hover:bg-[#2563EB] hover:text-white transition-colors"
                      >
                        {t.projects.details}
                        {isAr ? (
                          <ArrowLeft className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Coverflow Controls */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4" style={{ direction: "ltr" }}>
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={currentIndex === 0}
            aria-label="Previous project"
            className="w-12 h-12 rounded-full bg-white text-[#0B0F19] border-2 border-[#0B0F19] shadow-[0_4px_0_#0B0F19] flex items-center justify-center disabled:opacity-40 hover:bg-[#C8FF3D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <span className="font-mono text-sm font-bold px-4 py-1.5 rounded-full bg-[#0B0F19] text-[#C8FF3D] border border-white/20 min-w-[84px] text-center">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(filteredProjects.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => go(1)}
            disabled={currentIndex === filteredProjects.length - 1}
            aria-label="Next project"
            className="w-12 h-12 rounded-full bg-white text-[#0B0F19] border-2 border-[#0B0F19] shadow-[0_4px_0_#0B0F19] flex items-center justify-center disabled:opacity-40 hover:bg-[#C8FF3D] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-4 h-12 rounded-full border-2 border-[#0B0F19] shadow-[0_4px_0_#0B0F19] text-xs font-black transition-colors cursor-pointer ${
              autoPlay ? "bg-[#C8FF3D] text-[#0B0F19]" : "bg-[#0B0F19] text-white hover:bg-[#141B2D]"
            }`}
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{autoPlay ? t.projects.pausePlay : t.projects.autoPlay}</span>
          </button>
        </div>

        {/* Quick-Jump Project Pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-6 max-w-4xl mx-auto">
          {filteredProjects.map((project, idx) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`px-3 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                currentIndex === idx
                  ? "bg-[#C8FF3D] text-[#0B0F19] border-[#0B0F19] shadow-[2px_2px_0_#0B0F19]"
                  : "bg-[#0B0F19]/40 text-white/90 border-white/20 hover:bg-[#0B0F19]/75"
              }`}
            >
              {project.title}
            </button>
          ))}
        </div>

        {/* Toggle Full Grid */}
        <div className="text-center mt-8">
          <button
            type="button"
            onClick={() => setShowAllGrid((prev) => !prev)}
            className="tactile-btn tactile-btn-lime px-7 py-3 text-sm"
          >
            {showAllGrid ? <Layers className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
            {showAllGrid ? t.projects.hideAll : t.projects.showAll}
          </button>
        </div>

        {/* Expanded All Projects Grid */}
        {showAllGrid && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {filteredProjects.map((project, idx) => (
              <div
                key={project.title}
                onClick={() => setModalIndex(idx)}
                className="rounded-3xl bg-[#F6F4EE] text-[#0B0F19] border-2 border-[#0B0F19] shadow-[6px_6px_0_#0B0F19] p-5 flex flex-col justify-between cursor-pointer hover:-translate-y-1 transition-transform"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E8EEFB] text-[#2563EB] border border-[#2563EB]/25">
                      {project.role}
                    </span>
                    <span className="font-mono text-xs text-[#0B0F19]/45">0{idx + 1}</span>
                  </div>
                  <h3 className="text-xl font-black mb-2">{project.title}</h3>
                  <p className="text-sm text-[#0B0F19]/75 mb-4 line-clamp-3">{project.desc}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#0B0F19]/10">
                  {project.tech.slice(0, 4).map((techName) => (
                    <span
                      key={techName}
                      className="px-2.5 py-0.5 rounded-md bg-white border border-[#0B0F19]/20 font-mono text-[11px] font-bold"
                    >
                      {techName}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalIndex(null)}
            className="fixed inset-0 z-50 bg-[#0B0F19]/80 backdrop-blur-md flex items-center justify-center p-4"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotateX: 14, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#F6F4EE] text-[#0B0F19] border-3 border-[#0B0F19] shadow-[12px_12px_0_#C8FF3D] overflow-hidden"
            >
            <div className="flex items-center justify-between px-5 py-3 bg-[#0B0F19] text-white">
              <span className="font-mono text-xs text-[#C8FF3D] font-bold">
                {modalProject.role}
              </span>
              <button
                type="button"
                onClick={() => setModalIndex(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF5A36] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalProject.cover && (
              <div className="max-h-[45vh] bg-[#0B0F19] overflow-hidden border-b-2 border-[#0B0F19]">
                <img
                  src={modalProject.cover}
                  alt={modalProject.title}
                  className="w-full h-full max-h-[45vh] object-contain mx-auto"
                />
              </div>
            )}

            <div className="p-6">
              <h3 className="text-2xl sm:text-3xl font-black mb-2">{modalProject.title}</h3>
              <p className="text-sm sm:text-base text-[#0B0F19]/75 mb-5 leading-relaxed">
                {modalProject.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {modalProject.tech.map((techName) => (
                  <span
                    key={techName}
                    className="px-3 py-1 rounded-full bg-white border border-[#0B0F19] font-mono text-xs font-bold"
                  >
                    {techName}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {modalProject.id && (
                  <Link
                    href={`/projects/${modalProject.id}`}
                    className="tactile-btn tactile-btn-primary px-5 py-2.5 text-sm"
                  >
                    {t.projects.details}
                    {isAr ? (
                      <ArrowLeft className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </Link>
                )}
                {modalProject.liveLink && (
                  <a
                    href={modalProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn tactile-btn-lime px-5 py-2.5 text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t.projects.live}
                  </a>
                )}
                {modalProject.codeLink && (
                  <a
                    href={modalProject.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn tactile-btn-light px-5 py-2.5 text-sm"
                  >
                    <Github className="w-4 h-4" />
                    {t.projects.code}
                  </a>
                )}
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
