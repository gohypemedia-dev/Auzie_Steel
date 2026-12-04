import Image from "next/image";

export interface SolutionItem {
  title: string;
  description: string;
  image: string;
  points: string[];
}

interface SteelSolutionsHangingCardsProps {
  solutions?: SolutionItem[];
}

export const defaultSolutions: SolutionItem[] = [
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

export default function SteelSolutionsHangingCards({ solutions }: SteelSolutionsHangingCardsProps) {
  const items = solutions && solutions.length > 0 ? solutions : defaultSolutions;

  return (
    <div className="relative w-full py-4 select-none">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-8 items-stretch relative z-10 max-w-7xl mx-auto">
        {items.map((sol, idx) => (
          <div
            key={idx}
            className="w-full relative group bg-white rounded-[20px] border border-[#CBD5E1] p-6 sm:p-7 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_40px_rgba(30,99,216,0.12)] hover:border-[#1E63D8] hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            <div>
              {/* Image Container with Badge */}
              <div className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-slate-100 border border-[#CBD5E1]/60 mb-6">
                <Image
                  src={sol.image}
                  alt={sol.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-[#0F1114]/85 backdrop-blur-sm text-white text-[11px] font-mono font-bold tracking-wider">
                  0{idx + 1}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-sans font-medium text-xl sm:text-[22px] uppercase tracking-tight text-[#0F1114] group-hover:text-[#1E63D8] transition-colors leading-snug mb-3">
                {sol.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                {sol.description}
              </p>

              {/* Points */}
              <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                {sol.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#1E63D8] font-bold">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
