import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SteelSolutionsHangingCards from "@/components/SteelSolutionsHangingCards";
import OurProcessTimeline from "@/components/OurProcessTimeline";
import BuildingJourneyCategories from "@/components/BuildingJourneyCategories";
import SplitAnimatedHeading from "@/components/SplitAnimatedHeading";

export const metadata: Metadata = {
  title: "Steel Frames for Domestic Building Projects | Auzie Steel",
  description:
    "Lightweight, durable steel frame homes bespoke for Australian domestic builds. Precision cold formed and hot rolled steel frames manufactured with state-of-the-art FrameMac C89.",
};

export default function SteelFramesPage() {
  const solutions = [
    {
      title: "Steel floor joists",
      description:
        "Engineered for high load-bearing capacity and rigidity. Factory-punched service openings eliminate on-site drilling, giving trades fast pass-through for plumbing and electrical services while providing squeak-free underfoot performance.",
      image: "/auzie-work/residential-frame-site.webp",
      points: [
        "Rigid, squeak-free floor systems",
        "Factory-punched service conduits",
        "Seamless integration with concrete slabs or piers",
      ],
    },
    {
      title: "Steel roof trusses",
      description:
        "High-strength, lightweight roof trusses designed to span wide open-plan living areas without sagging or requiring costly internal load-bearing walls. Non-combustible for full compliance with Australian bushfire standards.",
      image: "/why-choose-customisable-sub.jpg",
      points: [
        "Clear spans for expansive living areas",
        "Lightweight for rapid crane or manual hoisting",
        "100% termite proof & non-combustible (AS 3959)",
      ],
    },
    {
      title: "Steel wall frames",
      description:
        "Factory-assembled precision wall panels made to exact CAD/BIM tolerances. Perfectly straight and true, guaranteed not to warp, bow, twist, or shrink over decades of building life.",
      image: "/3d-steel-frame-zoomout-2.jpg",
      points: [
        "Load-bearing & non-load-bearing assemblies",
        "Millimetre-accurate CNC fabrication",
        "Pre-dimpled and pre-punched for rapid erection",
      ],
    },
  ];

  return (
    <div className="bg-white text-[#0F1114] min-h-screen -mt-20">
      {/* ===================================================================
          1. HERO SECTION WITH IMAGE OVERLAY BANNER
          =================================================================== */}
      <section className="relative w-full min-h-[75svh] sm:min-h-[82svh] lg:min-h-[88dvh] flex items-end justify-start overflow-hidden pt-28 pb-12 sm:pb-16 lg:pb-20">
        {/* Background Banner Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Untitled Design.png"
            alt="Steel Frames for Domestic Building Projects - Cold Formed and Hot Rolled Framing"
            fill
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            className="object-cover object-center sm:object-bottom select-none"
          />
          {/* Minimal bottom-left vignette so the sunny sky & steel frames stay bright and clear */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent z-[1]" />
        </div>

        {/* Foreground Heading (Left Bottom Corner) */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-16 pb-8 sm:pb-12 lg:pb-16 text-white">
          <div className="max-w-2xl text-left">
            <SplitAnimatedHeading
              align="left"
              headingLevel="h1"
              title={
                <>
                  STEEL FRAMES FOR<br />
                  <span className="text-[#3B82F6] font-medium">DOMESTIC BUILDING</span><br />
                  PROJECTS
                </>
              }
              titleClassName="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[42px] font-sans font-medium tracking-tight text-white uppercase leading-[1.14] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
            />
          </div>
        </div>
      </section>

      {/* ===================================================================
          FEATURE SHOWCASE: BESPOKE DOMESTIC STEEL FRAME HOMES
          =================================================================== */}
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-6 sm:pb-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-6xl mx-auto flex justify-center">
            <Image
              src="/Bespoke Steel Frame Home Showcase.png"
              alt="Bespoke Domestic Steel Frame Homes - Cold Formed and Hot Rolled Manufacturing Showcase"
              width={1727}
              height={613}
              className="w-full h-auto block select-none"
              sizes="(max-width: 1280px) 100vw, 1152px"
            />
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. IF YOU ARE BUILDING (Building Journey Categories)
          =================================================================== */}
      <BuildingJourneyCategories />

      {/* ===================================================================
          3. STEEL SOLUTIONS FOR ANY PROJECT (3 Cards)
          =================================================================== */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#CBD5E1]">
        <SplitAnimatedHeading
          title={
            <>
              STEEL SOLUTIONS FOR <span className="text-[#1E63D8]">ANY PROJECT</span>
            </>
          }
          subtitle="We have the capability to provide any framing solution for your building project."
          className="max-w-4xl mb-14 sm:mb-16"
        />

        {/* 3 Interactive Steel Solution Cards */}
        <SteelSolutionsHangingCards solutions={solutions} />
      </section>

      {/* ===================================================================
          4. OUR PROCESS (5 Steps)
          =================================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#FAF9F6] border-b border-[#CBD5E1] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SplitAnimatedHeading
            title={
              <>
                OUR <span className="text-[#1E63D8]">PROCESS</span>
              </>
            }
            subtitle="From approved architectural drawings to on-site installation, our streamlined workflow keeps your build on track."
            className="max-w-3xl mb-14 sm:mb-18"
          />

          {/* Interactive Scroll-Driven Alternating Timeline */}
          <OurProcessTimeline />
        </div>
      </section>

      {/* ===================================================================
          5. OUR COMMITMENT (With FrameMac Machine Photo)
          =================================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#CBD5E1]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Image of FrameMac machine */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-slate-100 border border-[#CBD5E1] shadow-xl group">
              <Image
                src="/auzie-work/roll-forming.webp"
                alt="State-of-the-art FrameMac C89 automated roll-forming steel framing machine in Auzie Steel factory"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#1E63D8] text-[11px] font-mono font-bold uppercase tracking-wider mb-1">
                  FRAMEMAC C89 AUTOMATION
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-medium">
                  State-of-the-art computer-controlled roll forming &amp; diverse assembly line.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Commitment Text */}
          <div className="lg:col-span-6 space-y-6">
            <SplitAnimatedHeading
              align="left"
              title={
                <>
                  OUR <span className="text-[#1E63D8]">COMMITMENT</span>
                </>
              }
              className="w-full"
            />

            <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              <p className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-slate-800 font-medium">
                All our manufacturing work comes with an Australian Standards warranty, as we stand behind each frame we build.
              </p>
              <p>
                Our objective is to minimise manufacturing wait times while producing accurate steel frames that are customisable to suit any home design.
              </p>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#CBD5E1]">
                <span className="block text-xl sm:text-2xl font-bold font-sans text-[#1E63D8]">
                  AS 3623 / 4600
                </span>
                <span className="text-xs text-slate-600 font-medium mt-1 block">
                  Australian Standards Certified
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#CBD5E1]">
                <span className="block text-xl sm:text-2xl font-bold font-sans text-[#0F1114]">
                  1 WEEK
                </span>
                <span className="text-xs text-slate-600 font-medium mt-1 block">
                  Rapid Manufacturing Turnaround
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          6. CALL TO ACTION
          =================================================================== */}
      <section className="py-20 sm:py-24 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-[#1E63D8] via-[#17469B] to-[#0F172A] text-white rounded-[20px] p-8 sm:p-14 lg:p-18 relative overflow-hidden shadow-xl border border-[#3B82F6]/30">
          {/* Subtle Steel Site Texture */}
          <Image
            src="/call-to-enquire-steel-site.jpg"
            alt=""
            fill
            aria-hidden="true"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover opacity-[0.14] mix-blend-luminosity pointer-events-none select-none"
          />

          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-16 -left-16 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-96 h-96 bg-[#3B82F6]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <SplitAnimatedHeading
              title={
                <>
                  Call Today <span className="text-[#93C5FD]">To Enquire</span>
                </>
              }
              titleClassName="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight !text-white"
              subtitle="We deliver high-quality and innovative solutions for residential projects and are a customer-centric organisation committed to building relationships. Don't hesitate to contact us."
              subtitleClassName="text-base sm:text-lg !text-white leading-relaxed font-normal"
            />

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+61434287537"
                className="px-8 py-4 rounded-full bg-white hover:bg-blue-50 text-[#0F1114] text-xs sm:text-sm font-bold font-label tracking-wider uppercase transition-all flex items-center gap-2.5 active:scale-95"
              >
                <svg className="w-4 h-4 fill-current text-[#1E63D8]" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
                </svg>
                CALL US
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold font-label tracking-wider uppercase transition-all border border-white/30 backdrop-blur-sm"
              >
                REQUEST A QUOTE ONLINE →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
