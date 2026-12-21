export interface SitemapSubItem {
  label: string;
  slug: string;
  description: string;
}

export interface SitemapCategory {
  title: string;
  href: string;
  description: string;
  items: SitemapSubItem[];
}

export const INTERIORS_CATEGORIES: SitemapCategory[] = [
  {
    title: "Residential Interiors",
    href: "/interiors/residential",
    description:
      "Bespoke private residences across the UAE crafted with interior design clarity, tactile materials, and serene spatial flow.",
    items: [
      {
        label: "Villa Interiors",
        slug: "villa-interiors",
        description:
          "Expansive private villas tailored from structural spatial planning to custom stone, timber, and brass joinery.",
      },
      {
        label: "Apartment Interiors",
        slug: "apartment-interiors",
        description:
          "Refined urban apartments maximizing natural light, storage integration, and effortless everyday luxury.",
      },
      {
        label: "Penthouse Interiors",
        slug: "penthouse-interiors",
        description:
          "Double-height sky residences featuring book-matched marble, panoramic glazing treatments, and ambient lighting.",
      },
      {
        label: "Townhouse Interiors",
        slug: "townhouse-interiors",
        description:
          "Multi-level townhouse transformations uniting vertical circulation, courtyard light, and family comfort.",
      },
      {
        label: "Full Home Interiors",
        slug: "full-home-interiors",
        description:
          "End-to-end interior design and execution from concept boards through white-glove turnkey handover.",
      },
    ],
  },
  {
    title: "Commercial Interiors",
    href: "/interiors/commercial",
    description:
      "Distinctive commercial environments engineered for brand presence, operational flow, and lasting material durability.",
    items: [
      {
        label: "Office Interiors",
        slug: "office-interiors",
        description:
          "Executive workspaces balancing acoustic privacy, collaborative lounges, and ergonomic interior design precision.",
      },
      {
        label: "Retail Interiors",
        slug: "retail-interiors",
        description:
          "Boutique and flagship retail spaces designed to frame collections with bespoke display millwork and lighting.",
      },
      {
        label: "Restaurant Interiors",
        slug: "restaurant-interiors",
        description:
          "Hospitality dining rooms combining atmospheric illumination, tactile upholstery, and back-of-house efficiency.",
      },
      {
        label: "Hotel Interiors",
        slug: "hotel-interiors",
        description:
          "Luxury suites, lobbies, and lounges crafted to deliver memorable guest experiences across every touchpoint.",
      },
      {
        label: "Salon & Beauty Interiors",
        slug: "salon-beauty-interiors",
        description:
          "Calm, luminous wellness and beauty sanctuaries with custom vanity stations and natural stone finishes.",
      },
      {
        label: "Corporate Interiors",
        slug: "corporate-interiors",
        description:
          "Headquarters and boardroom suites reflecting institutional authority, warmth, and contemporary UAE craftsmanship.",
      },
    ],
  },
];

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  description: string;
  points: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: "01",
    slug: "interior-design",
    title: "Interior Design",
    description:
      "Holistic concept development and interior design direction tailored to each client's lifestyle or brand identity.",
    points: [
      "Concept Direction & Interior Design Mood",
      "Custom Furniture & Millwork Design",
      "Art & Styling Curation",
    ],
  },
  {
    number: "02",
    slug: "space-planning",
    title: "Space Planning",
    description:
      "Disciplined zoning, circulation mapping, and volumetric optimization to unlock the full potential of every floor plan.",
    points: [
      "Interior Design Layout & Zoning",
      "Circulation & Sightline Studies",
      "Ergonomic & Functional Optimization",
    ],
  },
  {
    number: "03",
    slug: "3d-design-visualization",
    title: "3D Design & Visualization",
    description:
      "Photorealistic 3D renderings and daylight simulations allowing you to experience every room before site execution begins.",
    points: [
      "Photorealistic Interior Renders",
      "Material & Lighting Simulations",
      "Virtual Walkthrough Previews",
    ],
  },
  {
    number: "04",
    slug: "fit-out-execution",
    title: "Fit-Out & Execution",
    description:
      "Precision site engineering, MEP coordination, and artisan fit-out delivered to strict UAE building and quality standards.",
    points: [
      "Civil, MEP & Ceiling Execution",
      "Bespoke Joinery Installation",
      "Site Supervision & Quality Control",
    ],
  },
  {
    number: "05",
    slug: "renovation",
    title: "Renovation",
    description:
      "Comprehensive structural and aesthetic transformations for existing villas, apartments, and commercial properties.",
    points: [
      "Structural Reconfiguration",
      "Surface & Wet-Area Upgrades",
      "Authority Approvals & Compliance",
    ],
  },
  {
    number: "06",
    slug: "lighting-design",
    title: "Lighting Design",
    description:
      "Layered interior design, concealed, and decorative lighting schemes calibrated for circadian comfort and visual drama.",
    points: [
      "Concealed Cove & Perimeter Lighting",
      "DALI & Smart Scene Integration",
      "Bespoke Decorative Luminaires",
    ],
  },
  {
    number: "07",
    slug: "material-finish-selection",
    title: "Material & Finish Selection",
    description:
      "Direct sourcing of natural marble, travertine, smoked European oak, brushed brass, and artisanal textiles.",
    points: [
      "Natural Stone & Slab Selection",
      "Custom Metalwork & Patinas",
      "Curated Physical Sample Trays",
    ],
  },
  {
    number: "08",
    slug: "turnkey-interior-solutions",
    title: "Turnkey Interior Solutions",
    description:
      "Single-point accountability from initial brief and approvals through manufacturing, installation, and key handover.",
    points: [
      "Single-Contract Project Delivery",
      "In-House Manufacturing & Procurement",
      "White-Glove Commissioning & Handover",
    ],
  },
];

export interface AboutSectionItem {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
}

export const ABOUT_RAK_SECTIONS: AboutSectionItem[] = [
  {
    slug: "about-us",
    title: "About Us",
    subtitle: "UAE Interior Design Studio",
    description:
      "RAK Interiors UAE is a multidisciplinary interior design and turnkey fit-out studio creating serene residential and commercial spaces across Dubai, Abu Dhabi, and the wider Emirates.",
  },
  {
    slug: "our-story",
    title: "Our Story",
    subtitle: "Founded in 2011",
    description:
      "Established in India in 2011, RAK Interiors began its journey with its headquarters in Kochi, Kerala. Over the years, we have grown into a trusted interior design and execution company, delivering thoughtfully crafted home interiors across Kerala, Karnataka and Tamil Nadu. Building on our strong presence across South India, we have now expanded our horizons to the UAE, bringing our expertise, craftsmanship and commitment to creating exceptional living spaces to a wider audience.",
  },
  {
    slug: "our-expertise",
    title: "Our Expertise",
    subtitle: "Design Through Execution",
    description:
      "From residential villas and penthouses to hospitality, retail, and corporate headquarters, we integrate spatial planning, 3D visualization, lighting design, and technical engineering.",
  },
  {
    slug: "our-team",
    title: "Our Team",
    subtitle: "Interior Designers & Site Engineers",
    description:
      "Our studio brings together principal interior designers, 3D visualizers, MEP coordinators, and dedicated project managers who oversee every millimeter on site.",
  },
  {
    slug: "our-manufacturing",
    title: "Our Manufacturing",
    subtitle: "In-House Joinery & Craft",
    description:
      "Supported by specialized joinery, stone fabrication, and metalwork workshops in the UAE, we control tolerances, finishes, and timelines directly from shop drawing to installation.",
  },
  {
    slug: "why-rak-interiors",
    title: "Why RAK Interiors",
    subtitle: "Single-Point Turnkey Accountability",
    description:
      "Transparent budgeting, authority-compliant engineering, direct material sourcing, and white-glove commissioning ensure your space is delivered on schedule and beyond expectation.",
  },
];

export interface BlogPost {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "warm-minimalism-uae-villas",
    category: "RESIDENTIAL DESIGN",
    date: "NOVEMBER 2026",
    title: "Warm Minimalism: Designing Sunlit UAE Villas with Natural Travertine",
    excerpt:
      "How honed limestone, breathable lime plaster, and shaded courtyard proportions create calm thermal and visual comfort in Emirates residences.",
  },
  {
    slug: "turnkey-fit-out-checklist",
    category: "FIT-OUT & EXECUTION",
    date: "OCTOBER 2026",
    title: "From 3D Visualization to Key Handover: Our Turnkey Fit-Out Protocol",
    excerpt:
      "A closer look at how coordinated MEP engineering, shop drawings, and in-house joinery eliminate site surprises.",
  },
  {
    slug: "layered-lighting-hospitality",
    category: "LIGHTING DESIGN",
    date: "SEPTEMBER 2026",
    title: "The Interior Design of Shadow: Layered Lighting for Penthouses & Salons",
    excerpt:
      "Balancing concealed perimeter coves, warm 2700K accents, and daylight glare control for effortless day-to-night ambience.",
  },
];
