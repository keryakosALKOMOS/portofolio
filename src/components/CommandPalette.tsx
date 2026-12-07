"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Command,
  Copy,
  Download,
  FolderGit2,
  Globe,
  Hash,
  Search,
  X,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

interface PaletteItem {
  id: string;
  group: "navigation" | "projects" | "actions";
  label: string;
  hint?: string;
  action: () => void;
}

export default function CommandPalette() {
  const { t, toggleLanguage } = useLanguage();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const items: PaletteItem[] = useMemo(() => {
    const scrollTo = (id: string) => {
      setOpen(false);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const navItems: PaletteItem[] = [
      { id: "nav-hero", group: "navigation", label: t.nav.home, hint: "#hero", action: () => scrollTo("hero") },
      { id: "nav-about", group: "navigation", label: t.nav.about, hint: "#about", action: () => scrollTo("about") },
      { id: "nav-projects", group: "navigation", label: t.nav.projects, hint: "#projects", action: () => scrollTo("projects") },
      { id: "nav-arch", group: "navigation", label: `${t.architecture.title} ${t.architecture.subtitle}`, hint: "#architecture", action: () => scrollTo("architecture") },
      { id: "nav-skills", group: "navigation", label: t.nav.skills, hint: "#skills", action: () => scrollTo("skills") },
      { id: "nav-exp", group: "navigation", label: t.nav.experience, hint: "#experience", action: () => scrollTo("experience") },
      { id: "nav-devops", group: "navigation", label: t.nav.devops, hint: "#devops", action: () => scrollTo("devops") },
      { id: "nav-contact", group: "navigation", label: t.nav.contact, hint: "#contact", action: () => scrollTo("contact") },
    ];

    const projectItems: PaletteItem[] = t.projects.items
      .filter((p): p is typeof p & { id: string } => Boolean(p.id))
      .map((p) => ({
        id: `proj-${p.id}`,
        group: "projects",
        label: p.title,
        hint: p.role,
        action: () => {
          setOpen(false);
          router.push(`/projects/${p.id}`);
        },
      }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-lang",
        group: "actions",
        label: t.commandPalette.actions.toggleLang,
        action: () => {
          toggleLanguage();
          setOpen(false);
        },
      },
      {
        id: "act-email",
        group: "actions",
        label: t.commandPalette.actions.copyEmail,
        action: () => {
          navigator.clipboard?.writeText("kerooegypt2030@gmail.com");
          setOpen(false);
          showToast(t.commandPalette.copied);
        },
      },
      {
        id: "act-phone",
        group: "actions",
        label: t.commandPalette.actions.copyPhone,
        action: () => {
          navigator.clipboard?.writeText("+201272964356");
          setOpen(false);
          showToast(t.commandPalette.copied);
        },
      },
      {
        id: "act-cv-fullstack",
        group: "actions",
        label: t.commandPalette.actions.downloadFullstackCv,
        action: () => {
          setOpen(false);
          window.open("/portofolio/cv/Keryakos_Alkis_FullStack_CV.pdf", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-cv-flutter",
        group: "actions",
        label: t.commandPalette.actions.downloadFlutterCv,
        action: () => {
          setOpen(false);
          window.open("/portofolio/cv/Keryakos_Alkis_Flutter_CV.pdf", "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [router, t, toggleLanguage]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const groups: Array<{ key: PaletteItem["group"]; title: string }> = [
    { key: "actions", title: t.commandPalette.groups.actions },
    { key: "projects", title: t.commandPalette.groups.projects },
    { key: "navigation", title: t.commandPalette.groups.navigation },
  ];

  const getIcon = (item: PaletteItem) => {
    if (item.group === "projects") return FolderGit2;
    if (item.id === "act-lang") return Globe;
    if (item.id.startsWith("act-cv")) return Download;
    if (item.group === "actions") return Copy;
    return Hash;
  };

  return (
    <>
      {/* Mobile Quick Command Trigger */}
      <button
        type="button"
        onClick={() => {
          setQuery("");
          setOpen(true);
        }}
        aria-label="Open quick command menu"
        className="md:hidden fixed bottom-5 end-4 z-40 px-3.5 h-11 rounded-full bg-[#0B0F19] text-[#C8FF3D] border-2 border-[#C8FF3D] shadow-[0_5px_0_#2563EB] flex items-center gap-1.5 font-mono text-xs font-black cursor-pointer"
      >
        <Command className="w-3.5 h-3.5" />
        <span>Menu</span>
      </button>

      {/* Copied Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] px-5 py-2.5 rounded-full bg-[#0B0F19] text-[#C8FF3D] border-2 border-[#C8FF3D] shadow-[4px_4px_0_#2563EB] flex items-center gap-2 text-sm font-black"
          >
            <Check className="w-4 h-4" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[75] bg-[#0B0F19]/75 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: -16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-[#F6F4EE] text-[#0B0F19] border-3 border-[#0B0F19] shadow-[10px_10px_0_#C8FF3D] overflow-hidden"
            >
              {/* Search Header */}
              <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b-2 border-[#0B0F19]">
                <Search className="w-5 h-5 text-[#2563EB] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.commandPalette.placeholder}
                  className="w-full bg-transparent text-sm sm:text-base font-bold text-[#0B0F19] placeholder:text-[#0B0F19]/45 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="w-8 h-8 rounded-full bg-[#F6F4EE] border border-[#0B0F19]/20 flex items-center justify-center hover:bg-[#FF5A36] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-[60vh] overflow-y-auto custom-scrollbar p-3 space-y-4">
                {filtered.length === 0 ? (
                  <p className="text-center py-8 text-sm font-bold text-[#0B0F19]/60">
                    {t.commandPalette.empty}
                  </p>
                ) : (
                  groups.map((grp) => {
                    const groupItems = filtered.filter((i) => i.group === grp.key);
                    if (groupItems.length === 0) return null;
                    return (
                      <div key={grp.key}>
                        <div className="px-2 pb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                          {grp.title}
                        </div>
                        <div className="space-y-1">
                          {groupItems.map((item) => {
                            const Icon = getIcon(item);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={item.action}
                                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl bg-white/80 hover:bg-[#C8FF3D] border border-transparent hover:border-[#0B0F19] transition-all text-start cursor-pointer group"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="w-8 h-8 rounded-xl bg-[#E8EEFB] group-hover:bg-[#0B0F19] group-hover:text-[#C8FF3D] text-[#2563EB] flex items-center justify-center shrink-0 transition-colors">
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <span className="font-bold text-sm truncate">{item.label}</span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  {item.hint && (
                                    <span className="hidden sm:inline font-mono text-[11px] text-[#0B0F19]/55">
                                      {item.hint}
                                    </span>
                                  )}
                                  <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 rtl:rotate-180" />
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
