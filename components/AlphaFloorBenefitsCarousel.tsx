"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

export interface BenefitItem {
  title: string;
  body: string;
  icon: React.ReactNode;
}

interface AlphaFloorBenefitsCarouselProps {
  benefits: BenefitItem[];
}

export default function AlphaFloorBenefitsCarousel({
  benefits,
}: AlphaFloorBenefitsCarouselProps) {
  const total = benefits.length; // 6 cards

  // activeIndex tracks which card (0..total-1) is in the center
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-play effect: advances every 3.8 seconds when not hovered
  useEffect(() => {
    if (isPaused) return;

    autoPlayTimerRef.current = setInterval(() => {
      nextSlide();
    }, 3800);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isPaused, nextSlide]);

  // Compute the 3 currently visible cards: Left, Center, Right
  // Center is activeIndex.
  // Left is (activeIndex - 1 + total) % total.
  // Right is (activeIndex + 1) % total.
  const leftIndex = (activeIndex - 1 + total) % total;
  const centerIndex = activeIndex;
  const rightIndex = (activeIndex + 1) % total;

  const visibleCards = [
    { item: benefits[leftIndex], originalIndex: leftIndex, position: "left" as const },
    { item: benefits[centerIndex], originalIndex: centerIndex, position: "center" as const },
    { item: benefits[rightIndex], originalIndex: rightIndex, position: "right" as const },
  ];

  return (
    <div
      className="relative w-full max-w-7xl mx-auto py-6 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Left Navigation Arrow (Positioned on Left Edge of Section) */}
      <button
        onClick={prevSlide}
        aria-label="Previous Benefit"
        className="absolute left-0 sm:left-1 lg:-left-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-[#1E63D8] text-[#0F1114] hover:text-white border border-[#CBD5E1] hover:border-[#1E63D8] flex items-center justify-center shadow-[0_4px_16px_rgba(15,23,42,0.12)] hover:shadow-xl transition-all duration-200 active:scale-95 cursor-pointer"
      >
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5 fill-none stroke-current stroke-2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
      </button>

      {/* Right Navigation Arrow (Positioned on Right Edge of Section) */}
      <button
        onClick={nextSlide}
        aria-label="Next Benefit"
        className="absolute right-0 sm:right-1 lg:-right-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-[#1E63D8] text-[#0F1114] hover:text-white border border-[#CBD5E1] hover:border-[#1E63D8] flex items-center justify-center shadow-[0_4px_16px_rgba(15,23,42,0.12)] hover:shadow-xl transition-all duration-200 active:scale-95 cursor-pointer"
      >
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5 fill-none stroke-current stroke-2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>
      </button>

      {/* 3-Cards Carousel Stage */}
      <div className="relative overflow-visible px-8 sm:px-12 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7 items-center">
          {visibleCards.map(({ item, originalIndex, position }) => {
            const isCenter = position === "center";

            return (
              <div
                key={`${originalIndex}-${position}`}
                onClick={() => {
                  if (position === "left") prevSlide();
                  if (position === "right") nextSlide();
                }}
                className={`transition-all duration-500 ease-out cursor-pointer rounded-[22px] p-6 sm:p-7 lg:p-8 flex flex-col justify-between border ${
                  isCenter
                    ? "bg-white border-[#1E63D8] shadow-[0_22px_50px_rgba(30,99,216,0.18),0_0_0_1.5px_rgba(30,99,216,0.35)] scale-[1.03] lg:scale-105 z-20 opacity-100 -translate-y-2"
                    : "bg-white/95 border-slate-200 shadow-[0_6px_22px_rgba(15,23,42,0.05)] scale-95 z-10 opacity-75 hover:opacity-95 hover:border-slate-300 translate-y-0 hidden md:flex"
                }`}
                style={{
                  minHeight: "310px",
                }}
              >
                <div>
                  {/* Icon */}
                  <div className="mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                        isCenter
                          ? "bg-[#1E63D8]/10 text-[#1E63D8]"
                          : "bg-blue-50/80 text-[#1E63D8]"
                      }`}
                    >
                      {item.icon}
                    </div>
                  </div>

                  {/* Title — NO serial numbers */}
                  <h3
                    className={`font-sans font-bold uppercase tracking-tight leading-snug mb-3 transition-colors duration-300 ${
                      isCenter
                        ? "text-lg sm:text-[19px] text-[#0F1114]"
                        : "text-base sm:text-[17px] text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Description Body */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
