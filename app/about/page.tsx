import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import WhatWeDo from "@/components/WhatWeDo";
import BuiltOnTrust from "@/components/BuiltOnTrust";
import SplitAnimatedHeading from "@/components/SplitAnimatedHeading";

export const metadata: Metadata = {
  title: "Steel Frame Manufacturer | About Auzie Steel Adelaide",
  description:
    "Auzie Steel is the leading manufacturer of customisable steel frames for the local building industry. Based in Adelaide, we provide comprehensive design-to-delivery light gauge steel framing.",
};

export default function AboutPage() {
  return (
    <div className="bg-white text-[#0F1114] min-h-screen -mt-20">
      {/* ===================================================================
          0. HERO BANNER: FULL-SCREEN CINEMATIC ABOUT HERO
          =================================================================== */}
      <section className="relative w-full min-h-screen lg:min-h-[100dvh] flex items-end justify-start overflow-hidden pt-24 pb-14 sm:pb-20 lg:pb-24">
        {/* Background Banner Image (Unique to About Page) */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/about-hero-banner.jpg"
            alt="Auzie Steel Adelaide Headquarters & Automated Light Gauge Steel Manufacturing Facility"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center select-none"
          />
          {/* Subtle cinematic gradient overlays for pristine readability and punch */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent z-[1]" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl space-y-6">
            <SplitAnimatedHeading
              align="left"
              headingLevel="h1"
              title={
                <>
                  BUILT ON TRUST.<br className="hidden sm:inline" />{" "}
                  <span className="text-[#3B82F6] font-medium">ENGINEERED</span>{" "}
                  <span className="text-white font-medium">FOR EXCELLENCE.</span>
                </>
              }
              titleClassName="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[42px] font-sans font-medium tracking-tight text-white uppercase leading-[1.14] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
            />

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all hover:-translate-y-0.5"
              >
                Talk To Our Team →
              </Link>
              <a
                href="#steel-frame-manufacturer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all border border-white/25 backdrop-blur-md hover:-translate-y-0.5"
              >
                Discover Our Story ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          1. INTRODUCTION: STEEL FRAME MANUFACTURER
          =================================================================== */}
      <section
        id="steel-frame-manufacturer"
        className="relative w-full bg-[#FAF9F6] border-b border-[#CBD5E1] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Heading and 4 Core Statements */}
            <div className="lg:col-span-7 space-y-6">
              <SplitAnimatedHeading
                align="left"
                headingLevel="h2"
                title={
                  <>
                    STEEL FRAME <span className="text-[#1E63D8]">MANUFACTURER</span>
                  </>
                }
                titleClassName="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.08]"
                className="w-full"
              />

              <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                <p>
                  Auzie Steel is the leading manufacturer of customisable steel frames for the local building industry. Based in Adelaide, we rely on the latest technologies to produce housing frames made from light gauge steel.
                </p>
                <p>
                  Our comprehensive, design to delivery service is what sets us apart. We take care of every aspect of steel frame construction, from manufacturing the frame to delivery directly to site.
                </p>
                <p className="font-medium text-[#0F1114]">
                  We understand the importance of precision, efficiency and budget in every domestic building project.
                </p>
                <p>
                  The majority of our work comes from return clients, and we love to build lasting relationships.
                </p>
              </div>

              {/* Action buttons */}
              <div className="pt-3 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-[0_8px_24px_rgba(30,99,216,0.35)] hover:-translate-y-0.5"
                >
                  Talk To Our Team
                </Link>
                <Link
                  href="/steel-frames"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0F1114] text-xs sm:text-sm font-bold tracking-wider uppercase transition-all border border-[#CBD5E1] shadow-sm hover:-translate-y-0.5"
                >
                  Explore Steel Frames →
                </Link>
              </div>
            </div>

            {/* Right Column: Key Metrics & Feature Visual */}
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden bg-slate-100 border border-[#CBD5E1] shadow-xl">
                <Image
                  src="/framemac-c89-machine.jpg"
                  alt="Auzie Steel Adelaide manufacturing facility and FrameMac roll-forming equipment"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent z-[1]" />
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1E63D8] text-white text-[11px] font-mono font-bold tracking-wider uppercase mb-1.5">
                    Adelaide Facility
                  </div>
                  <h3 className="font-sans font-bold text-base sm:text-lg leading-snug">
                    State-of-the-Art Automated Roll-Forming
                  </h3>
                  <p className="text-xs text-slate-200 mt-1">
                    Light gauge steel precision manufacturing direct to local builders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. PHOTOS: FACTORY AND TEAM (Client to supply)
          =================================================================== */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#CBD5E1]">
        <SplitAnimatedHeading
          title={
            <>
              OUR FACTORY &amp; <span className="text-[#1E63D8]">TEAM</span>
            </>
          }
          subtitle="Take a look inside our specialized Adelaide manufacturing plant and meet the crew committed to building lasting relationships with local Australian builders."
          className="max-w-3xl mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Card 1: Factory */}
          <div className="group bg-white rounded-[20px] border border-[#CBD5E1] overflow-hidden shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_40px_rgba(30,99,216,0.12)] hover:border-[#1E63D8] transition-all duration-300 flex flex-col justify-between">
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
              <Image
                src="/built-on-trust-manufacturer-hd.jpg"
                alt="Auzie Steel Adelaide light gauge steel manufacturing factory"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 select-none"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#0F1114]/85 backdrop-blur-sm text-white text-[11px] font-mono font-bold tracking-wider uppercase">
                Adelaide Factory
              </div>
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="font-sans font-bold text-xl uppercase tracking-tight text-[#0F1114] group-hover:text-[#1E63D8] transition-colors leading-snug mb-2.5">
                Automated Manufacturing Plant
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Equipped with cutting-edge CNC roll-forming equipment to produce millimetre-accurate wall panels, roof trusses, and floor joists.
              </p>
            </div>
          </div>

          {/* Card 2: Team */}
          <div className="group bg-white rounded-[20px] border border-[#CBD5E1] overflow-hidden shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_40px_rgba(30,99,216,0.12)] hover:border-[#1E63D8] transition-all duration-300 flex flex-col justify-between">
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
              <Image
                src="/built-on-trust-delivery-hd.jpg"
                alt="Auzie Steel team and direct site logistics delivery in South Australia"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 select-none"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#0F1114]/85 backdrop-blur-sm text-white text-[11px] font-mono font-bold tracking-wider uppercase">
                Dedicated Team
              </div>
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="font-sans font-bold text-xl uppercase tracking-tight text-[#0F1114] group-hover:text-[#1E63D8] transition-colors leading-snug mb-2.5">
                Design, Fabrication &amp; Delivery Crew
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Our in-house 3D detailing technicians, CNC operators, and logistics specialists ensure seamless delivery directly to your building site.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. WHAT WE DO (Reused from Home Page)
          =================================================================== */}
      <WhatWeDo />

      {/* ===================================================================
          4. WHY CHOOSE AUZIE STEEL? (Reused from Home Page)
          =================================================================== */}
      <BuiltOnTrust />

      {/* ===================================================================
          5. BOTTOM CALL TO ACTION
          =================================================================== */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#FAF9F6] text-[#0F1114] rounded-[20px] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-lg border border-[#CBD5E1]">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1E63D8]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <SplitAnimatedHeading
              title={
                <>
                  Build Lasting Relationships With <span className="text-[#1E63D8]">Auzie Steel</span>
                </>
              }
              titleClassName="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight text-[#0F1114]"
              subtitle="From approved architectural plans to final site drop-off, our team delivers the precision, efficiency, and budget certainty your projects need."
              subtitleClassName="text-sm sm:text-base text-slate-600 leading-relaxed font-normal"
            />
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-xl hover:shadow-blue-500/25 hover:-translate-y-0.5"
              >
                REQUEST A PROJECT QUOTE
              </Link>
              <Link
                href="/steel-frames"
                className="px-8 py-4 rounded-full bg-white hover:bg-slate-50 text-[#0F1114] text-xs sm:text-sm font-bold tracking-wider uppercase transition-all border border-[#CBD5E1] hover:border-[#1E63D8] hover:text-[#1E63D8] shadow-sm hover:-translate-y-0.5"
              >
                VIEW STEEL FRAMES →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
