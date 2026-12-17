"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useEmailSubmission } from "./useEmailSubmission";

const emptyEnquiry = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

const enquiryErrors: Record<string, string> = {
  "enquiry-first-name": "Enter your first name.",
  "enquiry-last-name": "Enter your last name.",
  "enquiry-email": "Enter a valid email address.",
  "enquiry-phone": "Enter your phone number.",
};

export default function ContactCallToAction() {
  const [invalidField, setInvalidField] = useState("");
  const { isSending, status, setStatus, submit } = useEmailSubmission();
  const [formData, setFormData] = useState(emptyEnquiry);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;
    setStatus(undefined);
    const invalidInput = e.currentTarget.querySelector<HTMLInputElement>("input:invalid");
    if (invalidInput) {
      setInvalidField(invalidInput.id);
      invalidInput.focus();
      return;
    }
    setInvalidField("");
    if (await submit(formData, "Thanks! Your enquiry has been submitted.")) {
      setFormData(emptyEnquiry);
    }
  };

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#FAF9F6] text-[#0F1114] overflow-hidden border-t border-[#E2E8F0]">
      {/* Background Subtle Blueprint Grid Pattern (No Pink) */}
      <div className="absolute inset-0 opacity-[0.4] pointer-events-none bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Floating Split Card */}
        <div className="w-full rounded-[12px] overflow-hidden bg-white border border-[#CBD5E1] shadow-[0_20px_60px_-15px_rgba(15,17,20,0.12)] grid grid-cols-1 lg:grid-cols-12">
          
          {/* ===============================================================
              LEFT COLUMN: ARCHITECTURAL STEEL FRAME SITE PHOTOGRAPHY
              (Full-bleed real construction site steel framing photo)
              =============================================================== */}
          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[340px] lg:min-h-[600px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#CBD5E1] bg-slate-900 group">
            <Image
              src="/call-to-enquire-steel-site.jpg"
              alt="Illustration of a steel framing site"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Subtle Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />
          </div>

          {/* ===============================================================
              RIGHT COLUMN: CLEAN WHITE CALL TO ACTION & FORM SIDE
              =============================================================== */}
          <div className="lg:col-span-7 bg-white p-5 sm:p-8 md:p-12 flex flex-col justify-center">
            <div className="space-y-6">
              
              {/* Header */}
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-sans font-medium uppercase text-[#0F1114] tracking-tight leading-[1.14]">
                  Call Today To Enquire
                </h2>

                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl">
                  Give us a call today to find out how we can help you deliver your next project on time and on budget. We are the builder&apos;s choice in steel framing.
                </p>
              </div>

              {/* Action Buttons (Call Us · Get a Quote) */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                {/* Call Us Button (White background with brand blue text) */}
                <a
                  href="tel:+61434287537"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-blue-50/60 text-[#1E63D8] font-bold font-label text-xs sm:text-sm uppercase tracking-wider border border-[#1E63D8]/40 hover:border-[#1E63D8] shadow-md shadow-blue-900/5 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
                >
                  <svg className="w-4 h-4 text-[#1E63D8] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                  </svg>
                  <span>CALL US (+61 434 287 537)</span>
                </a>

                {/* Get a Quote Button */}
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white font-bold font-label text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
                >
                  <span>GET A QUOTE</span>
                </Link>
              </div>

              {/* Minimalist Contact Form (Matching Reference Input Lines) */}
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Send us your project details.
                </p>

                <form
                  noValidate
                  onSubmit={handleSubmit}
                  onChange={() => setStatus(undefined)}
                  onInput={(event) => {
                    if ((event.target as HTMLInputElement).id === invalidField) setInvalidField("");
                  }}
                  className="space-y-4"
                >
                  <fieldset disabled={isSending} className="min-w-0 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="enquiry-first-name" className="text-[11px] font-mono font-semibold uppercase text-slate-500">
                          FIRST NAME
                        </label>
                        <input
                          id="enquiry-first-name"
                          maxLength={100}
                          aria-invalid={invalidField === "enquiry-first-name"}
                          aria-describedby={invalidField === "enquiry-first-name" ? "enquiry-first-name-error" : undefined}
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          placeholder="Your first name"
                          className="w-full pb-2 pt-1 border-b border-slate-300 focus:border-[#0F1114] outline-none text-sm text-[#0F1114] placeholder:text-slate-400 bg-transparent transition-colors"
                        />
                        {invalidField === "enquiry-first-name" && (
                          <p id="enquiry-first-name-error" role="alert" className="text-xs text-red-700">
                            {enquiryErrors[invalidField]}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="enquiry-last-name" className="text-[11px] font-mono font-semibold uppercase text-slate-500">
                          LAST NAME
                        </label>
                        <input
                          id="enquiry-last-name"
                          maxLength={100}
                          aria-invalid={invalidField === "enquiry-last-name"}
                          aria-describedby={invalidField === "enquiry-last-name" ? "enquiry-last-name-error" : undefined}
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          placeholder="Your last name"
                          className="w-full pb-2 pt-1 border-b border-slate-300 focus:border-[#0F1114] outline-none text-sm text-[#0F1114] placeholder:text-slate-400 bg-transparent transition-colors"
                        />
                        {invalidField === "enquiry-last-name" && (
                          <p id="enquiry-last-name-error" role="alert" className="text-xs text-red-700">
                            {enquiryErrors[invalidField]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="enquiry-email" className="text-[11px] font-mono font-semibold uppercase text-slate-500">
                          EMAIL ADDRESS
                        </label>
                        <input
                          id="enquiry-email"
                          maxLength={254}
                          aria-invalid={invalidField === "enquiry-email"}
                          aria-describedby={invalidField === "enquiry-email" ? "enquiry-email-error" : undefined}
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com.au"
                          className="w-full pb-2 pt-1 border-b border-slate-300 focus:border-[#0F1114] outline-none text-sm text-[#0F1114] placeholder:text-slate-400 bg-transparent transition-colors"
                        />
                        {invalidField === "enquiry-email" && (
                          <p id="enquiry-email-error" role="alert" className="text-xs text-red-700">
                            {enquiryErrors[invalidField]}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="enquiry-phone" className="text-[11px] font-mono font-semibold uppercase text-slate-500">
                          PHONE NUMBER
                        </label>
                        <input
                          id="enquiry-phone"
                          maxLength={50}
                          aria-invalid={invalidField === "enquiry-phone"}
                          aria-describedby={invalidField === "enquiry-phone" ? "enquiry-phone-error" : undefined}
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="0400 000 000"
                          className="w-full pb-2 pt-1 border-b border-slate-300 focus:border-[#0F1114] outline-none text-sm text-[#0F1114] placeholder:text-slate-400 bg-transparent transition-colors"
                        />
                        {invalidField === "enquiry-phone" && (
                          <p id="enquiry-phone-error" role="alert" className="text-xs text-red-700">
                            {enquiryErrors[invalidField]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="enquiry-message" className="text-[11px] font-mono font-semibold uppercase text-slate-500">
                        PROJECT MESSAGE / REQUIREMENTS
                      </label>
                      <input
                        id="enquiry-message"
                        maxLength={5000}
                        type="text"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Residential framing, Alpha Floor, roof trusses, or timeframe..."
                        className="w-full pb-2 pt-1 border-b border-slate-300 focus:border-[#0F1114] outline-none text-sm text-[#0F1114] placeholder:text-slate-400 bg-transparent transition-colors"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white font-bold font-label text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer disabled:cursor-wait disabled:opacity-60"
                      >
                        <span>{isSending ? "SENDING…" : "EMAIL ENQUIRY"}</span>
                      </button>
                    </div>
                  </fieldset>
                  {status && (
                    <p role={status.error ? "alert" : "status"} className={status.error ? "text-sm text-red-700" : "text-sm text-green-800"}>
                      {status.message}
                    </p>
                  )}
                </form>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
