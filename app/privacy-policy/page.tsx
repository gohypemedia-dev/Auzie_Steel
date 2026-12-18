import { privacyPolicy } from "@/data/privacyPolicy";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Auzie Steel",
  description:
    "How Auzie Steel collects, uses, stores, and shares personal information, and how to access or correct it or make a complaint.",
};

const textLink = "font-semibold text-[#1E63D8] underline underline-offset-4 hover:text-[#0F1114]";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-20 pt-28 text-[#0F1114]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="font-sans text-3xl font-medium uppercase tracking-tight sm:text-4xl lg:text-5xl">
            Auzie Steel Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Last updated: <time dateTime="2026-12-17">Dec 17, 2026</time>
          </p>
          <a href="/privacy%20policy.pdf" download className={`mt-4 inline-block text-sm ${textLink}`}>
            Download PDF
          </a>
        </header>

        <nav aria-label="Privacy Policy contents" className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="mb-3 text-lg font-semibold">Contents</h2>
          <ol className="grid list-decimal gap-x-10 gap-y-2 pl-5 text-sm sm:grid-cols-2">
            {privacyPolicy.map(({ heading }, index) => (
              <li key={heading}>
                <a href={`#section-${index + 1}`} className={textLink}>
                  {heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-10 sm:text-base">
          {privacyPolicy.map(({ heading, content }, index) => (
            <section
              key={heading}
              id={`section-${index + 1}`}
              aria-labelledby={`privacy-heading-${index + 1}`}
              className="scroll-mt-28 space-y-3"
            >
              <h2 id={`privacy-heading-${index + 1}`} className="text-lg font-semibold text-[#0F1114] sm:text-xl">
                {index + 1}. {heading}
              </h2>
              {content.map((block, blockIndex) =>
                Array.isArray(block) ? (
                  <ul key={blockIndex} className="list-disc space-y-1.5 pl-6">
                    {block.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ) : typeof block === "string" ? (
                  <p key={blockIndex}>{block}</p>
                ) : (
                  <h3 key={blockIndex} className="pt-2 text-base font-semibold text-[#0F1114] sm:text-lg">
                    {block.heading}
                  </h3>
                ),
              )}
            </section>
          ))}
        </article>

        <Link href="/" className={`mt-8 inline-block text-sm ${textLink}`}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
