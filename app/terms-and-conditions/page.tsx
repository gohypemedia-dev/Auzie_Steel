import { contactEmail } from "@/data/contactDetails";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Auzie Steel",
  description:
    "Terms and Conditions governing the use of the Auzie Steel website, quotations, and steel framing supply services.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#0F1114] min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E63D8] block mb-3">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-medium tracking-tight text-[#0F1114] uppercase">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: December 2026
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base shadow-sm">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the Auzie Steel website, you agree to be bound by these Terms &amp; Conditions and all applicable laws of South Australia and the Commonwealth of Australia.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              2. Quotations &amp; Specifications
            </h2>
            <p>
              All quotations provided by Auzie Steel are based on the architectural plans, engineering details, and site information supplied at the time of enquiry. Quotations remain valid for the period stated on the formal quote document and are subject to final engineering sign-off.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              3. Manufacturing &amp; Delivery
            </h2>
            <p>
              Lead times and delivery schedules are confirmed upon order acceptance and deposit payment. Site access must be clear and safe for crane-truck unloading on the scheduled delivery date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              4. Intellectual Property
            </h2>
            <p>
              All content on this website, including text, graphics, logos, CAD visuals, and technical documentation, is the property of Auzie Steel or its licensors and may not be reproduced without prior written consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              5. Contact Information
            </h2>
            <p>
              For questions regarding these Terms &amp; Conditions or formal supply agreements, please contact:
            </p>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-sm space-y-1">
              <p className="font-semibold text-[#0F1114]">Auzie Steel</p>
              <p>23B Humphries Tce, Kilkenny SA 5009, Australia</p>
              <p>
                Phone:{" "}
                <a href="tel:+61434287537" className="text-[#1E63D8] hover:underline font-medium">
                  +61 434 287 537
                </a>
              </p>
              <p>
                Email:{" "}
                <a href={`mailto:${contactEmail}`} className="text-[#1E63D8] hover:underline font-medium">
                  {contactEmail}
                </a>
              </p>
            </div>
          </section>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E63D8] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
