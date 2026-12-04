"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Box,
  GitBranch,
  GitCommit,
  GitPullRequest,
  Play,
  Server,
  Star,
  Terminal,
} from "lucide-react";
import { GithubIcon as Github } from "@/components/Icons";
import { useLanguage } from "@/i18n/LanguageContext";
import ScrollWatermark from "@/components/ScrollWatermark";

const PIPELINE_LOGS = [
  "[OK] Initializing deployment pipeline...",
  "[OK] Fetching latest commit from main branch",
  "[OK] Building Docker image 'keryakos/portfolio:latest'",
  "[OK] Running unit tests: 42 passed, 0 failed",
  "[OK] Pushing image to container registry",
  "[OK] Applying Kubernetes manifests",
  "[OK] Scaling pods: 3/3 ready",
  "[OK] Updating Nginx reverse proxy configuration",
  "[SUCCESS] Deployment completed with zero downtime!",
];

const COMMAND_OUTPUTS: Record<string, string[]> = {
  whoami: [
    "Keryakos Alkis Felopater",
    "Role: Fullstack Developer · Flutter Engineer · DevOps Architect",
    "Location: Egypt | Status: Available for impactful products",
  ],
  "stack --list": [
    "Web: Next.js 16, React 19, TypeScript, Tailwind v4, Node.js, PostgreSQL",
    "Mobile/Desktop: Flutter, Dart, BLoC, Electron, SQLite, Supabase, Firebase",
    "DevOps: Docker, Kubernetes, GitHub Actions, AWS, Nginx, Prometheus, Grafana",
  ],
  "projects --top": [
    "01. Al-Mustashar Wood ERP (Electron + React + SQLite)",
    "02. Re3aya Church & Education System (Flutter + Supabase + Firebase)",
    "03. Educational Platform LMS (Next.js + Node.js + PostgreSQL)",
    "04. DOKRAN Store (Next.js + Redux + Node.js)",
  ],
};

export default function DevOpsShowcase() {
  const { t } = useLanguage();
  const [logCount, setLogCount] = useState(1);
  const [runKey, setRunKey] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [customOutput, setCustomOutput] = useState<string[] | null>(null);
  const [activeCmd, setActiveCmd] = useState<string>("deploy --prod");

  useEffect(() => {
    if (customOutput !== null) return;
    const interval = setInterval(() => {
      setLogCount((prev) => {
        if (prev >= PIPELINE_LOGS.length) {
          clearInterval(interval);
          return prev;
        }
        const next = prev + 1;
        if (next <= 3) setActiveStage(0);
        else if (next <= 5) setActiveStage(1);
        else setActiveStage(2);
        return next;
      });
    }, 450);

    return () => clearInterval(interval);
  }, [runKey, customOutput]);

  const runDeploy = () => {
    setCustomOutput(null);
    setActiveCmd("deploy --prod");
    setLogCount(1);
    setActiveStage(0);
    setRunKey((k) => k + 1);
  };

  const runPresetCommand = (cmd: string) => {
    if (cmd === "deploy --prod") {
      runDeploy();
      return;
    }
    setActiveCmd(cmd);
    setCustomOutput(COMMAND_OUTPUTS[cmd] || []);
  };

  const stages = [
    {
      icon: GitBranch,
      title: "Version Control",
      desc: "GitHub Actions triggers automated CI checks",
      badge: "STEP 01",
    },
    {
      icon: Box,
      title: "Containerization",
      desc: "Docker builds & verifies multi-stage image",
      badge: "STEP 02",
    },
    {
      icon: Server,
      title: "Orchestration",
      desc: "Kubernetes rolls out pods behind Nginx",
      badge: "STEP 03",
    },
  ];

  const stats = [
    { icon: GitCommit, label: t.github.commits, value: "1,248+" },
    { icon: GitPullRequest, label: t.github.prs, value: "86" },
    { icon: Star, label: t.github.stars, value: "24" },
  ];

  return (
    <section
      id="devops"
      className="sheet-curve bg-[#E8EEFB] text-[#0B0F19] py-24 md:py-32 px-6 overflow-hidden z-50"
    >
      <ScrollWatermark
        text="DEVOPS · CI/CD · CLOUD"
        direction="right"
        className="absolute top-6 inset-x-0 text-[15vw] tracking-tight"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-mono text-xs font-bold tracking-[0.22em] text-[#2563EB] mb-3">
              {t.devops.kicker}
            </span>
            <h2 className="text-4xl md:text-5xl font-black flex items-center gap-3">
              <Activity className="w-9 h-9 text-[#2563EB]" />
              <span>
                {t.devops.title} <span className="text-[#2563EB]">{t.devops.subtitle}</span>
              </span>
            </h2>
            <p className="text-base md:text-lg text-[#0B0F19]/70 mt-2">{t.devops.description}</p>
          </div>

          <button
            type="button"
            onClick={runDeploy}
            className="tactile-btn tactile-btn-lime px-6 py-3 text-sm shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            {t.devops.rerun}
          </button>
        </div>

        {/* Interactive Command Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-bold text-[#0B0F19]/65 me-1">{t.devops.tryHint}</span>
          {["deploy --prod", "whoami", "stack --list", "projects --top"].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runPresetCommand(cmd)}
              className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold border-2 border-[#0B0F19] transition-all cursor-pointer ${
                activeCmd === cmd
                  ? "bg-[#0B0F19] text-[#C8FF3D] shadow-[2px_2px_0_#2563EB]"
                  : "bg-white text-[#0B0F19] hover:bg-[#C8FF3D]"
              }`}
            >
              $ {cmd}
            </button>
          ))}
        </div>

        {/* Terminal + Stages */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Interactive Terminal */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0B0F19] text-[#F6F4EE] border-3 border-[#0B0F19] shadow-[8px_8px_0_#2563EB] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#141B2D] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF5A36]" />
                <span className="w-3 h-3 rounded-full bg-[#C8FF3D]" />
                <span className="w-3 h-3 rounded-full bg-[#2563EB]" />
              </div>
              <span className="font-mono text-xs text-white/75 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[#C8FF3D]" />
                {t.devops.terminalTitle}
              </span>
            </div>

            <div
              className="p-6 font-mono text-xs sm:text-sm space-y-2 flex-1 min-h-[270px]"
              style={{ direction: "ltr" }}
            >
              <div className="text-[#C8FF3D] font-bold">
                $ {activeCmd === "deploy --prod" ? "./deploy.sh --env production" : activeCmd}
              </div>

              {customOutput !== null
                ? customOutput.map((line, idx) => (
                    <motion.div
                      key={`${activeCmd}-${idx}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.18, delay: idx * 0.06 }}
                      className="text-white/85"
                    >
                      {line}
                    </motion.div>
                  ))
                : PIPELINE_LOGS.slice(0, logCount).map((log, idx) => (
                    <motion.div
                      key={`${runKey}-${idx}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                      className={
                        log.includes("SUCCESS")
                          ? "text-[#C8FF3D] font-bold pt-2"
                          : "text-white/80"
                      }
                    >
                      {log}
                    </motion.div>
                  ))}

              {customOutput === null && logCount < PIPELINE_LOGS.length && (
                <span className="inline-block w-2.5 h-4 bg-[#C8FF3D] animate-pulse" />
              )}
            </div>
          </div>

          {/* Pipeline Stages */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.title}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`w-full text-start p-5 rounded-3xl border-2 border-[#0B0F19] transition-all cursor-pointer flex items-center gap-4 ${
                    isActive
                      ? "bg-[#2563EB] text-white shadow-[6px_6px_0_#0B0F19] -translate-y-0.5"
                      : "bg-white text-[#0B0F19] shadow-[4px_4px_0_#0B0F19] hover:bg-[#F6F4EE]"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border-2 border-[#0B0F19] flex items-center justify-center shrink-0 relative ${
                      isActive ? "bg-[#C8FF3D] text-[#0B0F19]" : "bg-[#E8EEFB] text-[#2563EB]"
                    }`}
                  >
                    <stage.icon className="w-6 h-6" />
                    {isActive && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#FF5A36] border border-[#0B0F19] animate-ping" />
                    )}
                  </div>
                  <div className="flex-1">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isActive ? "text-[#C8FF3D]" : "text-[#2563EB]"
                      }`}
                    >
                      {stage.badge}
                    </span>
                    <h3 className="text-lg font-black leading-tight">{stage.title}</h3>
                    <p
                      className={`text-xs sm:text-sm ${
                        isActive ? "text-white/85" : "text-[#0B0F19]/70"
                      }`}
                    >
                      {stage.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* GitHub Activity Telemetry Card */}
        <div className="rounded-3xl bg-white border-2 border-[#0B0F19] shadow-[8px_8px_0_#0B0F19] p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0B0F19] text-[#C8FF3D] flex items-center justify-center">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black">
                  {t.github.title} {t.github.subtitle}
                </h3>
                <p className="font-mono text-xs text-[#0B0F19]/60">{t.github.contributions}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="px-3.5 py-2.5 rounded-2xl bg-[#F6F4EE] border border-[#0B0F19]/20 text-center"
                >
                  <p className="font-display text-lg sm:text-xl font-black text-[#0B0F19]">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-bold text-[#0B0F19]/65">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="flex gap-1 overflow-x-auto custom-scrollbar pb-2"
            style={{ direction: "ltr" }}
          >
            {Array.from({ length: 52 }).map((_, week) => (
              <div key={week} className="flex flex-col gap-1 shrink-0">
                {Array.from({ length: 7 }).map((_, day) => {
                  const seed = Math.sin(week * 7 + day + 1) * 10000;
                  const intensity = seed - Math.floor(seed);
                  let cellBg = "bg-[#E8EEFB]";
                  if (intensity > 0.82) cellBg = "bg-[#2563EB]";
                  else if (intensity > 0.62) cellBg = "bg-[#3B82F6]";
                  else if (intensity > 0.42) cellBg = "bg-[#93C5FD]";
                  else if (intensity > 0.22) cellBg = "bg-[#C8FF3D]";

                  return (
                    <div
                      key={day}
                      className={`w-3 h-3 rounded-[3px] ${cellBg} transition-transform hover:scale-125`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
