"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubmitted(true);
    }
  };

  return (
    <footer className="w-full flex flex-col font-sans select-none overflow-visible">
      {/* =====================================================================
          MAIN FOOTER: ELECTRIC BLUE (#3168ff)
          ===================================================================== */}
      <section className="relative z-10 w-full bg-[#3168ff] text-white pt-14 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 overflow-hidden">
        {/* Aligned with Navbar Logo Guideline across all breakpoints */}
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16">
          {/* Top Row: Auzie Steel Brand Header on Left, Newsletter Form on Right */}
          <div className="mb-10 sm:mb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 sm:gap-10">
            {/* Left: Brand Identity */}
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

            {/* Right: Newsletter Subscription */}
            <div className="w-full lg:max-w-md xl:max-w-lg">
              <span className="block text-[11px] font-mono font-bold tracking-widest text-white/80 uppercase mb-1.5">
                NEWSLETTER
              </span>
              <h4 className="text-base sm:text-lg font-sans font-medium text-white tracking-tight leading-snug mb-2.5">
                Subscribe for engineering insights &amp; project updates.
              </h4>

              {newsletterSubmitted ? (
                <div className="px-5 py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-medium">
                  ✓ Thank you for subscribing to Auzie Steel updates!
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 sm:px-5 py-3 rounded-full bg-white/15 hover:bg-white/20 focus:bg-white/25 border border-white/30 focus:border-white text-white placeholder:text-white/60 text-xs sm:text-sm outline-none backdrop-blur-sm transition-all"
                  />
                  <button
                    type="submit"
                    className="px-6 sm:px-7 py-3 rounded-full bg-white text-[#1E63D8] hover:bg-blue-50 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md shrink-0 cursor-pointer active:scale-95"
                  >
                    SUBSCRIBE
                  </button>
                </form>
              )}

              <span className="block text-[11px] text-white/65 mt-2">
                No spam. Unsubscribe anytime.
              </span>
            </div>
          </div>

          {/* 5 Clean Columns Grid (Underneath the Brand Header & Newsletter) */}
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
                    href="mailto:auziesteel@gmail.com"
                    className="hover:underline text-white block break-all font-medium"
                  >
                    auziesteel@gmail.com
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
            5. DIVIDER & BOTTOM ROW (Exact Copyright, Credits & Social Media)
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

              {/* Website Credits */}
              <span className="text-white/85">
                Website by <strong className="text-white font-semibold">Go Hype Media</strong>
              </span>

              <span className="hidden md:inline text-white/40">|</span>

              {/* Pipe Separated Legal Links */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-white/80">
                <Link
                  href="/privacy-policy"
                  className="hover:underline hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <span className="text-white/40">|</span>
                <Link
                  href="/terms-and-conditions"
                  className="hover:underline hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
                <span className="text-white/40">|</span>
                <Link
                  href="/contact"
                  className="hover:underline hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right: Circular Social Media Icons (Facebook, Instagram, LinkedIn) */}
            <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto pt-2 sm:pt-0">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-white/80 hover:bg-white hover:text-[#3168ff] text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-white/80 hover:bg-white hover:text-[#3168ff] text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-white/80 hover:bg-white hover:text-[#3168ff] text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c-.92 0-1.66-.74-1.66-1.66 0-.92.74-1.66 1.66-1.66.92 0 1.66.74 1.66 1.66 0 .92-.74 1.66-1.66 1.66m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
