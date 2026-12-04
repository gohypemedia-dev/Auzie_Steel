"use client";

import { useState } from "react";
import Image from "next/image";

// Application images — using existing site images as placeholders
// Replace src values with actual AlphaFloor application photos when available
const slides = [
  {
    src: "/who-we-are-building-crisp.jpg",
    alt: "ALPHAFLOOR application — residential ground floor build",
    caption: "Residential Ground Floor",
  },
  {
    src: "/auzie-work/custom-frame-site.webp",
    alt: "ALPHAFLOOR application — steel frame home with concrete floor panel",
    caption: "Steel Frame Home Build",
  },
  {
    src: "/auzie-work/steel-floor-fabrication.webp",
    alt: "ALPHAFLOOR application — floor panel installation",
    caption: "Floor Panel Installation",
  },
  {
    src: "/auzie-work/residential-frame-site.webp",
    alt: "ALPHAFLOOR application — completed concrete floor system",
    caption: "Completed Floor System",
  },
  {
    src: "/auzie-work/fabrication-facility.webp",
    alt: "ALPHAFLOOR application — manufacturing and fabrication",
    caption: "Manufacturing Precision",
  },
];

export default function AlphaFloorSlider() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

  return (
    <div className="relative w-full">
      {/* Main image */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[16/8.5] rounded-[20px] overflow-hidden bg-slate-100 border border-[#CBD5E1] shadow-[0_8px_40px_rgba(15,23,42,0.08)]">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-500 ${
              i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1152px"
              className="object-cover select-none"
              priority={i === 0}
            />
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0F1114]/70 to-transparent px-6 py-5 z-10">
              <span className="text-white font-sans font-medium text-sm sm:text-base tracking-wide">
                {slide.caption}
              </span>
            </div>
          </div>
        ))}

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0F1114] flex items-center justify-center transition-all duration-200 hover:scale-105"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0F1114] flex items-center justify-center transition-all duration-200 hover:scale-105"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-2 mt-5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-6 h-2 bg-[#1E63D8]"
                : "w-2 h-2 bg-[#CBD5E1] hover:bg-slate-400"
            }`}
          />
        ))}
      </div>

      {/* Thumbnail strip */}
      <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
        {slides.map((slide, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`relative aspect-[4/3] rounded-[10px] overflow-hidden border-2 transition-all duration-200 ${
              i === current
                ? "border-[#1E63D8] shadow-[0_0_0_2px_rgba(30,99,216,0.25)]"
                : "border-transparent opacity-60 hover:opacity-90"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 768px) 20vw, 200px"
              className="object-cover select-none"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
