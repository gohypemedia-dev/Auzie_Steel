"use client";

import { useState } from "react";
import Image from "next/image";
import SplitAnimatedHeading from "@/components/SplitAnimatedHeading";

interface BuildingCategory {
  id: number;
  title: string;
  desc: string;
  icon: React.ReactNode;
  href: string;
}

// --- Clean inline SVG icons, matched to brand blue #1E63D8 ---

function IconInvestment({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
      {/* Building */}
      <rect x="6" y="18" width="14" height="24" rx="1.5" stroke={color} strokeWidth="2.2" fill="none"/>
      <rect x="10" y="22" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="13" y="22" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="10" y="30" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="13" y="30" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="10" y="38" width="6" height="4" rx="0.5" fill={color} opacity="0.4"/>
      {/* Taller building */}
      <rect x="22" y="10" width="14" height="32" rx="1.5" stroke={color} strokeWidth="2.2" fill="none"/>
      <rect x="26" y="14" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="29" y="14" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="26" y="22" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="29" y="22" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="26" y="30" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="29" y="30" width="3" height="4" rx="0.5" fill={color} opacity="0.3"/>
      <rect x="26" y="38" width="6" height="4" rx="0.5" fill={color} opacity="0.4"/>
      {/* Trending arrow up */}
      <polyline points="34,22 38,16 42,19 42,12" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="39,12 42,12 42,15" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Ground line */}
      <line x1="4" y1="42" x2="44" y2="42" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
    </svg>
  );
}

function IconFirstHome({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
      {/* House body */}
      <path d="M8 22L24 8L40 22V42H8V22Z" stroke={color} strokeWidth="2.2" strokeLinejoin="round" fill="none"/>
      {/* Door */}
      <rect x="19" y="30" width="10" height="12" rx="1.5" stroke={color} strokeWidth="2" fill="none"/>
      <circle cx="27.5" cy="36" r="1" fill={color} opacity="0.6"/>
      {/* Window */}
      <rect x="10" y="26" width="8" height="7" rx="1" stroke={color} strokeWidth="1.8" fill="none"/>
      <line x1="14" y1="26" x2="14" y2="33" stroke={color} strokeWidth="1.4" opacity="0.5"/>
      <line x1="10" y1="29.5" x2="18" y2="29.5" stroke={color} strokeWidth="1.4" opacity="0.5"/>
      {/* Price tag / dollar badge */}
      <circle cx="38" cy="13" r="6" fill={color} opacity="0.12" stroke={color} strokeWidth="1.6"/>
      <text x="38" y="17" textAnchor="middle" fontSize="8" fill={color} fontWeight="bold" fontFamily="monospace">$</text>
    </svg>
  );
}

function IconMultiResidential({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
      {/* Left townhouse */}
      <path d="M4 22L13 13L22 22V42H4V22Z" stroke={color} strokeWidth="2.1" strokeLinejoin="round" fill="none"/>
      <rect x="7" y="31" width="5" height="11" rx="1" stroke={color} strokeWidth="1.8" fill="none"/>
      <rect x="14" y="26" width="5" height="5" rx="0.8" stroke={color} strokeWidth="1.6" fill="none"/>
      {/* Right townhouse */}
      <path d="M26 22L35 13L44 22V42H26V22Z" stroke={color} strokeWidth="2.1" strokeLinejoin="round" fill="none"/>
      <rect x="29" y="31" width="5" height="11" rx="1" stroke={color} strokeWidth="1.8" fill="none"/>
      <rect x="36" y="26" width="5" height="5" rx="0.8" stroke={color} strokeWidth="1.6" fill="none"/>
      {/* Shared middle divider */}
      <line x1="24" y1="22" x2="24" y2="42" stroke={color} strokeWidth="1.6" strokeDasharray="2 2" opacity="0.5"/>
      {/* Ground */}
      <line x1="2" y1="42" x2="46" y2="42" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.35"/>
    </svg>
  );
}

function IconArchitectural({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
      {/* Cantilevered / complex roofline house */}
      <path d="M4 28L18 10L32 20L44 14V42H4V28Z" stroke={color} strokeWidth="2.2" strokeLinejoin="round" fill="none"/>
      {/* Floor/ceiling lines suggesting open plan */}
      <line x1="4" y1="34" x2="44" y2="34" stroke={color} strokeWidth="1.4" opacity="0.3" strokeDasharray="3 2"/>
      {/* Door */}
      <rect x="19" y="32" width="8" height="10" rx="1.2" stroke={color} strokeWidth="1.8" fill="none"/>
      {/* Large window */}
      <rect x="6" y="29" width="10" height="8" rx="1" stroke={color} strokeWidth="1.6" fill="none"/>
      <line x1="11" y1="29" x2="11" y2="37" stroke={color} strokeWidth="1.2" opacity="0.45"/>
      {/* Compass / design tool */}
      <circle cx="40" cy="11" r="5.5" stroke={color} strokeWidth="1.6" fill="none"/>
      <line x1="40" y1="6" x2="40" y2="16" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.6"/>
      <line x1="35" y1="11" x2="45" y2="11" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.6"/>
      {/* Ground */}
      <line x1="2" y1="42" x2="46" y2="42" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.35"/>
    </svg>
  );
}

function IconTinyHome({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
      {/* Trailer base */}
      <rect x="6" y="34" width="38" height="6" rx="2" stroke={color} strokeWidth="2" fill="none"/>
      {/* Wheels */}
      <circle cx="14" cy="41" r="4" stroke={color} strokeWidth="2" fill="none"/>
      <circle cx="14" cy="41" r="1.2" fill={color} opacity="0.5"/>
      <circle cx="34" cy="41" r="4" stroke={color} strokeWidth="2" fill="none"/>
      <circle cx="34" cy="41" r="1.2" fill={color} opacity="0.5"/>
      {/* Hitch */}
      <line x1="6" y1="37" x2="2" y2="37" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
      {/* Tiny home body */}
      <rect x="10" y="20" width="30" height="14" rx="1.5" stroke={color} strokeWidth="2" fill="none"/>
      {/* Roof */}
      <path d="M8 20L25 10L42 20" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      {/* Door */}
      <rect x="22" y="26" width="7" height="8" rx="1" stroke={color} strokeWidth="1.8" fill="none"/>
      {/* Window */}
      <rect x="12" y="24" width="7" height="6" rx="0.8" stroke={color} strokeWidth="1.6" fill="none"/>
      <line x1="15.5" y1="24" x2="15.5" y2="30" stroke={color} strokeWidth="1.2" opacity="0.45"/>
    </svg>
  );
}

const categoryIcons = [IconInvestment, IconFirstHome, IconMultiResidential, IconArchitectural, IconTinyHome];

const categories = [
  {
    id: 1,
    title: "INVESTMENT PROPERTIES",
    desc: "High ROI builds with rapid turnaround to maximise rental yields.",
    href: "/contact",
  },
  {
    id: 2,
    title: "LOW-COST, FIRST HOME BUILDER HOMES",
    desc: "Cost-effective framing without compromising strength, squareness, or longevity.",
    href: "/contact",
  },
  {
    id: 3,
    title: "MULTI-RESIDENTIAL",
    desc: "Duplexes, townhouses, and multi-unit developments requiring strict delivery schedules.",
    href: "/contact",
  },
  {
    id: 4,
    title: "ARCHITECTURALLY DESIGNED HOMES",
    desc: "Complex cantilevers, soaring angled ceilings, and expansive open-plan spans.",
    href: "/contact",
  },
  {
    id: 5,
    title: "TINY HOMES",
    desc: "Lightweight, road-legal trailer-ready frames engineered for compact high strength.",
    href: "/contact",
  },
];

// Default index = -1 means no card is active unless hovered
const DEFAULT_ACTIVE = -1;

export default function BuildingJourneyCategories() {
  const [activeIndex, setActiveIndex] = useState<number>(DEFAULT_ACTIVE);

  return (
    <section
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#CBD5E1] overflow-visible select-none"
    >
      {/* Background Architectural Left Structure */}
      <div className="absolute -left-10 top-0 bottom-0 w-80 lg:w-[420px] pointer-events-none opacity-40 z-0">
        <Image
          src="/building-journey-left-structure.png"
          alt="Architectural Steel Frame Structure"
          width={420}
          height={420}
          className="object-contain object-left-top h-full w-auto"
        />
      </div>

      {/* Background Top-Right Blueprint Grid Watermark */}
      <div
        className="absolute right-0 top-0 w-96 h-96 pointer-events-none opacity-[0.04] z-0"
        style={{
          backgroundImage:
            "linear-gradient(#0F1114 1px, transparent 1px), linear-gradient(90deg, #0F1114 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with smooth split-in animation */}
        <SplitAnimatedHeading
          title={
            <>
              IF YOU ARE <span className="text-[#1E63D8]">BUILDING</span>
            </>
          }
          className="max-w-3xl mb-12 sm:mb-16"
        />

        {/* 5 Cards Row */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 items-stretch"
          onMouseLeave={() => setActiveIndex(DEFAULT_ACTIVE)}
        >
          {categories.map((cat, idx) => {
            const isActive = activeIndex === idx;
            const IconComponent = categoryIcons[idx];
            const iconColor = isActive ? "#ffffff" : "#1E63D8";

            return (
              <div
                key={cat.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-[26px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#1E63D8] text-white shadow-[0_20px_48px_rgba(30,99,216,0.42)] -translate-y-3 scale-[1.03] z-20"
                    : "bg-white text-[#0F1114] border border-slate-200 shadow-[0_4px_16px_rgba(15,23,42,0.05)] z-10"
                }`}
              >
                <div>
                  {/* Icon Container */}
                  <div className="w-full flex items-center justify-center mb-5">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isActive ? "bg-white/15" : "bg-blue-50"
                      }`}
                    >
                      <IconComponent color={iconColor} />
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3
                    className={`font-sans font-bold text-sm sm:text-[14px] uppercase tracking-tight text-center leading-snug mb-3 min-h-[40px] flex items-center justify-center transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#0F1114]"
                    }`}
                  >
                    {cat.title}
                  </h3>

                  {/* Card Description */}
                  <p
                    className={`text-xs text-center leading-relaxed font-normal mb-6 transition-colors duration-300 ${
                      isActive ? "text-blue-100" : "text-slate-500"
                    }`}
                  >
                    {cat.desc}
                  </p>
                </div>

                {/* Bottom Circular Action Button */}
                <div className="pt-2 flex justify-center mt-auto">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-white text-[#1E63D8]"
                        : "border border-slate-300 text-slate-600"
                    }`}
                  >
                    <svg
                      className="w-4 h-4 fill-none stroke-current stroke-2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
