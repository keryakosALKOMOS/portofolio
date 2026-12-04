"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Database, Globe, Layers, Server, Smartphone, Workflow } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import ScrollWatermark from "@/components/ScrollWatermark";

const TAB_ICONS = [Globe, Smartphone, Workflow];
const NODE_ICONS = [Layers, Server, Database, Cpu];

export default function ArchitectureExplorer() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const [activeNode, setActiveNode] = useState(0);

  const currentTab = t.architecture.tabs[activeTab] || t.architecture.tabs[0];
  const currentNode = currentTab.nodes[activeNode] || currentTab.nodes[0];

  return (
    <section
      id="architecture"
      className="sheet-curve bg-[#0B0F19] text-[#F6F4EE] py-24 md:py-32 px-6 overflow-hidden z-25"
    >
      <ScrollWatermark
        text="ARCHITECTURE · SYSTEMS"
        light
        direction="right"
        className="absolute top-6 inset-x-0 text-[14vw] tracking-tight"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header & Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs font-bold tracking-[0.22em] text-[#C8FF3D] mb-3">
              {t.architecture.kicker}
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-3">
              {t.architecture.title}{" "}
              <span className="text-[#C8FF3D]">{t.architecture.subtitle}</span>
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {t.architecture.desc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.architecture.tabs.map((tab, idx) => {
              const Icon = TAB_ICONS[idx] || Globe;
              const isSelected = activeTab === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(idx);
                    setActiveNode(0);
                  }}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-black border-2 border-white/20 transition-colors cursor-pointer ${
                    isSelected ? "text-[#0B0F19] border-[#C8FF3D]" : "bg-[#141B2D] text-white hover:border-white/50"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="archTabPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#C8FF3D] z-0"
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Node Flow Diagram */}
        <div className="p-6 sm:p-8 rounded-[30px] bg-[#141B2D] border-2 border-white/15 shadow-[8px_8px_0_#2563EB]">
          <p className="font-mono text-xs sm:text-sm text-[#C8FF3D] mb-8">
            {`// ${currentTab.summary}`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative mb-8">
            {currentTab.nodes.map((node, idx) => {
              const Icon = NODE_ICONS[idx % NODE_ICONS.length];
              const isSelected = activeNode === idx;

              return (
                <div key={node.title} className="relative flex items-center">
                  <motion.button
                    type="button"
                    onClick={() => setActiveNode(idx)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-start p-5 rounded-2xl border-2 transition-all cursor-pointer relative z-10 ${
                      isSelected
                        ? "bg-[#2563EB] text-white border-[#C8FF3D] shadow-[5px_5px_0_#C8FF3D]"
                        : "bg-[#0B0F19] text-white/90 border-white/15 hover:border-[#2563EB]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? "bg-[#C8FF3D] text-[#0B0F19]"
                            : "bg-white/10 text-[#C8FF3D]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-black/40 text-[#C8FF3D] border border-white/10">
                        {node.latency}
                      </span>
                    </div>

                    <span className="block font-mono text-[10px] tracking-widest opacity-70 mb-1">
                      0{idx + 1} · {node.tag}
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-lg leading-tight">
                      {node.title}
                    </h3>
                  </motion.button>

                  {/* Animated Connector Pulse (desktop) */}
                  {idx < currentTab.nodes.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute -end-5 top-1/2 -translate-y-1/2 w-5 h-[3px] bg-white/20 overflow-hidden z-0"
                    >
                      <motion.div
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "linear", delay: idx * 0.35 }}
                        className="w-full h-full bg-[#C8FF3D]"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Node Inspector Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${activeNode}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#0B0F19] border-2 border-[#C8FF3D]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#C8FF3D] text-[#0B0F19] font-mono text-[11px] font-black">
                    {currentNode.tag}
                  </span>
                  <h4 className="font-display font-bold text-lg text-white">
                    {currentNode.title}
                  </h4>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">{currentNode.desc}</p>
              </div>
              <div className="shrink-0 px-4 py-2 rounded-xl bg-[#141B2D] border border-white/15 font-mono text-xs text-[#C8FF3D] text-center">
                <span className="block text-[10px] text-white/50">TARGET</span>
                <strong>{currentNode.latency}</strong>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
