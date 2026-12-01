"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

export interface ProcessStepItem {
  num: number;
  step: string;
  tag: string;
  title: string;
  description: string;
  highlights?: string[];
}

interface OurProcessTimelineProps {
  steps?: ProcessStepItem[];
}

export const defaultProcessSteps: ProcessStepItem[] = [
  {
    num: 1,
    step: "01",
    tag: "CONSULTATION & ALIGNMENT",
    title: "Planning meeting",
    description:
      "We discuss the approved plans that have been drawn up and go through each item in detail to ensure complete architectural alignment.",
    highlights: [
      "Architectural CAD/BIM review",
      "Structural scope verification",
      "Timeline & site requirements",
    ],
  },
  {
    num: 2,
    step: "02",
    tag: "TRANSPARENT PRICING",
    title: "Quote",
    description:
      "We provide you with a comprehensive quote covering all framing, trusses, hardware, and engineering certifications.",
    highlights: [
      "Fixed-price millimetre take-off",
      "Certified engineering documents",
      "All brackets & fixings included",
    ],
  },
  {
    num: 3,
    step: "03",
    tag: "CNC AUTOMATION",
    title: "Manufacturing",
    description:
      "Using our state-of-the-art FrameMac C89, with professional-grade computer systems offering automation, precision design and diverse assembly applications.",
    highlights: [
      "FrameMac C89 CNC precision",
      "Factory pre-punched service holes",
      "100% BlueScope TRUECORE® steel",
    ],
  },
  {
    num: 4,
    step: "04",
    tag: "RAPID TURNAROUND",
    title: "Ready in one week",
    description:
      "Your frame is fully manufactured as per design within one working week, keeping your construction program weeks ahead of schedule.",
    highlights: [
      "5-7 working days production",
      "Factory-squared wall panels",
      "Comprehensive QA checklist",
    ],
  },
  {
    num: 5,
    step: "05",
    tag: "DIRECT SITE LOGISTICS",
    title: "Delivery",
    description:
      "We deliver your frame to site, ready for installation. Nationwide delivery options are available with coordinated crane-truck drop-off.",
    highlights: [
      "Coordinated crane-truck delivery",
      "Colour-coded tagged bundles",
      "Fast & straightforward erection",
    ],
  },
];

export default function OurProcessTimeline({
  steps = defaultProcessSteps,
}: OurProcessTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const beadRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [passedStep, setPassedStep] = useState<number>(0);
  const [trackTop, setTrackTop] = useState<number>(0);
  const [trackHeight, setTrackHeight] = useState<number>(0);

  // Measure track geometry on mount/resize and drive progress via GPU transforms on scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let totalDistance = 0;
    let rafId = 0;
    let rafPending = false;
    let lastActiveIdx = -1;
    let lastPassedIdx = -1;

    const measureTrack = () => {
      const markers = markerRefs.current.filter(Boolean) as HTMLDivElement[];
      if (markers.length < 2) return;

      const containerRect = container.getBoundingClientRect();
      const firstMarker = markers[0].getBoundingClientRect();
      const lastMarker = markers[markers.length - 1].getBoundingClientRect();

      const firstCenterY = firstMarker.top - containerRect.top + firstMarker.height / 2;
      const lastCenterY = lastMarker.top - containerRect.top + lastMarker.height / 2;

      totalDistance = Math.max(0, lastCenterY - firstCenterY);
      if (totalDistance <= 0) return;

      setTrackTop(firstCenterY);
      setTrackHeight(totalDistance);
    };

    const updateProgress = () => {
      rafPending = false;
      const markers = markerRefs.current.filter(Boolean) as HTMLDivElement[];
      if (markers.length < 2 || totalDistance <= 0) return;

      const firstMarker = markers[0].getBoundingClientRect();
      const triggerY = window.innerHeight * 0.62;
      const firstMarkerCenter = firstMarker.top + firstMarker.height / 2;

      const rawProgress = Math.max(
        0,
        Math.min(1, (triggerY - firstMarkerCenter) / totalDistance)
      );
      const finalProgress = rawProgress >= 0.985 ? 1 : rawProgress;

      // Direct GPU-composited DOM updates (zero React re-renders, zero layout reflow)
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${finalProgress})`;
      }
      if (beadRef.current) {
        const yPx = finalProgress * totalDistance;
        beadRef.current.style.transform = `translate3d(-50%, ${yPx}px, 0) translateY(-50%)`;
      }

      // Only trigger React state updates when a discrete step threshold is crossed
      const stepsCount = markers.length - 1;
      const position = finalProgress * stepsCount;
      const activeIdx = Math.min(stepsCount, Math.max(0, Math.floor(position + 0.15)));
      const passedIdx = Math.min(stepsCount, Math.max(0, Math.floor((finalProgress + 0.04) * stepsCount)));

      if (activeIdx !== lastActiveIdx) {
        lastActiveIdx = activeIdx;
        setActiveStep(activeIdx);
      }
      if (passedIdx !== lastPassedIdx) {
        lastPassedIdx = passedIdx;
        setPassedStep(passedIdx);
      }
    };

    const scheduleUpdate = () => {
      if (!rafPending) {
        rafPending = true;
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    const handleResize = () => {
      measureTrack();
      scheduleUpdate();
    };

    // Initial measurement & sync
    measureTrack();
    updateProgress();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
    };
  }, [steps.length]);

  const handleStepClick = useCallback((idx: number) => {
    const card = cardRefs.current[idx];
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-6xl mx-auto py-4">
      {/* ===================================================================
          BACKGROUND AND ACTIVE FILL PROGRESS TRACK
          Exact center-to-center track from Node 1 to Node 5
          =================================================================== */}
      <div
        ref={trackRef}
        aria-hidden="true"
        className="absolute left-6 sm:left-8 md:left-1/2 -translate-x-1/2 w-[3px] bg-[#CBD5E1] rounded-full pointer-events-none"
        style={{
          top: trackTop > 0 ? `${trackTop}px` : "70px",
          height: trackHeight > 0 ? `${trackHeight}px` : "calc(100% - 140px)",
        }}
      >
        {/* Active Filling Progress Line (GPU transform: scaleY) */}
        <div
          ref={fillRef}
          className="w-full h-full bg-gradient-to-b from-[#1E63D8] via-[#2563EB] to-[#3B82F6] rounded-full shadow-[0_0_12px_rgba(30,99,216,0.5)] origin-top will-change-transform"
          style={{ transform: "scaleY(0)" }}
        />

        {/* Glowing Head Bead following scroll progress (GPU translate3d) */}
        <div
          ref={beadRef}
          className="absolute top-0 left-1/2 w-3.5 h-3.5 rounded-full bg-[#1E63D8] border-2 border-white shadow-[0_0_14px_rgba(30,99,216,0.8)] pointer-events-none will-change-transform"
          style={{ transform: "translate3d(-50%, 0px, 0) translateY(-50%)" }}
        />
      </div>

      {/* ===================================================================
          5 PROCESS STEPS (Alternating: 1 Right, 2 Left, 3 Right, 4 Left, 5 Right)
          =================================================================== */}
      <div className="relative">
        {steps.map((item, idx) => {
          const isRight = idx % 2 === 0; // idx 0 = Right, 1 = Left, 2 = Right, 3 = Left, 4 = Right
          // Turn active when the progress line touches or reaches this step
          const isPassed = idx <= passedStep;
          const isCurrent = idx === activeStep;

          return (
            <div
              key={item.num}
              ref={(el) => { cardRefs.current[idx] = el; }}
              className={`relative flex items-center group ${
                idx > 0 ? "mt-4 sm:mt-5 md:-mt-14 lg:-mt-16" : ""
              }`}
            >
              {/* =============================================================
                  STEP NODE MARKER (Serial numbers 1, 2, 3, 4, 5)
                  Positioned with top-1/2 -translate-y-1/2 for dead-center alignment
                  ============================================================= */}
              <div
                ref={(el) => { markerRefs.current[idx] = el; }}
                onClick={() => handleStepClick(idx)}
                role="button"
                tabIndex={0}
                aria-label={`Step ${item.num}: ${item.title}`}
                className={`absolute left-6 sm:left-8 md:left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-mono font-bold text-base sm:text-lg transition-all duration-500 cursor-pointer select-none ${
                  isPassed
                    ? "bg-[#1E63D8] text-white border-2 border-[#1E63D8] shadow-[0_0_24px_rgba(30,99,216,0.45),0_0_0_6px_rgba(30,99,216,0.12)] scale-105"
                    : "bg-[#FAF9F6] text-slate-500 border-2 border-[#CBD5E1] hover:border-[#1E63D8] hover:text-[#1E63D8] shadow-sm"
                }`}
              >
                <span>{item.num}</span>

                {/* Subtle active pulse ping */}
                {isCurrent && (
                  <span className="absolute -inset-1 rounded-full border border-[#1E63D8] animate-ping opacity-40 pointer-events-none" />
                )}
              </div>

              {/* =============================================================
                  DESKTOP HORIZONTAL CONNECTOR STEM
                  Visible only on md: screens
                  ============================================================= */}
              <div
                aria-hidden="true"
                className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] transition-colors duration-500 pointer-events-none ${
                  isPassed ? "bg-[#1E63D8]" : "bg-[#CBD5E1]"
                } ${
                  isRight
                    ? "left-1/2 w-8 lg:w-12"
                    : "right-1/2 w-8 lg:w-12"
                }`}
              />

              {/* =============================================================
                  CONTENT CARD
                  Mobile: pl-16 sm:pl-20 text-left w-full
                  Desktop:
                    - Step 1, 3, 5: md:ml-auto md:w-[calc(50%-42px)] lg:md:w-[calc(50%-54px)] text-left
                    - Step 2, 4:    md:mr-auto md:w-[calc(50%-42px)] lg:md:w-[calc(50%-54px)] text-left md:text-right
                  ============================================================= */}
              <div
                className={`w-full pl-16 sm:pl-20 md:pl-0 ${
                  isRight
                    ? "md:ml-auto md:w-[calc(50%-42px)] lg:md:w-[calc(50%-54px)] md:text-left"
                    : "md:mr-auto md:w-[calc(50%-42px)] lg:md:w-[calc(50%-54px)] md:text-left md:[&_.card-body]:items-end md:[&_.highlights-list]:justify-end"
                }`}
              >
                <div
                  className={`card-body bg-white rounded-[18px] sm:rounded-[20px] p-5 sm:p-6 lg:p-7 border transition-all duration-500 relative flex flex-col ${
                    isPassed
                      ? "border-[#1E63D8] shadow-[0_12px_36px_rgba(30,99,216,0.1)] ring-1 ring-[#1E63D8]/20"
                      : "border-[#CBD5E1] shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:border-[#1E63D8]/50 hover:shadow-md"
                  }`}
                >
                  {/* Step Title */}
                  <h3
                    className={`font-sans font-medium text-lg sm:text-xl md:text-[23px] uppercase tracking-tight leading-snug mb-2 transition-colors duration-300 ${
                      isPassed ? "text-[#0F1114]" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-3.5 max-w-xl">
                    {item.description}
                  </p>

                  {/* Sub-features / High-value Highlights */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="highlights-list pt-3 border-t border-slate-100 flex flex-wrap gap-1.5 text-xs font-medium text-slate-600">
                      {item.highlights.map((hl, hIdx) => (
                        <span
                          key={hIdx}
                          className={`px-2.5 py-1 rounded-md border transition-all duration-300 flex items-center gap-1.5 ${
                            isPassed
                              ? "bg-blue-50/60 border-blue-100 text-slate-700"
                              : "bg-[#FAF9F6] border-[#CBD5E1] text-slate-600"
                          }`}
                        >
                          <span className="text-[#1E63D8] font-bold">✓</span>
                          {hl}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
