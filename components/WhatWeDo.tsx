"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceSlide {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  details: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const services: ServiceSlide[] = [
  {
    id: "custom-designs",
    number: "01",
    title: "Custom Designs",
    tagline: "3D CAD & BIM Digital Precision",
    description:
      "We engineer custom light gauge steel frames directly from CAD/BIM models to millimetre accuracy.",
    details:
      "Every residential and commercial project begins with detailed 3D CAD/BIM modelling in our Adelaide engineering office. We convert your architectural drawings into fully engineered steel wall frames, floor joists, and roof trusses—complete with pre-punched service holes for plumbing and electrical trades.",
    highlights: [
      "Millimetre-accurate 3D CAD/BIM detailing",
      "Customised for complex cantilevers & wide spans",
      "Compliant with AS/NZS 4600 & the National Construction Code (NCC)",
    ],
    imageSrc: "/auzie-work/custom-frame-site.webp",
    imageAlt: "Custom light gauge steel home framing design",
    href: "/steel-frames",
  },
  {
    id: "fabrications",
    number: "02",
    title: "Fabrication",
    tagline: "High-Tensile BlueScope TRUECORE® Steel",
    description:
      "Automated CNC roll-formed structural steel that will never rot, warp, twist, shrink or sag over decades of building life.",
    details:
      "Our Kilkenny manufacturing plant uses automated CNC roll-forming lines to fabricate high-tensile BlueScope TRUECORE® steel framing. Each frame member is precision-cut, dimpled, and labelled in-house so it stays straight and true without timber shrinkage or termite risk.",
    highlights: [
      "100% Australian BlueScope TRUECORE® steel",
      "Non-combustible & 100% termite proof",
      "Automated CNC precision with minimal material waste",
    ],
    imageSrc: "/auzie-work/fabrication-facility.webp",
    imageAlt: "Automated light gauge steel frame fabrication facility",
    href: "/steel-frames",
  },
  {
    id: "installations",
    number: "03",
    title: "Installation",
    tagline: "Rapid Site Assembly & Erection",
    description:
      "Sequenced, colour-coded framing packs arrive ready for rapid on-site assembly with minimal crane time and manual labour.",
    details:
      "Because every frame is pre-engineered and factory-assembled to exact tolerances, on-site erection is fast and straightforward. Clear assembly drawings and colour-coded tagged bundles help carpenters and framing crews stand multi-storey structures in days rather than weeks.",
    highlights: [
      "Colour-coded tagged bundles for fast identification",
      "Pre-punched service conduits save trade time",
      "Lightweight handling reduces crane & labour costs",
    ],
    imageSrc: "/auzie-work/frame-installation.webp",
    imageAlt: "Easy installation of light gauge steel frames on site",
    href: "/steel-frames",
  },
  {
    id: "our-promise",
    number: "04",
    title: "Our Promise",
    tagline: "On-Time Guaranteed Direct Logistics",
    description:
      "We deliver precision-engineered steel framing directly to site by crane truck, on schedule.",
    details:
      "From initial quotation through to final crane-truck drop-off, Auzie Steel is committed to reliable communication and dependable delivery programmes across Greater Adelaide and regional South Australia. Your framing arrives sequenced and ready to stand on time.",
    highlights: [
      "Coordinated crane-truck delivery direct to slab",
      "Dedicated Adelaide engineering & customer support",
      "Transparent pricing with no hidden extras",
    ],
    imageSrc: "/auzie-work/frame-transport.webp",
    imageAlt: "On-time delivery of steel frames direct to site",
    href: "/contact",
  },
];

export default function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const svcRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<ServiceSlide | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const svc = svcRef.current;
    const view = viewRef.current;
    const track = trackRef.current;

    if (!section || !svc || !view || !track) return;

    const count = services.length;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          phone: "(max-width: 640px)",
          larger: "(min-width: 641px)",
        },
        (context) => {
          const isPhone = !!context.conditions?.phone;
          const offset = window.innerWidth <= 768 ? "12vw" : "18vw";

          // 1. Intro Title: slides in from left (-18vw)
          gsap.fromTo(
            ".svc-intro .title",
            { x: `-${offset}`, opacity: 0 },
            {
              x: "0vw",
              opacity: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".svc-intro",
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // 2. Intro Paragraph: slides in from right (+18vw)
          gsap.fromTo(
            ".svc-intro .para",
            { x: offset, opacity: 0 },
            {
              x: "0vw",
              opacity: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".svc-intro",
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // 3. Main Horizontal Pinned Stage (Exact Royal Rising Architecture)
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: svc,
              start: "top top",
              end: () => `+=${window.innerHeight * (count + 0.6)}`,
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Phase A: Scale up viewport from 0.92 (mobile) / 0.65 (desktop) into fullscreen
          tl.fromTo(
            view,
            {
              scale: isPhone ? 0.92 : 0.65,
              borderRadius: isPhone ? "16px" : "28px",
            },
            {
              scale: 1,
              borderRadius: "0px",
              duration: 1,
              ease: "power1.inOut",
            },
            0
          );

          // Phase B: Content reveal
          tl.fromTo(
            ".svc__label p",
            { opacity: isPhone ? 1 : 0 },
            { opacity: 1, duration: 0.35 },
            0.7
          );

          // Phase C: Horizontal pan across the track
          tl.fromTo(
            track,
            { xPercent: 0 },
            {
              xPercent: (-100 * (count - 1)) / count,
              duration: count - 1,
            },
            1
          );

          tl.to({}, { duration: 0.2 });

          // Increase image & text opacity as user reaches the cards stage
          gsap.fromTo(
            ".svc__img",
            { opacity: 0.4 },
            {
              opacity: 1,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: svc,
                start: "top 65%",
                toggleActions: "play none none reverse",
              },
            }
          );
          gsap.fromTo(
            ".svc__label",
            { opacity: 0.4 },
            {
              opacity: 1,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: svc,
                start: "top 65%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      );
    }, section);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  const count = services.length;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="services relative w-full bg-[#FAF9F6] text-[#0F1114] select-none border-b border-[#CBD5E1] pb-14 sm:pb-20 lg:pb-28"
    >
      {/* ===================================================================
          1. INTRO HEADER (Royal Rising Split Slide-in Animation)
          =================================================================== */}
      <div className="svc-intro w-full px-4 sm:px-6 lg:px-8 pt-16 sm:pt-28 lg:pt-44 pb-10 sm:pb-16 lg:pb-20 text-center flex flex-col items-center overflow-hidden">
        <h2 className="title font-sans font-medium uppercase tracking-tight text-[#0F1114] text-2xl sm:text-3xl md:text-4xl lg:text-[48px] mb-3 sm:mb-6">
          OUR <span className="text-[#1E63D8]">SERVICES</span>
        </h2>
        <p className="para text-slate-600 text-xs sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
          Working across disciplines of light gauge steel architecture, precision CAD/BIM engineering,
          automated roll-forming, and rapid on-site logistics, the dedicated team at Auzie Steel
          conceives, details, and delivers robust structural framing projects under one roof.
        </p>
      </div>

      {/* ===================================================================
          2. PINNED HORIZONTAL STAGE (Exact Royal Rising .svc & .svc__view)
          =================================================================== */}
      <div
        ref={svcRef}
        className="svc relative w-full h-screen overflow-hidden bg-[#FAF9F6] mt-2 sm:-mt-8 lg:-mt-12"
      >
        <div
          ref={viewRef}
          className="svc__view absolute inset-0 overflow-hidden will-change-transform bg-slate-950 shadow-2xl"
          style={{ transformOrigin: "50% 50%" }}
        >
          {/* Horizontal Pan Track */}
          <div
            ref={trackRef}
            className="svc__track h-full flex will-change-transform"
            style={{ width: `${100 * count}%` }}
          >
            {services.map((service) => (
              <article
                key={service.id}
                onClick={() => setSelectedService(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
                aria-label={`View details about ${service.title}`}
                className="svc__slide relative h-full flex-1 overflow-hidden group cursor-pointer"
              >
                {/* Background Architectural Image */}
                <div className="svc__img absolute inset-0">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="100vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                </div>

                {/* Cinematic Tint / Dark Shade */}
                <div className="svc__shade absolute inset-0 bg-slate-950/35 transition-colors duration-300 group-hover:bg-slate-950/25" />

                {/* Floating Centered Service Card Information */}
                <div className="svc__label absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 gap-4 sm:gap-6 text-white">
                  {/* Title */}
                  <h3 className="font-sans font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[48px] uppercase tracking-tight text-white max-w-4xl leading-[1.08] drop-shadow-lg">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed drop-shadow-md">
                    {service.description}
                  </p>

                  {/* Clickable Hint Pill */}
                  <span className="mt-1 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white text-xs font-bold uppercase tracking-wider transition-all group-hover:scale-105">
                    View Details →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white text-[#0F1114] rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            <div className="relative h-48 sm:h-56 w-full">
              <Image
                src={selectedService.imageSrc}
                alt={selectedService.imageAlt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F1114] flex items-center justify-center font-bold text-lg shadow-md cursor-pointer"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-300 block mb-1">
                  {selectedService.number} · {selectedService.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-sans font-medium uppercase tracking-tight">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {selectedService.details}
              </p>

              <ul className="space-y-2.5">
                {selectedService.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="text-[#1E63D8] font-bold mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                <Link
                  href={selectedService.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  Explore More →
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0F1114] hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
