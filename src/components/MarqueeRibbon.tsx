"use client";

interface MarqueeRibbonProps {
  variant?: "crossed" | "single";
  items?: string[];
  className?: string;
}

const DEFAULT_ITEMS = [
  "FULLSTACK ARCHITECTURE",
  "FLUTTER MOBILE APPS",
  "DEVOPS & KUBERNETES",
  "AL-MUSTASHAR ERP",
  "RE3AYA SYSTEM",
  "NEXT.JS & TYPESCRIPT",
  "CI/CD AUTOMATION",
];

function MarqueeTrack({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const repeated = [...items, ...items, ...items];
  return (
    <div
      className={reverse ? "animate-marquee-reverse" : "animate-marquee"}
      style={{ direction: "ltr" }}
    >
      {repeated.map((label, i) => (
        <span
          key={`${label}-${i}`}
          className="inline-flex items-center gap-5 px-4 font-display font-black text-sm sm:text-base md:text-lg tracking-wider uppercase whitespace-nowrap"
        >
          <span>{label}</span>
          <span className="text-lg leading-none">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeRibbon({
  variant = "crossed",
  items = DEFAULT_ITEMS,
  className = "",
}: MarqueeRibbonProps) {
  if (variant === "single") {
    return (
      <div
        aria-hidden="true"
        className={`w-full overflow-hidden border-y-2 border-[#0B0F19] bg-[#C8FF3D] text-[#0B0F19] py-3 select-none ${className}`}
      >
        <MarqueeTrack items={items} />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-8 sm:py-10 select-none z-20 ${className}`}
    >
      {/* Back Dark Ink Ribbon tilted slightly */}
      <div className="w-[112%] -ms-[6%] bg-[#0B0F19] text-[#F6F4EE] border-y-2 border-[#0B0F19] py-3 -rotate-2 shadow-[0_10px_25px_rgba(11,15,25,0.2)]">
        <MarqueeTrack items={items} reverse />
      </div>

      {/* Front Neon Lime Ribbon tilted opposite */}
      <div className="w-[112%] -ms-[6%] -mt-6 bg-[#C8FF3D] text-[#0B0F19] border-y-2 border-[#0B0F19] py-3 rotate-[1.8deg] shadow-[0_10px_25px_rgba(11,15,25,0.18)]">
        <MarqueeTrack items={items} />
      </div>
    </div>
  );
}
