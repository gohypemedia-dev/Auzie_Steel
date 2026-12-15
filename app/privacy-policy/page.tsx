import { contactEmail } from "@/data/contactDetails";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Auzie Steel",
  description:
    "Privacy Policy for Auzie Steel outlining how we collect, use, and protect personal information in accordance with Australian privacy principles.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#0F1114] min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E63D8] block mb-3">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-medium tracking-tight text-[#0F1114] uppercase">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: December 2026
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base shadow-sm">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              1. Overview
            </h2>
            <p>
              Auzie Steel (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is committed to protecting the privacy of personal information we collect from clients, builders, architects, suppliers, and website visitors in accordance with the Australian Privacy Principles (APPs) under the <em>Privacy Act 1988</em> (Cth).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              2. Information We Collect
            </h2>
            <p>
              When you request a quote, submit architectural plans, or contact our team, we may collect personal and project information including:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Your name, company name, email address, and phone number.</li>
              <li>Site address, project specifications, CAD/architectural drawings, and engineering requirements.</li>
              <li>Technical website usage data such as browser type, device information, and pages visited.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              3. How We Use Your Information
            </h2>
            <p>
              We use the information collected solely to:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Prepare accurate steel framing quotes, engineering assessments, and fabrication schedules.</li>
              <li>Coordinate manufacturing, crane-truck delivery, and customer support.</li>
              <li>Comply with applicable Australian building standards and legal obligations.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              4. Data Security &amp; Disclosure
            </h2>
            <p>
              We take reasonable steps to protect your personal information and project files from misuse, loss, or unauthorised access. We do not sell or rent your personal information to third parties. Information may only be shared with trusted engineering partners or logistics providers where required to deliver your project.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0F1114]">
              5. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or wish to access or update your personal information, please contact us:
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
