import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug, getAllBlogPostSlugs } from "@/data/blogPosts";
import SplitAnimatedHeading from "@/components/SplitAnimatedHeading";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | Auzie Steel",
    };
  }

  return {
    title: `${post.title} | Auzie Steel South Australia`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Auzie Steel`,
      description: post.excerpt,
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Related posts: other posts excluding current one
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white text-[#0F1114] min-h-screen">
      {/* ===================================================================
          1. BREADCRUMBS & ARTICLE HEADER
          =================================================================== */}
      <section className="relative w-full bg-[#FAF9F6] border-b border-[#CBD5E1] pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
            <Link href="/" className="hover:text-[#1E63D8] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#1E63D8] transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-[#1E63D8] truncate max-w-[200px] sm:max-w-none">
              {post.category}
            </span>
          </nav>

          {/* Category & Metadata Pill */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-[#1E63D8] text-white text-xs font-bold font-label tracking-widest uppercase">
              {post.category}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {post.date}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">
              {post.readTime}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">
              Auzie Steel Adelaide
            </span>
          </div>

          {/* Animated Article Title */}
          <SplitAnimatedHeading
            align="left"
            headingLevel="h1"
            title={post.title}
            titleClassName="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.12]"
            className="w-full"
          />

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* ===================================================================
          2. FEATURED HERO IMAGE
          =================================================================== */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10">
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[20px] overflow-hidden bg-slate-100 border border-[#CBD5E1] shadow-xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover select-none"
          />
        </div>
      </div>

      {/* ===================================================================
          3. ARTICLE BODY CONTENT
          =================================================================== */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="space-y-6 text-[#0F1114]">
          {post.blocks.map((block, i) => {
            if (block.type === "h1") {
              return (
                <h2
                  key={i}
                  className="text-2xl sm:text-3xl font-sans font-medium uppercase tracking-tight text-[#0F1114] pt-6 pb-2 leading-snug border-b border-slate-100"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "h2") {
              return (
                <h2
                  key={i}
                  className="text-xl sm:text-2xl md:text-3xl font-sans font-medium uppercase tracking-tight text-[#0F1114] pt-8 pb-2 leading-snug"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "h3") {
              return (
                <h3
                  key={i}
                  className="text-lg sm:text-xl font-sans font-bold uppercase tracking-tight text-[#1E63D8] pt-6 pb-1 leading-snug"
                >
                  {block.text}
                </h3>
              );
            }
            if (block.type === "h4" || block.type === "h5") {
              return (
                <h4
                  key={i}
                  className="text-base sm:text-lg font-sans font-bold uppercase tracking-tight text-[#0F1114] pt-4 pb-1"
                >
                  {block.text}
                </h4>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={i} className="my-6 space-y-3 pl-2 sm:pl-4">
                  {block.items?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-[#1E63D8]/10 border border-[#1E63D8]/30 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                          <polyline
                            points="2,6 5,9 10,3"
                            stroke="#1E63D8"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            }
            // Paragraph
            return (
              <p
                key={i}
                className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal"
              >
                {block.text}
              </p>
            );
          })}
        </div>

        {/* In-Article Callout Box */}
        <div className="mt-14 p-8 sm:p-10 rounded-[20px] bg-[#FAF9F6] border border-[#CBD5E1] shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-mono font-bold text-[#1E63D8] uppercase tracking-wider block">
                ADELAIDE STEEL FRAMING SPECIALISTS
              </span>
              <h3 className="text-xl sm:text-2xl font-sans font-medium uppercase tracking-tight text-[#0F1114]">
                Planning A Domestic Or Commercial Build In SA?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Auzie Steel manufactures custom light gauge steel wall frames, roof trusses, floor joists, and Alpha Floor concrete systems from our Adelaide facility.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-[0_8px_24px_rgba(30,99,216,0.35)] shrink-0"
            >
              Request A Quote →
            </Link>
          </div>
        </div>
      </article>

      {/* ===================================================================
          4. RELATED ARTICLES SECTION
          =================================================================== */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6] border-t border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold text-[#1E63D8] uppercase tracking-wider block mb-2">
                MORE TECHNICAL GUIDES
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-medium uppercase tracking-tight text-[#0F1114]">
                Related Industry Articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs sm:text-sm font-bold text-[#1E63D8] hover:underline uppercase tracking-wider"
            >
              View All Articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {relatedPosts.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="group bg-white rounded-[16px] border border-[#CBD5E1] p-5 sm:p-6 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,17,20,0.04)] hover:shadow-[0_16px_40px_rgba(30,99,216,0.12)] hover:border-[#1E63D8] transition-all duration-300"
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

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <span className="text-xs font-bold font-label tracking-wider text-[#1E63D8] uppercase group-hover:translate-x-1 transition-transform">
                    READ FULL ARTICLE →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. BOTTOM CTA BANNER (OFF-WHITE THEME)
          =================================================================== */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#FAF9F6] text-[#0F1114] rounded-[20px] p-8 sm:p-14 lg:p-18 relative overflow-hidden shadow-lg border border-[#CBD5E1]">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1E63D8]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-sans font-medium uppercase tracking-tight leading-tight text-[#0F1114]">
              Have A Custom Project <span className="text-[#1E63D8]">In Mind</span>?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Send your CAD or PDF building plans to our Adelaide engineering team for a detailed estimate for structural steel framing and Alpha Floor panels.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full bg-[#1E63D8] hover:bg-[#1650B5] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-xl hover:shadow-blue-500/25 hover:-translate-y-0.5"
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
