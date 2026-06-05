export const PHONE = "(808) 216-0272";
export const PHONE_HREF = "tel:+18082160272";
export const BUSINESS_NAME = "Ford Painting Professionals";
export const OWNER = "Dean Ford";
export const LOCATION = "Wahiawa, HI";
export const LICENSE = "CT-25781";

export const NAV_LINKS = [
  { href: "/", label: "Home", match: (path: string) => path === "/" },
  {
    href: "/services",
    label: "Services & Work",
    match: (path: string) => path.startsWith("/services"),
  },
  {
    href: "/about",
    label: "About",
    match: (path: string) => path.startsWith("/about"),
  },
] as const;

export const services = [
  {
    title: "Interior & Exterior Painting",
    description:
      "Our specialty. Clean prep, sharp lines, the kind of finish that holds up to Hawaii's sun and rain.",
    items: [
      "Whole-home repaints",
      "Color consultation",
      "Cabinet refinishing",
      "Trim, doors & ceilings",
    ],
    icon: "paint" as const,
  },
  {
    title: "Waterproofing",
    description:
      "Sealing, caulking, and surface waterproofing — the prevention work that saves on repairs later.",
    items: [
      "Vulnerable area sealing",
      "Caulking & weatherproofing",
      "Surface waterproofing",
      "Moisture barrier work",
    ],
    icon: "water" as const,
  },
  {
    title: "Concrete Spall Repair",
    description:
      "Our specialty. Deep prep, clean restoration. Concrete that's ready for paint and built to last.",
    items: [
      "Concrete prep & restoration",
      "Crack sealing",
      "Surface deterioration repair",
      "Pre-paint stabilization",
    ],
    icon: "concrete" as const,
  },
  {
    title: "Power Washing",
    description:
      "Clean prep is everything. We power wash before we paint — and stand-alone for property refreshes.",
    items: [
      "Pre-paint preparation",
      "Exterior cleaning",
      "Concrete & masonry",
      "Driveway & walkway cleaning",
    ],
    icon: "wash" as const,
  },
  {
    title: "Wallpapering",
    description:
      "Hanging, removal, and replacement. Smooth installation that lasts.",
    items: ["Installation", "Removal", "Replacement", "Repair"],
    icon: "layers" as const,
  },
  {
    title: "Epoxy Coatings",
    description:
      "Floor coatings and high-traffic surface protection — built for commercial and high-rise spaces.",
    items: [
      "Garage floors",
      "Commercial spaces",
      "High-traffic areas",
      "Custom finishes",
    ],
    icon: "epoxy" as const,
  },
  {
    title: "Carpentry & Water Rot",
    description:
      "Carpentry repair, water rot restoration, and plaster fixes — done before the paint goes on.",
    items: [
      "Water rot restoration",
      "Carpentry repair",
      "Plaster repairs",
      "Pre-paint structural fixes",
    ],
    icon: "home" as const,
  },
  {
    title: "Specialty Coatings",
    description:
      "Textured ceilings, paint removal, and specialty finishes for jobs that need more than a brush.",
    items: [
      "Textured ceilings",
      "Paint removal",
      "Specialty coatings",
      "Wall covering installation",
    ],
    icon: "layers" as const,
  },
] as const;

export const gallery = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Two-story repaint — new natural linen & mediterranean blue",
    caption: "Two-story repaint — new natural linen & mediterranean blue",
    objectPosition: "center 50%",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Branded Ford truck on a Mililani repaint",
    caption: "Branded Ford truck on a Mililani repaint",
    objectPosition: "center 50%",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Crew prepping a high-rise wall",
    caption: "Crew prepping a high-rise wall",
    objectPosition: "center 50%",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Concrete spall repair — deep prep work",
    caption: "Concrete spall repair — deep prep work",
    objectPosition: "center 50%",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Vaulted-ceiling living-room paint",
    caption: "Vaulted-ceiling living-room paint",
    objectPosition: "center 35%",
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Ford Painting van — licensed, insured, free estimates",
    caption: "Ford Painting van — licensed, insured, free estimates",
    objectPosition: "center 50%",
  },
] as const;

export const properties = [
  {
    src: "/images/property-1.jpg",
    alt: "The Contessa — high-rise project",
    caption: "The Contessa — high-rise project",
  },
  {
    src: "/images/property-2.jpg",
    alt: "The Naniloa — Hilo resort exterior & waterproofing",
    caption: "The Naniloa — Hilo resort exterior & waterproofing",
  },
  {
    src: "/images/property-3.jpg",
    alt: "Fairway Manor condo",
    caption: "Fairway Manor condo",
  },
  {
    src: "/images/property-4.jpg",
    alt: "Napali Gardens",
    caption: "Napali Gardens",
  },
] as const;

export const reviews = [
  {
    quote:
      "When Dean inspected our home to develop his quote, he answered all my questions and provided solid advice. After we approved his quote, his team thoroughly prepped the house — power wash, covered fixtures and windows, covered our neighbor's car to prevent over-spray, and caulked vulnerable moisture areas. They identified wood rot at gutter corners, repaired it in a timely fashion, and even replaced corner sidings and sealed the gutter corners. Quality work, fair pricing, and they kept their word.",
    attr: "Verified Yelp Review",
  },
  {
    quote:
      "They were fast and excellent. One of the lowest quotes received. Very neat — moved furniture and stuff away from the walls then put it back. Would use Dean and his crew again.",
    attr: "Verified Yelp Review",
  },
] as const;

export const whyCards = [
  {
    title: "Licensed",
    text: "CT-25781 · Painting & Waterproofing",
    icon: "shield" as const,
  },
  {
    title: "Insured",
    text: "Fully bonded & covered",
    icon: "award" as const,
  },
  {
    title: "Since 2003",
    text: "20+ years on Oahu",
    icon: "clock" as const,
  },
  {
    title: "4.5★ on Yelp",
    text: '38 reviews · "fast & excellent"',
    icon: "star" as const,
  },
] as const;

export const sectors = [
  {
    title: "Residential",
    text: "Whole-home and unit painting island-wide",
    icon: "home" as const,
  },
  {
    title: "Commercial",
    text: "Offices, retail, multi-unit properties",
    icon: "building" as const,
  },
  {
    title: "High Rise",
    text: "Specialized for tall-building exteriors & interiors",
    icon: "award" as const,
  },
  {
    title: "Town Home",
    text: "HOA-coordinated, design-committee-friendly",
    icon: "layers" as const,
  },
  {
    title: "Military Housing",
    text: "Approved military & government contractor",
    icon: "flag" as const,
  },
] as const;
