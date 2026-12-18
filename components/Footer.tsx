"use client";

import { useState } from "react";
import Link from "next/link";
import { contactEmail } from "@/data/contactDetails";
import { useEmailSubmission } from "./useEmailSubmission";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const { isSending, status, setStatus, submit } = useEmailSubmission();

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const consent = new FormData(form).has("consent");
    if (await submit({ kind: "newsletter", email: newsletterEmail, consent }, "Thanks! Your subscription request has been submitted.")) {
      setNewsletterEmail("");
      form.reset();
    }
  };

  return (
    <footer className="w-full flex flex-col font-sans select-none overflow-visible">
      <section aria-labelledby="newsletter-heading" className="relative z-10 w-full bg-[#f3f3f3] px-4 text-[#111111] sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
        <div className="grid items-start gap-4 border-b border-[#b8b6b3] py-10 sm:py-12 xl:grid-cols-[1fr_1fr_1.65fr] xl:gap-8 xl:px-8 xl:py-14 2xl:gap-10 2xl:px-12 2xl:py-16">
          <h2 id="newsletter-heading" className="text-lg font-extrabold uppercase tracking-[0.14em] xl:mt-3 xl:border-l xl:border-[#111111] xl:pl-5 2xl:text-xl">
            Join our newsletter
          </h2>
          <p className="max-w-md text-base leading-relaxed xl:mt-1 xl:border-l xl:border-[#b8b6b3] xl:pl-7 2xl:pl-9">
            Get engineering insights and project updates from Auzie Steel.
          </p>
          <form onSubmit={handleNewsletterSubmit} onChange={() => setStatus(undefined)} className="min-w-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                disabled={isSending}
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-full border border-[#b8b6b3] bg-transparent px-6 py-4 text-base placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              />
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-5 rounded-full bg-[#111111] px-8 py-4 font-bold text-white transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {isSending ? "Sending…" : "Subscribe"} <span aria-hidden="true" className="text-xl leading-none">→</span>
              </button>
            </div>
            <label className="mt-4 flex cursor-pointer items-start gap-2.5 font-sans! text-sm leading-5 normal-case! tracking-normal! sm:text-base">
              <input type="checkbox" name="consent" required disabled={isSending} className="mt-0.5 size-4 shrink-0 accent-[#1E63D8]" />
              <span>I agree to receive marketing emails from Auzie Steel.</span>
            </label>
            {status && (
              <p role={status.error ? "alert" : "status"} className={status.error ? "mt-2 text-sm text-red-700" : "mt-2 text-sm text-green-800"}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* =====================================================================
          MAIN FOOTER: ELECTRIC BLUE (#3168ff)
          ===================================================================== */}
      <section className="relative z-10 w-full bg-[#3168ff] text-white pt-14 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 overflow-hidden">
        {/* Aligned with Navbar Logo Guideline across all breakpoints */}
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          {/* Auzie Steel brand header */}
          <div className="mb-10 sm:mb-14">
            <div className="flex flex-col justify-center max-w-lg">
              <Link href="/" className="inline-block group">
                <span className="text-3xl sm:text-4xl lg:text-[44px] font-sans font-medium tracking-tight text-white uppercase block leading-none">
                  AUZIE STEEL
                </span>
                <span className="block text-white/95 text-xs sm:text-[13px] !font-sans font-medium tracking-wide mt-2">
                  Auzie Steel — Light Gauge Steel
                </span>
              </Link>
              <p className="text-white/85 text-xs sm:text-sm !font-sans font-normal mt-2.5 max-w-md leading-relaxed">
                We are the builder&apos;s choice in steel framing. Precision light gauge steel engineered for residential and commercial builds across Australia.
              </p>
            </div>
          </div>

          {/* 5 Clean Columns Grid (Underneath the Brand Header) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-8 xl:gap-12 pt-2">
            {/* Column 1: Systems */}
            <div className="space-y-3.5">
              <h3 className="text-base !font-sans font-medium text-white tracking-tight">
                Steel Systems
              </h3>
              <ul className="space-y-2 text-sm text-white/95 !font-sans">
                <li>
                  <Link href="/steel-frames" className="hover:underline transition-colors block">
                    Light Gauge Steel Frames
                  </Link>
                </li>
                <li>
                  <Link href="/alpha-floor" className="hover:underline transition-colors block">
                    Alpha Floor System
                  </Link>
                </li>
                <li>
                  <Link href="/steel-frames" className="hover:underline transition-colors block">
                    Roof Trusses
                  </Link>
                </li>
                <li>
                  <Link href="/steel-frames" className="hover:underline transition-colors block">
                    Wall Framing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Capabilities */}
            <div className="space-y-3.5">
              <h3 className="text-base !font-sans font-medium text-white tracking-tight">
                Capabilities
              </h3>
              <ul className="space-y-2 text-sm text-white/95 !font-sans">
                <li>
                  <Link href="/steel-frames" className="hover:underline transition-colors block">
                    CAD/BIM Custom Engineering
                  </Link>
                </li>
                <li>
                  <Link href="/steel-frames" className="hover:underline transition-colors block">
                    Automated CNC Fabrication
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline transition-colors block">
                    Rapid On-Site Delivery
                  </Link>
                </li>
                <li>
                  <Link href="/steel-frames" className="hover:underline transition-colors block">
                    Australian Standards Certified
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Details & Factory Address */}
            <div className="space-y-3.5">
              <h3 className="text-base !font-sans font-medium text-white tracking-tight">
                Contact &amp; Factory
              </h3>
              <div className="space-y-3 text-sm text-white/95 !font-sans">
                {/* Phone */}
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/70 font-semibold mb-0.5">
                    Phone
                  </span>
                  <a
                    href="tel:+61434287537"
                    className="hover:underline text-base font-bold text-white tracking-wide block"
                  >
                    +61 434 287 537
                  </a>
                </div>

                {/* Email */}
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/70 font-semibold mb-0.5">
                    Email
                  </span>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="hover:underline text-white block break-all font-medium"
                  >
                    {contactEmail}
                  </a>
                </div>

                {/* Address */}
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/70 font-semibold mb-0.5">
                    Factory &amp; Office
                  </span>
                  <p className="text-white/90 leading-snug font-normal">
                    23B Humphries Tce,
                    <br />
                    Kilkenny SA 5009, Australia
                  </p>
                </div>
              </div>
            </div>

            {/* Column 4: Quick Links / Pages */}
            <div className="space-y-3.5">
              <h3 className="text-base !font-sans font-medium text-white tracking-tight">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-white/95 !font-sans">
                <li>
                  <Link href="/about" className="hover:underline transition-colors block">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/faqs" className="hover:underline transition-colors block">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:underline transition-colors block">
                    News &amp; Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:underline transition-colors block">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 5: Enquiries */}
            <div className="space-y-3.5">
              <h3 className="text-base !font-sans font-medium text-white tracking-tight">
                Enquiries
              </h3>
              <ul className="space-y-2 text-sm text-white/95 !font-sans">
                <li>
                  <Link href="/contact" className="hover:underline transition-colors block">
                    Request a Quote
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline transition-colors block">
                    Engineering Consultation
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline transition-colors block">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ===================================================================
            4. FULL-WIDTH TRUE END-TO-END WATERMARK: "AUZIE STEEL"
            (Spans 100% of screen width from far left edge to right edge, with 'L' 5px from screen edge)
            With Continuous Luxury Steel Shimmer Animation (Reference: delan.in)
            =================================================================== */}
        <div
          className="w-full overflow-hidden select-none pointer-events-none mt-10 sm:mt-14 mb-6 sm:mb-8 pr-[5px]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 125"
            className="w-full h-auto block overflow-visible"
          >
            <defs>
              {/* Shimmer light beam: angled sweep across the steel typography */}
              <linearGradient
                id="auzie-footer-shimmer-beam"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="25%"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="25%" stopColor="#ffffff" stopOpacity="0.05" />
                <stop offset="45%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="75%" stopColor="#ffffff" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              {/* Exact text mask - keeps exact typography, size, and glyph spacing */}
              <mask
                id="auzie-footer-text-mask"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1000"
                height="125"
              >
                <text
                  x="0"
                  y="108"
                  textLength="1000"
                  lengthAdjust="spacingAndGlyphs"
                  className="font-sans font-black uppercase"
                  fill="#ffffff"
                  style={{
                    fontSize: "135px",
                    fontWeight: 900,
                    fontFamily: "var(--font-inter), sans-serif",
                  }}
                >
                  AUZIE STEEL
                </text>
              </mask>
            </defs>

            {/* Base Watermark Text (Untouched appearance, color & 135px size) */}
            <text
              x="0"
              y="108"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              className="font-sans font-black uppercase"
              fill="rgba(255, 255, 255, 0.085)"
              style={{
                fontSize: "135px",
                fontWeight: 900,
                fontFamily: "var(--font-inter), sans-serif",
              }}
            >
              AUZIE STEEL
            </text>

            {/* Continuous Shimmer Light Sweep Layer */}
            <g mask="url(#auzie-footer-text-mask)">
              <rect
                x="-500"
                y="0"
                width="500"
                height="125"
                fill="url(#auzie-footer-shimmer-beam)"
              >
                <animate
                  attributeName="x"
                  from="-500"
                  to="1000"
                  dur="4.5s"
                  repeatCount="indefinite"
                />
              </rect>
            </g>
          </svg>
        </div>

        {/* ===================================================================
            5. DIVIDER & BOTTOM ROW
            =================================================================== */}
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          <div className="w-full h-px bg-white/20 mb-6 sm:mb-8" />

          <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 sm:gap-8 text-xs text-white/90 !font-sans">
            {/* Left: Copyright + Website Credits + Legal Links */}
            <div className="flex flex-col md:flex-row flex-wrap items-start md:items-center gap-3 sm:gap-4 md:gap-5">
              {/* Copyright */}
              <span className="font-medium text-white">
                © 2026 Auzie Steel. All rights reserved.
              </span>

              <span className="hidden md:inline text-white/40">|</span>

              <span>ABN 70 704 337 637</span>
              <span>ACN 704 337 637</span>
              <span>Imagery is illustrative.</span>

              {/* Website Credits */}
              <span className="text-white/85">
                Website by <strong className="text-white font-semibold">Go Hype Media</strong>
              </span>

              <span className="hidden md:inline text-white/40">|</span>

              {/* Contact Link */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-white/80">
                <Link
                  href="/contact"
                  className="hover:underline hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
                <Link href="/terms-and-conditions" className="hover:underline hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
                <Link href="/privacy-policy" className="hover:underline hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </footer>
  );
}
