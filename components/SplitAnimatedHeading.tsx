"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SplitAnimatedHeadingProps {
  title?: React.ReactNode;
  children?: React.ReactNode;
  subtitle?: React.ReactNode;
  tag?: React.ReactNode;
  align?: "center" | "left" | "right";
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  headingLevel?: "h1" | "h2" | "h3";
}

export default function SplitAnimatedHeading({
  title,
  children,
  subtitle,
  tag,
  align = "center",
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  headingLevel = "h2",
}: SplitAnimatedHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);

  const displayTitle = title || children;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Gracefully handle reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const offset = isMobile ? "18vw" : "12vw";

      // 1. Tag (if present): fade in up smoothly
      if (tagRef.current) {
        gsap.fromTo(
          tagRef.current,
          { y: -16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: container,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 2. Title: slides in smoothly from the LEFT (-offset)
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { x: `-${offset}`, opacity: 0 },
          {
            x: "0vw",
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: container,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 3. Subtitle: slides in smoothly from the RIGHT (+offset)
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { x: offset, opacity: 0 },
          {
            x: "0vw",
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: container,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  const alignClasses =
    align === "left"
      ? "text-left items-start"
      : align === "right"
      ? "text-right items-end"
      : "text-center items-center mx-auto";

  const defaultTitleClasses =
    "font-sans font-medium uppercase tracking-tight text-[#0F1114] text-2xl sm:text-3xl md:text-4xl lg:text-[46px] leading-[1.12]";

  const defaultSubtitleClasses =
    "mt-3.5 text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-normal max-w-3xl";

  const HeadingTag = headingLevel;

  return (
    <div
      ref={containerRef}
      className={`overflow-x-clip overflow-y-visible flex flex-col ${alignClasses} ${className}`}
    >
      {/* Optional Tag */}
      {tag && (
        <div ref={tagRef} className="mb-3">
          {tag}
        </div>
      )}

      {/* Title sliding in from LEFT */}
      {displayTitle && (
        <HeadingTag
          ref={titleRef}
          className={`${defaultTitleClasses} ${titleClassName}`}
        >
          {displayTitle}
        </HeadingTag>
      )}

      {/* Subtitle sliding in from RIGHT */}
      {subtitle && (
        <p
          ref={subtitleRef}
          className={`${defaultSubtitleClasses} ${subtitleClassName}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
