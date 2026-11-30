import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AlphaFloorSlider from "@/components/AlphaFloorSlider";
import AlphaFloorBenefitsCarousel from "@/components/AlphaFloorBenefitsCarousel";
import SplitAnimatedHeading from "@/components/SplitAnimatedHeading";

export const metadata: Metadata = {
  title: "ALPHA FLOOR | Auzie Steel — Exclusive Distributor SA & NT",
  description:
    "ALPHA FLOOR is the only cost-effective, solid concrete floor system available in the Australian construction industry. Exclusive distributor for SA & NT.",
};

const keyFeatures = [
  "32MPa solid concrete panel",
  "Lower cost than fibre cement flooring",
  "Strong, durable, impact and abrasion resistant",
  "No need to protect from water, rain or traffic",
  "Highly suitable for flood-prone areas",
  "Real solid concrete feel and sound",
  "Non-combustible",
  "Australian made and owned",
  "ISO 9001 accredited",
];

const benefits = [
  {
    title: "High performance concrete at the right price",
    body: "ALPHAFLOOR is a solid, robust concrete with a strength of 32MPa, and far more affordable than lesser alternatives like fibre cement sheets and AAC panels. It is the only cost-effective substitute for concrete slabs.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <rect x="4" y="28" width="8" height="8" rx="1.2" stroke="#1E63D8" strokeWidth="2" fill="none"/>
        <rect x="16" y="20" width="8" height="16" rx="1.2" stroke="#1E63D8" strokeWidth="2" fill="none"/>
        <rect x="28" y="12" width="8" height="24" rx="1.2" stroke="#1E63D8" strokeWidth="2" fill="none"/>
        <polyline points="8,24 20,16 32,8" stroke="#1E63D8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="32" cy="8" r="2.5" fill="#1E63D8"/>
      </svg>
    ),
  },
  {
    title: "Solid concrete floor feel and sound",
    body: "ALPHAFLOOR gives the real feel and sound of a concrete slab. This 35mm thick panel is solid concrete with outstanding acoustic properties, plus impact and abrasion resistance.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <rect x="4" y="22" width="32" height="10" rx="2" stroke="#1E63D8" strokeWidth="2" fill="none"/>
        <line x1="4" y1="22" x2="36" y2="22" stroke="#1E63D8" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.5"/>
        <path d="M12 22V14M20 22V10M28 22V16" stroke="#1E63D8" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="2" fill="#1E63D8" opacity="0.5"/>
        <circle cx="20" cy="8" r="2" fill="#1E63D8" opacity="0.5"/>
        <circle cx="28" cy="14" r="2" fill="#1E63D8" opacity="0.5"/>
      </svg>
    ),
  },
  {
    title: "Durability provides peace of mind",
    body: "ALPHAFLOOR's durability has been thoroughly tested and outperforms other flooring materials. It can stay exposed to the elements indefinitely without any negative effects.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <path d="M20 4L34 10V20C34 28 27 34.5 20 37C13 34.5 6 28 6 20V10L20 4Z" stroke="#1E63D8" strokeWidth="2.1" strokeLinejoin="round" fill="none"/>
        <polyline points="13,20 18,25 28,15" stroke="#1E63D8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Crystalline silica free",
    body: "ALPHAFLOOR is free from crystalline silica, removing the risk of silicosis from inhaling dust.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <circle cx="20" cy="20" r="14" stroke="#1E63D8" strokeWidth="2" fill="none"/>
        <circle cx="20" cy="20" r="8" stroke="#1E63D8" strokeWidth="1.6" strokeDasharray="3 2" opacity="0.4" fill="none"/>
        <line x1="10" y1="10" x2="30" y2="30" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="10" x2="10" y2="30" stroke="#1E63D8" strokeWidth="2.4" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="2.5" fill="#1E63D8" opacity="0.25"/>
      </svg>
    ),
  },
  {
    title: "Fast",
    body: "ALPHAFLOOR has a sleek off-form concrete finish, so no extra finishing is needed, making construction faster. It can be tiled directly onto.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <circle cx="20" cy="20" r="14" stroke="#1E63D8" strokeWidth="2" fill="none"/>
        <polyline points="20,10 20,20 27,25" stroke="#1E63D8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="6" y1="20" x2="10" y2="20" stroke="#1E63D8" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
        <line x1="30" y1="20" x2="34" y2="20" stroke="#1E63D8" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
  },
  {
    title: "Australian made & owned",
    body: "ALPHAFLOOR is 100% Australian made and owned, produced at XCEM's advanced manufacturing plant in the Southern Highlands of New South Wales.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
        <path d="M20 5C11.7 5 5 11.7 5 20C5 28.3 11.7 35 20 35C28.3 35 35 28.3 35 20C35 11.7 28.3 5 20 5Z" stroke="#1E63D8" strokeWidth="2" fill="none"/>
        <path d="M5 20H35M20 5C20 5 14 12 14 20C14 28 20 35 20 35C20 35 26 28 26 20C26 12 20 5 20 5Z" stroke="#1E63D8" strokeWidth="1.6" strokeDasharray="3 2" opacity="0.5" fill="none"/>
        <path d="M8 13H32M8 27H32" stroke="#1E63D8" strokeWidth="1.6" opacity="0.35" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const brochureCards = [
  {
    title: "Architectural Design Guide",
    subtitle: "Complete technical & structural specification guide for designers and engineers.",
    image: "/who-we-are-building-crisp.jpg",
    alt: "ALPHAFLOOR Architectural Design and Engineering Guide PDF",
    href: "https://ogsteel.nubevest.net/wp-content/uploads/2023/04/ALPHAFLOOR%E2%84%A2%EF%B8%8F-DESIGN-GUIDE-2023-Final_compressed-1.pdf",
  },
  {
    title: "Steel Joist & Frame Integration",
    subtitle: "Detailed framing layout, span tables, and joist connection specifications.",
    image: "/hero-steel-frame-3d.jpg",
    alt: "Steel Joist and Framing Integration Manual PDF",
    href: "https://ogsteel.nubevest.net/wp-content/uploads/2023/04/ALPHAFLOOR%E2%84%A2%EF%B8%8F-DESIGN-GUIDE-2023-Final_compressed-1.pdf",
  },
  {
    title: "Acoustic & Vibration Test Report",
    subtitle: "Independent laboratory test results for airborne and impact sound transmission.",
    image: "/Galvanized Steel Frames in Modern Factory.png",
    alt: "Acoustic and Vibration Test Report PDF",
    href: "https://ogsteel.nubevest.net/wp-content/uploads/2023/04/ALPHAFLOOR%E2%84%A2%EF%B8%8F-DESIGN-GUIDE-2023-Final_compressed-1.pdf",
  },
  {
    title: "Installation & Fastening Manual",
    subtitle: "Contractor handling, screw pattern layouts, tongue-and-groove jointing details.",
    image: "/why-choose-durable-main.jpg",
    alt: "Installation and Fastening Manual PDF",
    href: "https://ogsteel.nubevest.net/wp-content/uploads/2023/04/ALPHAFLOOR%E2%84%A2%EF%B8%8F-DESIGN-GUIDE-2023-Final_compressed-1.pdf",
  },
  {
    title: "Fire Compliance Certificate",
    subtitle: "AS 1530.4 fire resistance level (FRL) and NCC non-combustibility certification.",
    image: "/what-we-do-fabrications.jpg",
    alt: "Fire Compliance Certificate AS 1530.4 PDF",
    href: "https://ogsteel.nubevest.net/wp-content/uploads/2023/04/ALPHAFLOOR%E2%84%A2%EF%B8%8F-DESIGN-GUIDE-2023-Final_compressed-1.pdf",
  },
];

export default function AlphaFloorPage() {
  return (
    <div className="bg-white text-[#0F1114] min-h-screen -mt-20">

      {/* ===================================================================
          1. HERO SECTION WITH CINEMATIC ALPHA FLOOR BANNER (FULL SCREEN)
          =================================================================== */}
      <section className="relative w-full min-h-screen lg:min-h-[100dvh] flex items-end justify-start overflow-hidden pt-24 pb-12 sm:pb-16 lg:pb-20 bg-[#0F1114]">
        {/* Background Banner Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/alpha-floor-hero-banner.jpg"
            alt="ALPHA FLOOR - Solid Concrete Floor System over Precision Steel Framing"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center lg:object-[center_right] select-none"
          />
          {/* Focused vignette in bottom-left corner for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114]/90 via-[#0F1114]/40 to-transparent z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1114]/85 via-[#0F1114]/30 to-transparent z-[1]" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-10 lg:pb-14">
          <div className="max-w-3xl text-left space-y-6 sm:-translate-x-4 md:-translate-x-8 lg:-translate-x-12 xl:-translate-x-16">
            {/* Heading & Subtitle sliding smoothly from left and right */}
            <SplitAnimatedHeading
              align="left"
              headingLevel="h1"
              title={
                <>
                  ALPHA <span className="text-[#3B82F6] font-medium">FLOOR</span>
                </>
              }
              titleClassName="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[42px] font-sans font-medium tracking-tight text-white uppercase whitespace-nowrap leading-[1.14] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
              subtitle="ALPHA FLOOR is the only cost-effective, solid concrete floor system available in the Australian construction industry."
              subtitleClassName="text-xs sm:text-sm md:text-base font-normal text-white tracking-wide leading-relaxed max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mt-3 sm:mt-4"
            />

            {/* CTA */}
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="https://ogsteel.nubevest.net/wp-content/uploads/2023/04/ALPHAFLOOR%E2%84%A2%EF%B8%8F-DESIGN-GUIDE-2023-Final_compressed-1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 15V3M6 9l6 6 6-6M3 20h18" />
                </svg>
                Download Brochure
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all border border-white/25 backdrop-blur-md hover:-translate-y-0.5"
              >
                Get a Quote →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. KEY FEATURES
          =================================================================== */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: heading with smooth split-in animation */}
            <div>
              <SplitAnimatedHeading
                align="left"
                title={
                  <>
                    WHAT MAKES ALPHAFLOOR{" "}
                    <span className="text-[#1E63D8]">DIFFERENT</span>
                  </>
                }
                subtitle="A technically superior concrete panel system that redefines what cost-effective flooring can deliver on Australian building sites."
                subtitleClassName="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg"
              />
            </div>

            {/* Right: checklist */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {keyFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1E63D8]/10 border border-[#1E63D8]/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                      <polyline points="2,6 5,9 10,3" stroke="#1E63D8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span className="text-sm sm:text-[15px] text-[#0F1114] font-medium leading-snug">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. BENEFITS — 6 CARDS
          =================================================================== */}
      <section className="py-20 sm:py-24 border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SplitAnimatedHeading
            title={
              <>
                THE CONCRETE FLOOR SYSTEM{" "}
                <span className="text-[#1E63D8]">THAT WORKS HARDER</span>
              </>
            }
            className="max-w-3xl mb-14"
          />

          {/* 3-Cards Infinite Auto-Play Carousel */}
          <AlphaFloorBenefitsCarousel benefits={benefits} />
        </div>
      </section>

      {/* ===================================================================
          4. APPLICATIONS IMAGE SLIDER
          =================================================================== */}
      <section className="py-20 sm:py-24 bg-[#FAF9F6] border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SplitAnimatedHeading
            title={
              <>
                ALPHAFLOOR IN{" "}
                <span className="text-[#1E63D8]">THE FIELD</span>
              </>
            }
            subtitle="Real Australian builds delivering the solid feel and acoustic performance of poured concrete — at a fraction of the cost."
            className="max-w-2xl mb-12"
          />

          {/* Slider component */}
          <AlphaFloorSlider />
        </div>
      </section>

      {/* ===================================================================
          5. DOWNLOAD BROCHURE — 5 INTERACTIVE CARDS
          =================================================================== */}
      <section className="py-20 sm:py-24 bg-[#323232] border-b border-[#404040]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <SplitAnimatedHeading
            title={
              <>
                <span className="text-white">DOWNLOAD BROCHURE </span>
                <span className="text-[#3B82F6]">FROM HERE</span>
              </>
            }
            titleClassName="whitespace-nowrap text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] !text-white"
            className="max-w-5xl mb-12 mx-auto"
          />

          {/* 5 Interactive Cards Grid - End to End */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5">
            {brochureCards.map((card, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-lg border border-white/10 hover:border-[#3B82F6] shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5"
              >
                {/* Image with Prominent PDF Document Badge */}
                <div className="relative w-full aspect-[16/11] overflow-hidden bg-slate-100">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* PDF Document Visual Badge */}
                  <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#1E63D8] text-white text-[10px] font-bold tracking-wider uppercase shadow-md">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zM8 13.5A1.5 1.5 0 0 1 9.5 12h1a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5v-1zm4.5 0a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1z"/>
                    </svg>
                    <span>PDF</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Card Title */}
                    <h3 className="font-bold text-[#0F1114] text-sm sm:text-[15px] leading-snug group-hover:text-[#1E63D8] transition-colors mb-2">
                      {card.title}
                    </h3>
                    {/* Card Description */}
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Dedicated Download Brochure Button */}
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-md bg-[#1E63D8] hover:bg-[#1650B5] text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-colors shadow-sm"
                    >
                      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 15V3M6 9l6 6 6-6M3 20h18" />
                      </svg>
                      <span>DOWNLOAD BROCHURE</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
