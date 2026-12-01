import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import PartnerBrandsStrip from "@/components/PartnerBrandsStrip";
import WhatWeDo from "@/components/WhatWeDo";

// Lazy-load below-the-fold heavy interactive sections for fast initial page load
const SteelFrameSequence = dynamic(() => import("@/components/SteelFrameSequence"));
const WhyChooseSteelFrames = dynamic(() => import("@/components/WhyChooseSteelFrames"));
const WhyChooseSteel = dynamic(() => import("@/components/WhyChooseSteel"));
const BuiltOnTrust = dynamic(() => import("@/components/BuiltOnTrust"));
const IndustriesAtWork = dynamic(() => import("@/components/IndustriesAtWork"));
const TestimonialBlockquote = dynamic(() => import("@/components/TestimonialBlockquote"));
const ContactCallToAction = dynamic(() => import("@/components/ContactCallToAction"));

export default function Home() {
  return (
    <div className="bg-white text-slate-900 overflow-x-clip">
      {/* 1. Hero Section with Background Video & Cinematic Typography */}
      <Hero />

      {/* 2. Intro Section with Split Doors & Who We Are */}
      <IntroSection />

      {/* 2.5 Industry Partner Trust Marquee Strip */}
      <PartnerBrandsStrip />

      {/* 3. Services / Capabilities */}
      <WhatWeDo />

      {/* 3.5 3D Steel Structure Frame-by-Frame ScrollTrigger Sequence */}
      <SteelFrameSequence />

      {/* 4. Why Choose Steel Framing? (Slide Up Stacking Cards) */}
      <WhyChooseSteelFrames />

      {/* 5. Why Light Gauge Steel (Dual Parallax Stream Cards) */}
      <WhyChooseSteel />

      {/* 6. Why Choose Auzie Steel? Built on Trust, Engineered for Excellence (3-Card Layout) */}
      <BuiltOnTrust />

      {/* 7. Industries at Work (6-Industry Cards Grid) */}
      <IndustriesAtWork />

      {/* 8. Full-Width Builder Testimonial Blockquote */}
      <TestimonialBlockquote />

      {/* 9. Call To Action & Contact Section (Split Card Design directly above footer) */}
      <ContactCallToAction />
    </div>
  );
}
