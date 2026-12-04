export const NEXOV_COLORS = {
  navy: "#080840",
  royal: "#3A70C8",
  ice: "#EDFAFF",
  white: "#FFFFFF",
  sky: "#85ADE2",
  powder: "#D0E6F8",
  altBg: "#F5FBFE",
  body: "#343B5B",
  border: "#D0E6F8",
  cyan: "#00D9FF",
  electric: "#0A52FF",
  violet: "#7135FF",
  magenta: "#ED36F5",
  gradient: "linear-gradient(110deg, #00D9FF 0%, #0A52FF 32%, #7135FF 65%, #ED36F5 100%)",
} as const;

export const NEXOV_INFO = {
  name: "NEXOV",
  website: "https://nexov.in",
  email: "hello@nexov.in",
  location: "Erode, India",
  established: "2023",
  tagline: "NEXOV. Building Digital Experiences.",
  positioning: "Building Digital Experiences That Move Businesses Forward.",
  philosophy:
    "Building meaningful digital experiences through design, engineering and innovation.",
  supporting:
    "Ideas become impactful digital experiences through creativity, engineering and technology.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const BUSINESS_DIVISIONS = [
  {
    id: "labs",
    name: "NEXOV LABS",
    focus: "Digital product development and engineering.",
    capabilities: [
      "Web development",
      "Web applications",
      "Mobile applications",
      "Full-stack development",
      "Backend and API development",
      "Custom software",
      "PWA development",
      "Technical implementation",
    ],
  },
  {
    id: "studio",
    name: "NEXOV STUDIO",
    focus: "Creative design and brand experiences.",
    capabilities: [
      "UI/UX design",
      "Product design",
      "Graphic design",
      "Brand identity",
      "Visual identity",
      "Figma prototyping",
      "Creative direction",
    ],
  },
  {
    id: "digital",
    name: "NEXOV DIGITAL",
    focus: "Digital marketing and growth.",
    capabilities: [
      "Digital marketing",
      "SEO",
      "Online presence",
      "Digital growth strategies",
      "Marketing solutions",
    ],
  },
] as const;

export const TECHNOLOGIES = [
  "Next.js 15",
  "React",
  "TypeScript",
  "Figma",
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind CSS",
  "Flutter",
  "Swift",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Vercel",
  "React Native",
] as const;

export const TECH_STACK_CATEGORIES = [
  { category: "Design", items: ["Figma"] },
  { category: "Frontend", items: ["Next.js 15", "React", "TypeScript", "HTML", "CSS", "JavaScript", "Tailwind CSS"] },
  { category: "Mobile", items: ["Flutter", "Swift", "React Native"] },
  { category: "Backend", items: ["Node.js"] },
  { category: "Database", items: ["PostgreSQL", "Prisma"] },
  { category: "Deployment", items: ["Vercel"] },
] as const;

export const SERVICE_GROUPS = [
  {
    id: "design",
    title: "Design",
    description:
      "Human-centered interfaces, cohesive brand systems, and visual craft engineered for clarity and adoption.",
    items: [
      "UI/UX Design",
      "Web Design",
      "Graphic Design",
      "Brand Identity",
      "Product Interface Design",
      "Wireframing and Prototyping",
    ],
    accent: "#080840",
    badgeBg: "rgba(255, 255, 255, 0.14)",
    surfaceBg: "#EDFAFF",
  },
  {
    id: "web",
    title: "Web Development",
    description:
      "Fast, responsive web platforms and progressive applications built on modern component architectures.",
    items: [
      "Website Development",
      "Business Website Development",
      "Web Application Development",
      "Responsive Web Development",
      "Progressive Web Applications",
    ],
    accent: "#3A70C8",
    badgeBg: "rgba(255, 255, 255, 0.18)",
    surfaceBg: "#F5FBFE",
  },
  {
    id: "mobile",
    title: "Mobile & Custom Software",
    description:
      "Cross-platform mobile apps and custom software tailored for smooth performance across iOS and Android.",
    items: [
      "Mobile App Development",
      "Custom Software Development",
      "Flutter & React Native",
    ],
    accent: "#080840",
    badgeBg: "rgba(255, 255, 255, 0.14)",
    surfaceBg: "#EDFAFF",
  },
  {
    id: "backend",
    title: "Full-Stack & APIs",
    description:
      "Reliable APIs, structured databases, and full-stack integrations designed to scale cleanly with your product.",
    items: [
      "Full-Stack Development",
      "Backend & API Development",
    ],
    accent: "#3A70C8",
    badgeBg: "rgba(255, 255, 255, 0.18)",
    surfaceBg: "#F5FBFE",
  },
  {
    id: "growth",
    title: "Digital Solutions",
    description:
      "Search visibility, dependable hosting, website rebuilding, and ongoing maintenance to keep products performing.",
    items: [
      "SEO Services",
      "Domain & Hosting",
      "Digital Marketing",
      "Website Rebuilding",
      "Maintenance and Support",
    ],
    accent: "#080840",
    badgeBg: "rgba(255, 255, 255, 0.14)",
    surfaceBg: "#EDFAFF",
  },
] as const;

export const PORTFOLIO_PROJECTS = [
  {
    id: "designflow",
    name: "DesignFlow Dashboard",
    category: "UI/UX",
    year: "2024",
    client: "TechCorp Inc.",
    description:
      "A clean product analytics and workflow interface crafted to simplify complex team operations with clear visual hierarchy.",
    tags: ["UI/UX Design", "Product Interface"],
  },
  {
    id: "shopnexov",
    name: "ShopNexov Platform",
    category: "E-Commerce",
    year: "2024",
    client: "RetailX Ltd.",
    description:
      "A modern digital commerce experience built for fast browsing, structured product discovery, and seamless checkout flows.",
    tags: ["E-Commerce", "Web Application"],
  },
  {
    id: "fittrack",
    name: "FitTrack Pro",
    category: "Mobile App",
    year: "2024",
    client: "HealthFirst",
    description:
      "A cross-platform fitness tracking mobile application designed around daily habit clarity, intuitive logging, and responsive feedback.",
    tags: ["Mobile Application", "UI/UX"],
  },
  {
    id: "lumina",
    name: "Lumina Brand Identity",
    category: "Branding",
    year: "2023",
    client: "Lumina Studios",
    description:
      "A cohesive brand identity system spanning typography, visual language, and digital brand touchpoints.",
    tags: ["Branding", "Visual Identity"],
  },
  {
    id: "nexov-site",
    name: "Nexov Agency Site",
    category: "Web Design",
    year: "2023",
    client: "Nexov",
    description:
      "The official digital presence for NEXOV, combining editorial typography, interactive motion, and clear service architecture.",
    tags: ["Web Design", "Brand Experience"],
  },
  {
    id: "payease",
    name: "PayEase Wallet",
    category: "Mobile App",
    year: "2023",
    client: "FinTech Solutions",
    description:
      "A streamlined mobile wallet interface designed for everyday transactions, clear balance visibility, and intuitive navigation.",
    tags: ["Mobile App", "FinTech UI"],
  },
  {
    id: "stylevault",
    name: "StyleVault Store",
    category: "E-Commerce",
    year: "2023",
    client: "Fashion Co.",
    description:
      "A curated fashion e-commerce storefront focused on editorial product presentation and responsive shopping journeys.",
    tags: ["E-Commerce", "Web Design"],
  },
  {
    id: "zenith",
    name: "Zenith Visual Identity",
    category: "Branding",
    year: "2022",
    client: "Zenith Corp.",
    description:
      "A comprehensive visual identity system establishing consistent typography, color, and brand guidelines across channels.",
    tags: ["Branding", "Graphic Design"],
  },
] as const;

export const WHY_NEXOV_HIGHLIGHTS = [
  {
    title: "Thoughtful Design",
    description:
      "Every experience starts with understanding the people who will use it.",
  },
  {
    title: "Purposeful Development",
    description:
      "We use modern technologies to build practical, reliable digital solutions.",
  },
  {
    title: "End-to-End Approach",
    description:
      "From concept and design to development and deployment, we bring the process together.",
  },
  {
    title: "Growth-Oriented Solutions",
    description:
      "We create digital products designed to evolve alongside your business.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    label: "01 — Research & Discovery",
    title: "Research & Discovery",
    description:
      "Understand business goals, target audiences and competitive landscape.",
  },
  {
    step: "02",
    label: "02 — Ideation & Planning",
    title: "Ideation & Planning",
    description:
      "Define architecture, wireframes, user flows and product roadmap.",
  },
  {
    step: "03",
    label: "03 — Design & Development",
    title: "Design & Development",
    description:
      "Create high-fidelity interfaces and develop scalable digital products.",
  },
  {
    step: "04",
    label: "04 — Launch & Delivery",
    title: "Launch & Delivery",
    description:
      "Deploy, provide documentation and offer post-launch support.",
  },
] as const;

export const BUDGET_OPTIONS = [
  "Under $500",
  "$500–$2,000",
  "$2,000–$5,000",
  "$5,000+",
] as const;
