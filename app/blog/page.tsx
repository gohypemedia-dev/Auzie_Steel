import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SplitAnimatedHeading from "@/components/SplitAnimatedHeading";
import { blogPosts } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Blog & Technical Guides | Auzie Steel South Australia",
  description:
    "Explore engineering guides, steel framing insights, trusses, fabrication, and floor joist comparisons across Adelaide and South Australia.",
};

export default function BlogPage() {
  const featured = blogPosts[0];
  const remainingArticles = blogPosts;

  return (
    <div className="bg-white text-[#0F1114] min-h-screen -mt-20">
      {/* ===================================================================
          1. HERO HEADER SECTION (FULL SCREEN CINEMATIC BANNER)
          =================================================================== */}
      <section className="relative w-full min-h-screen lg:min-h-[100dvh] flex items-end justify-start overflow-hidden pt-24 pb-14 sm:pb-20 lg:pb-24">
        {/* Background Banner Image (Unique to Blog Page) */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/blog-hero-banner.jpg"
            alt="The Auzie Steel Knowledge Hub - Structural Steel Engineering Guides & Industry Insights"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center select-none"
          />
          {/* Subtle cinematic gradient overlays for pristine readability and contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent z-[1]" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white pb-4 sm:pb-8">
          <div className="max-w-3xl space-y-6">
            <SplitAnimatedHeading
              align="left"
              headingLevel="h1"
              title={
                <>
                  THE AUZIE STEEL<br className="hidden sm:inline" />{" "}
                  <span className="text-[#3B82F6] font-medium">KNOWLEDGE HUB</span>
                </>
              }
              titleClassName="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[42px] font-sans font-medium tracking-tight text-white uppercase leading-[1.14] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
              subtitle="Practical construction advice, builder cost breakdowns, and technical engineering insights on light gauge steel framing, fabrication, and Alpha Floor systems across South Australia."
              subtitleClassName="text-xs sm:text-sm md:text-base font-normal text-white tracking-wide leading-relaxed max-w-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mt-3 sm:mt-4"
            />
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. FEATURED ARTICLE BANNER
          =================================================================== */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#CBD5E1]">
        <Link
          href={`/blog/${featured.slug}`}
          className="group bg-white rounded-[16px] border border-[#CBD5E1] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#1E63D8] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 block"
        >
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] bg-slate-100">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />
            <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#1E63D8] text-white text-[11px] font-bold font-label tracking-widest uppercase">
              FEATURED GUIDE
            </div>
          </div>

          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                <span className="uppercase text-[#1E63D8] font-bold">{featured.category}</span>
                <span>•</span>
                <span>{featured.date}</span>
                <span>•</span>
                <span>{featured.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-sans font-medium uppercase tracking-tight text-[#0F1114] group-hover:text-[#1E63D8] transition-colors leading-snug">
                {featured.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {featured.excerpt}
              </p>
            </div>

            <div className="pt-6">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold font-label tracking-wider text-[#1E63D8] uppercase group-hover:translate-x-1 transition-transform">
                READ FULL ARTICLE →
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* ===================================================================
          3. ALL ARTICLES GRID (3 Columns)
          =================================================================== */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#CBD5E1]">
        <div className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[36px] font-sans font-medium uppercase tracking-tight text-[#0F1114] leading-[1.14]">
            LATEST <span className="text-[#1E63D8]">TECHNICAL ARTICLES</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {remainingArticles.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="group bg-white rounded-[14px] border border-[#CBD5E1] p-5 sm:p-6 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,17,20,0.04)] hover:shadow-[0_16px_40px_rgba(30,99,216,0.12)] hover:border-[#1E63D8] transition-all duration-300"
            >
              <div>
                <div className="relative w-full aspect-[16/10] rounded-[10px] overflow-hidden bg-slate-100 border border-[#CBD5E1]/60 mb-5">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-[#0F1114]/85 backdrop-blur-sm text-white text-[11px] font-mono font-bold tracking-wider">
                    {article.category}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-sans font-medium text-base sm:text-[17px] uppercase tracking-tight text-[#0F1114] group-hover:text-[#1E63D8] transition-colors leading-snug mb-3">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5 line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between">
                <span className="text-xs font-bold font-label tracking-wider text-[#1E63D8] uppercase group-hover:translate-x-0.5 transition-transform">
                  READ ARTICLE →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===================================================================
          4. CALL TO ACTION BANNER (OFF-WHITE THEME)
          =================================================================== */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#FAF9F6] text-[#0F1114] rounded-[20px] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-lg border border-[#CBD5E1]">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1E63D8]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[36px] font-sans font-medium uppercase tracking-tight leading-tight text-[#0F1114]">
              Have A Custom Project <span className="text-[#1E63D8]">In Mind</span>?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Send your CAD or PDF building plans to our engineering team for a detailed estimate for structural framing and Alpha Floor.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold font-label tracking-wider uppercase transition-all shadow-xl hover:shadow-blue-500/25 hover:-translate-y-0.5"
              >
                SUBMIT PLANS FOR ESTIMATE →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
