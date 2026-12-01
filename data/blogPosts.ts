export interface BlogBlock {
  type: "h1" | "h2" | "h3" | "h4" | "h5" | "p" | "list";
  text?: string;
  tag?: "ul" | "ol";
  items?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  blocks: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    "slug": "steel-framing-adelaide",
    "title": "Steel Framing Adelaide",
    "category": "Steel Framing",
    "date": "20 April 2023",
    "readTime": "3 min read",
    "image": "/blog/steel-framing-adelaide.jpg",
    "excerpt": "The Adelaide region has many attractions that draw people from all over the world. One of these attractions is the light gauge steel framing industry. This industry is a growing se...",
    "blocks": [
      {
        "type": "h1",
        "text": "Light Gauge Steel Framing in Adelaide"
      },
      {
        "type": "p",
        "text": "The Adelaide region continues to see strong growth in residential and commercial construction, with light gauge steel framing leading the shift toward faster, more durable builds. This industry is a growing sector in South Australia, offering strong opportunities for builders, architects, and developers who want to be involved."
      },
      {
        "type": "p",
        "text": "If you’re looking for a lightweight steel framing system that can hold up to the rigours of South Australia’s harsh climate, light gauge steel framing is the ideal option. Manufactured from high-tensile cold-formed steel rather than heavy timber, it is much easier to handle, transport, and install on site."
      },
      {
        "type": "p",
        "text": "With its long-term durability, termite resistance, and cost-effective precision, light gauge steel framing is a smart choice for Adelaide homeowners and builders seeking lasting structural stability."
      },
      {
        "type": "h2",
        "text": "Roof Trusses and Floor Trusses"
      },
      {
        "type": "p",
        "text": "Roof trusses and floor trusses are two essential structural members used in modern buildings. Roof trusses are engineered to support the roof structure and allow wide, open-plan spans, while floor trusses support upper-storey floors with pre-punched service openings for plumbing and electrical conduits."
      },
      {
        "type": "p",
        "text": "Used across both residential and commercial projects, precision-manufactured steel trusses remain straight, true, and resistant to warping or sagging over the life of the building."
      },
      {
        "type": "h2",
        "text": "Steel Fabrication in Adelaide"
      },
      {
        "type": "p",
        "text": "If you’re looking for a trusted steel fabrication partner in Adelaide, look no further than Auzie Steel. With years of experience in the industry, we know what it takes to engineer and manufacture high-quality steel frames—from custom residential builds to large-scale commercial projects. Contact our team today to discuss your plans."
      },
      {
        "type": "p",
        "text": "Local steel fabrication is an important part of the South Australian economy, supporting skilled trades and continuous innovation in precision CAD detailing and automated roll-forming."
      },
      {
        "type": "h2",
        "text": "Steel Construction"
      },
      {
        "type": "p",
        "text": "Steel construction is a popular choice for modern buildings because it is strong, non-combustible, and built to last. There are many different grades and profiles of steel, so selecting the right system for a building depends on its purpose."
      },
      {
        "type": "p",
        "text": "As one of the most reliable and versatile materials in modern construction, structural steel framing delivers consistent quality, predictable timelines, and long-term value for a wide range of projects."
      }
    ],
    "id": "1"
  },
  {
    "slug": "residential-light-gauge-steel-framing",
    "title": "Residential Light Gauge Steel Framing",
    "category": "Light Gauge Steel",
    "date": "20 April 2023",
    "readTime": "3 min read",
    "image": "/blog/residential-light-gauge-steel-framing.jpg",
    "excerpt": "Residential Light Gauge steel framing is a construction technique that uses cold formed steel as the primary material of construction. It can be used not only for whole buildings,...",
    "blocks": [
      {
        "type": "h1",
        "text": "What Is Residential Light Gauge steel framing?"
      },
      {
        "type": "p",
        "text": "Residential Light Gauge steel framing is a construction technique that uses cold formed steel as the primary material of construction. It can be used not only for whole buildings, but also for roof systems, floor systems, wall systems, roof panels and decks. Cold-formed steel (CFS) has a high strength-to-weight ratio, low weight, easy handling, cost-effectiveness, pest resistance, dimensional stability, and is easily cut into a variety of profiles and sizes. It is also manufactured with very little material waste, not to mention the sustainable nature of the material, whose properties do not change over time."
      },
      {
        "type": "h2",
        "text": "The use of Light Gauge steel framing offers distinct advantages when carrying out residential projects"
      },
      {
        "type": "p",
        "text": "Residential light gauge steel framing for single-family or multi-family homes is engineered by experienced specialists and delivered to site ready for installation. This makes the project more cost-effective and avoids wasted time compared to fabricating a residential structure on site. Steel frames do not suffer from warping, twisting, rotting, or shrinking, delivering lasting strength and dimensional stability."
      },
      {
        "type": "h2",
        "text": "In-House Residential Steel Manufacturing at AUZIE STEEL"
      },
      {
        "type": "p",
        "text": "Our framing division supplies light gauge steel framing for residential and multi-storey projects across South Australia. Our team manages every step of the process, from initial concept and 3D BIM modelling through to precision fabrication and on-site delivery."
      },
      {
        "type": "p",
        "text": "When you first contact us about your light gauge steel framing needs, we take the time to understand your project requirements before providing a detailed, transparent quote with no hidden extras. This includes site delivery, engineered connections, and clear assembly drawings. All products are manufactured by AUZIE STEEL's experienced team."
      },
      {
        "type": "h2",
        "text": "Residential Light Gauge Steel Framing Key Benefits:"
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Light gauge steel framing is significantly lighter and easier to handle than traditional timber.",
          "Cold-formed steel framing has been proven in residential construction for decades.",
          "Light gauge steel frames are manufactured and assembled off-site to millimetre precision.",
          "Frames remain straight and square during transport and installation.",
          "Offers an exceptional combination of structural strength, termite resistance, and long-term durability.",
          "Delivers the highest strength-to-weight ratio of any residential structural framing material.",
          "Non-combustible and engineered to perform reliably in South Australia’s demanding climate.",
          "Precision-engineered steel girders and trusses allow wide, open-plan living spaces.",
          "Backed by AUZIE STEEL's dedicated local engineering and customer support team."
        ]
      },
      {
        "type": "p",
        "text": "We prioritise clear communication and responsive customer service, keeping you updated throughout every stage of manufacturing and delivery."
      },
      {
        "type": "p",
        "text": "Many builders return to us project after project and recommend our services. We partner with industry leaders such as BlueScope's TRUECORE® steel to ensure the highest structural quality in every residential frame we manufacture."
      },
      {
        "type": "h2",
        "text": "Adelaide Smartest and Best Value Light Gauge steel framing Company"
      },
      {
        "type": "p",
        "text": "We strive to do our best and that is why service and professionalism are our priorities. We offer fast and professional service in many areas of Adelaide. Our experienced team offers in-house light and mild steel services, with the advantage of getting the job done faster, allowing you to complete your project faster. Fast follow-up Contact us today for more information."
      }
    ],
    "id": "2"
  },
  {
    "slug": "steel-fabrication-adelaide",
    "title": "Steel Fabrication Adelaide",
    "category": "Steel Fabrication",
    "date": "20 April 2023",
    "readTime": "3 min read",
    "image": "/blog/steel-fabrication-adelaide.jpg",
    "excerpt": "Choosing Steel Fabrication Adelaide to support your upcoming commercial or industrial project is a fundamental step in any business. The strength and reliability of steel make it i...",
    "blocks": [
      {
        "type": "p",
        "text": "Choosing the right steel fabrication partner in Adelaide to support your upcoming commercial or residential project is a fundamental step for any builder. The strength and reliability of steel make it ideal for structural and architectural applications, making a hands-on engineering approach even more important."
      },
      {
        "type": "p",
        "text": "When selecting a steel fabricator, project managers need to balance budget constraints, technical requirements and the expertise needed for the project. At AUZIE STEEL, we provide our customers with decades of reliable experience and a complete design-to-delivery service. Use this guide to choose a reliable steel fabricator for your next build."
      },
      {
        "type": "h2",
        "text": "Advantages of Using an Established Steel Fabricator"
      },
      {
        "type": "p",
        "text": "With many fabrication workshops supplying steel across Adelaide, evaluating multiple providers can take time. Working with an established, local manufacturer offers clear advantages for your build:"
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Solutions developed from experience: When you have a challenging project involving modern architectural design, you want to work with an established team that understands complex engineering requirements.",
          "Quality, safety and uncompromising reliability: Proven manufacturing processes mean safer site installation and framing that conforms accurately to your blueprints and specifications.",
          "Clear end-to-end communication: Dedicated project coordination keeps you informed on production timelines, engineering sign-offs, and scheduled crane-truck delivery.",
          "Advanced technology for fast and accurate manufacturing: Modern steel fabrication requires computer-aided design (CAD) and automated roll-forming equipment to form steel to exact tolerances."
        ]
      },
      {
        "type": "h3",
        "text": "What Makes AUZIE STEEL Different?"
      },
      {
        "type": "p",
        "text": "With a deep understanding of construction project management and an experienced local team, we deliver dependable service that helps you avoid costly site delays."
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Decades of industry experience: From sophisticated commercial developments to custom residential builds, we have the engineering and manufacturing capability to deliver end-to-end framing solutions.",
          "Computerised precision: Today, we operate as a manufacturer using computerised technology, relying on 3D CAD detailing and automated roll-forming for millimetre-accurate tolerances and faster turnaround."
        ]
      }
    ],
    "id": "3"
  },
  {
    "slug": "residential-steel-construction",
    "title": "Residential Steel Construction",
    "category": "Construction",
    "date": "20 April 2023",
    "readTime": "3 min read",
    "image": "/blog/residential-steel-construction.jpg",
    "excerpt": "Auzie Steel offers end-to-end steel frame solutions for all needs of the residential steel construction sector. We use a world-class manufacturing process to build a durable Light...",
    "blocks": [
      {
        "type": "p",
        "text": "Auzie Steel offers end-to-end steel frame solutions for all needs of the residential steel construction sector. We use a world-class manufacturing process to build a durable Light Weight Steel (LGS) frame from Auzie Steel."
      },
      {
        "type": "p",
        "text": "Our residential steel construction framing service creates precise, durable, and strong metal home framing from the ground up—from steel ceiling beams, wall frames, and roof trusses to custom facades and architectural features. AUZIE STEEL has manufactured a wide range of residential frames, from complex duplexes and townhouses to high-quality custom homes. Built with AUZIE STEEL framing, your home benefits from professional engineering and precision design, delivering a non-combustible structural frame that is resistant to termites, borers, and fungi, and will not shrink or warp."
      },
      {
        "type": "p",
        "text": "Over time, your home will maintain the same structural integrity it was delivered with, reducing ongoing upkeep and maintenance costs. In addition, light gauge steel (LGS) allows larger clear spans, giving architects greater design freedom compared to timber. A steel house frame does not settle or shrink like a timber frame, which greatly reduces cracking in plaster and cornices."
      },
      {
        "type": "p",
        "text": "AUZIE STEEL is Adelaide’s leading supplier of residential steel framing structures, with proven capability across complex multi-storey builds including four-storey apartment buildings."
      },
      {
        "type": "h2",
        "text": "Reasons for using residential steel construction"
      },
      {
        "type": "p",
        "text": "There’s a reason steel frames are emerging as the preferred choice for modern home framing. AUZIE STEEL's customisable steel frames provide long-term security and quality, ensuring a home with:"
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Improved finish – precision steel framing means no ripples or bumps on walls, ceilings or roofs and no “nail popping” in plasterboard cladding."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Durable Quality – Steel is one of the most durable building materials. Unlike timber, a steel house frame will not warp, shrink, rot, or settle over time. As a result, as your home ages, you experience fewer stuck doors and windows."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Termite resistance – Almost a third of Australian homes show some termite activity. Steel is 100% termite resistant and does not attract or sustain termites, keeping the primary structure of your home protected for decades."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Fire Resistance – Timber houses are highly susceptible to damage from fire and extreme heat. Steel house frames, on the other hand, are non-combustible, offering superior protection in bushfire-prone areas."
        ]
      },
      {
        "type": "h3",
        "text": "Why Choose AUZIE STEEL"
      },
      {
        "type": "p",
        "text": "AUZIE STEEL has delivered distinctive residential steel construction solutions throughout Adelaide. Starting a residential project with AUZIE STEEL ensures:"
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Complete confidence that Adelaide’s experienced steel home frame team is engineering and manufacturing the durable primary structure of your new home."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Steel frames are manufactured in-house using the most advanced engineering and construction systems available anywhere in the world."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "A solution-oriented approach to residential projects from a team experienced in all forms of residential design."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "We are the leading manufacturer of customizable steel frames for the local building industry, based in residential steel construction Adelaide we rely on the latest technologies to produce housing frames made from light gauge steel."
        ]
      }
    ],
    "id": "4"
  },
  {
    "slug": "residential-steel-truss",
    "title": "Residential Steel Truss",
    "category": "Steel Trusses",
    "date": "20 April 2023",
    "readTime": "3 min read",
    "image": "/blog/residential-steel-truss.jpg",
    "excerpt": "Our residential steel truss is lightweight and built to any design using high-end software and equipment. Our residential steel trusses are manufactured at our Adelaide facility us...",
    "blocks": [
      {
        "type": "p",
        "text": "Our residential steel truss is lightweight and built to any design using high-end software and equipment. Our residential steel trusses are manufactured at our Adelaide facility using high quality Australian steel. We deliver to all areas of Adelaide."
      },
      {
        "type": "p",
        "text": "Residential steel trusses offer many advantages for both builders and customers. They are lightweight, making them easy to handle on site, yet stiff enough to allow longer spans with less material. The use of steel roof trusses enhances the fire protection of the roof area as combustible material in the roof cavity is significantly reduced. Residential steel trusses can be manufactured to accommodate a variety of roofing materials, providing flexibility in building design. As steel is a recyclable material, it offers both environmental and cost benefits."
      },
      {
        "type": "h2",
        "text": "We can also provide steel wall frames and steel floor systems."
      },
      {
        "type": "p",
        "text": "Prefabricating residential steel trusses in our factory can significantly reduce construction time on site. AUZIE STEEL uses high-tensile BlueScope TRUECORE® steel, backed by a 50-year warranty (subject to applicable terms)."
      },
      {
        "type": "p",
        "text": "Trusses are the most economical construction method for all types of roofs. A truss can be thought of as an engineered structural beam. We manufacture trusses that are most commonly used in roof structures. Lattice trusses reduce construction time as only the external walls need to be designed as load-bearing walls. The most beneficial part of trusses is reducing on-site work and the impact of wet weather on construction programs, making floor structure design simpler and more cost-effective. Our trusses are used to create gable roofs, hip roofs and Dutch hip roofs."
      },
      {
        "type": "h2",
        "text": "Why Choose RESIDENTIAL STEEL TRUSS"
      },
      {
        "type": "p",
        "text": "Steel roof trusses offer many benefits for both builders and residents. If you are looking for reasons to choose steel for your next roof truss project, consider the following:"
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Non-combustible – Steel’s 100% non-combustible properties significantly reduce the amount of combustible material in your roof, greatly increasing the safety of any structure."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "LIGHTWEIGHT – Metal’s lightweight formula makes transportation and installation a dream. About half the weight of wood, the steel truss lifted and installed with one hand."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Rigidity – Despite its light weight, steel offers amazing stiffness, increasing span and reducing the need for roof mass."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Flexibility – We manufacture every truss to your design requirements, offering perfect precision and design freedom to achieve your dream structure."
        ]
      },
      {
        "type": "h3",
        "text": "Why Choose Auzie Steel Frame"
      },
      {
        "type": "p",
        "text": "As a leading provider of steel framing solutions in Adelaide, projects always start with the most durable and precise foundation possible. Choosing Auzie Steel Frame gives you the following benefits:"
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "It gives you the freedom to design without limits without fear of pushing the boundaries of traditional construction."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "With our bespoke products that are pre-engineered and ready to install, you benefit from reduced on-site labour requirements and faster installation times."
        ]
      },
      {
        "type": "list",
        "tag": "ul",
        "items": [
          "Our team of quality steel manufacturers have extensive experience in all aspects of the building and construction industry. We stand by to ensure that your project is delivered on time and within budget."
        ]
      }
    ],
    "id": "5"
  },
  {
    "slug": "steel-joists-in-adelaide",
    "title": "Steel joists in Adelaide",
    "category": "Steel Joists",
    "date": "31 March 2023",
    "readTime": "3 min read",
    "image": "/blog/steel-joists-in-adelaide.jpg",
    "excerpt": "Are you planning to build a new home or commercial building in Adelaide? If so, then you should consider using steel joists in your construction. Steel joists are a popular choice...",
    "blocks": [
      {
        "type": "h2",
        "text": "The Best Choice for Your Construction Needs"
      },
      {
        "type": "p",
        "text": "Are you planning to build a new home or commercial building in Adelaide? If so, then you should consider using steel joists in your construction. Steel joists are a popular choice among builders because of their durability, versatility, and cost-effectiveness."
      },
      {
        "type": "h3",
        "text": "What are Steel Joists?"
      },
      {
        "type": "p",
        "text": "Steel joists are horizontal structural members used to support the weight of a building’s floor or roof. While heavy commercial builds often use hot-rolled structural steel beams and girders (such as I-beams and H-beams), residential and light commercial projects typically use cold-formed light gauge steel joists and open-web trusses. These precision-engineered joists can be customised to fit the exact span and service-opening requirements of your project."
      },
      {
        "type": "h4",
        "text": "Why Choose Steel Joists in Adelaide?"
      },
      {
        "type": "p",
        "text": "If you’re building a structure in Adelaide, light gauge steel joists are an excellent choice for several reasons. Steel offers one of the highest strength-to-weight ratios of any building material, making it ideal for structures that need to support heavy loads or perform reliably in demanding weather conditions."
      },
      {
        "type": "p",
        "text": "Light gauge steel joists are also lightweight, which can help reduce on-site handling time and installation costs. Additionally, steel is non-combustible, making it well-suited for bushfire-prone areas when specified as part of a compliant building system."
      },
      {
        "type": "h4",
        "text": "Benefits of Using Steel Joists in Adelaide"
      },
      {
        "type": "p",
        "text": "Durability: Steel joists are strong and dimensionally stable, resisting warping, shrinking, and termite attack so they maintain structural performance over the life of the building."
      },
      {
        "type": "p",
        "text": "Versatility: Steel joists are versatile and used across a wide range of residential and commercial construction projects, from upper-storey floors to suspended decks and roof structures."
      },
      {
        "type": "p",
        "text": "Cost-effectiveness: While material costs vary by project, steel joists can be more cost-effective over the long term due to minimal maintenance, pre-punched service conduits, and reduced on-site labour."
      },
      {
        "type": "p",
        "text": "Environmentally friendly: Steel is 100% recyclable, meaning it can be reused again and again without losing its structural quality or strength."
      },
      {
        "type": "p",
        "text": "Lightweight: Light gauge steel joists are lightweight compared with other building materials, making them easier to transport, crane, and install on site."
      },
      {
        "type": "h4",
        "text": "Why Choose Steel Joists for Your Adelaide Construction Project?"
      },
      {
        "type": "p",
        "text": "If you are looking for a strong, durable, and reliable flooring or roofing solution, steel joists are a proven choice. They can be customised to fit the specific engineering requirements of your project, delivering straight, squeak-free performance."
      },
      {
        "type": "h5",
        "text": "Conclusion"
      },
      {
        "type": "p",
        "text": "Steel joists are an excellent choice for anyone looking to build a strong, durable and versatile structure in Adelaide. If you’re planning an upcoming residential or commercial build and would like to learn more about our steel framing and joist solutions, contact us to learn more."
      }
    ],
    "id": "6"
  }
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogPostSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
