// ─────────────────────────────────────────────────────────────
// ALL SITE COPY LIVES HERE. Items marked PLACEHOLDER need real content.
// ─────────────────────────────────────────────────────────────

export const POSITIONING = "Designer who ships."; // PLACEHOLDER — approve or replace

export const HERO_SUB =
  "I design product experiences in Figma and build them in React & Next.js — from first sketch to production.";

// PLACEHOLDER — your three beliefs
export const MANIFESTO = [
  "Clarity over decoration.",
  "Systems over screens.",
  "Shipped over perfect.",
];

export const CAPABILITIES = [
  {
    key: "design",
    index: "01",
    title: "Design",
    line: "Research, flows, interfaces and design systems.",
    items: ["UI/UX", "Figma", "Design systems", "Prototyping", "User research"],
  },
  {
    key: "build",
    index: "02",
    title: "Build",
    line: "Production front-ends with real data and auth.",
    items: ["React", "Next.js", "Node", "Supabase", "Clerk"],
  },
  {
    key: "ops",
    index: "03",
    title: "Ops",
    line: "Shipping, monitoring and keeping things running.",
    items: ["Deploys", "CI/CD", "Performance", "Analytics", "Iteration"],
  },
] as const;

export const TOOLS = [
  "Figma", "React", "Next.js", "TypeScript", "Node", "Supabase", "Clerk",
  "Tailwind", "GSAP", "Three.js", "Vercel", "Git",
];

export interface Project {
  slug: string;
  title: string;
  role: string;
  year: string;
  outcome: string;
  tags: string[];
  color: string; // used for gradient placeholder art
  problem: string;
  process: { stage: "Wireframe" | "Design" | "Build"; text: string }[];
  decisions: string[];
  result: string;
}

// PLACEHOLDER — replace with real projects (3–4)
export const PROJECTS: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    role: "Lead UI/UX · Front-end",
    year: "2026",
    outcome: "Outcome metric goes here",
    tags: ["Enterprise", "Design system", "Next.js"],
    color: "#e8b547",
    problem: "Describe the problem, who had it, and why it mattered.",
    process: [
      { stage: "Wireframe", text: "How you mapped the flows and structure." },
      { stage: "Design", text: "Key visual and interaction decisions in Figma." },
      { stage: "Build", text: "What you shipped and with which stack." },
    ],
    decisions: ["Decision one and why.", "Decision two and why.", "Trade-off you made."],
    result: "Measured result — real numbers only.",
  },
  {
    slug: "project-two",
    title: "Project Two",
    role: "Product Designer",
    year: "2025",
    outcome: "Outcome metric goes here",
    tags: ["Mobile", "Research", "Prototype"],
    color: "#c9822e",
    problem: "Describe the problem, who had it, and why it mattered.",
    process: [
      { stage: "Wireframe", text: "How you mapped the flows and structure." },
      { stage: "Design", text: "Key visual and interaction decisions in Figma." },
      { stage: "Build", text: "What you shipped and with which stack." },
    ],
    decisions: ["Decision one and why.", "Decision two and why.", "Trade-off you made."],
    result: "Measured result — real numbers only.",
  },
  {
    slug: "project-three",
    title: "Project Three",
    role: "Designer & Developer",
    year: "2025",
    outcome: "Outcome metric goes here",
    tags: ["SaaS", "Supabase", "Clerk"],
    color: "#f5d78e",
    problem: "Describe the problem, who had it, and why it mattered.",
    process: [
      { stage: "Wireframe", text: "How you mapped the flows and structure." },
      { stage: "Design", text: "Key visual and interaction decisions in Figma." },
      { stage: "Build", text: "What you shipped and with which stack." },
    ],
    decisions: ["Decision one and why.", "Decision two and why.", "Trade-off you made."],
    result: "Measured result — real numbers only.",
  },
];

// PLACEHOLDER — set SHOW_IMPACT=false if you don't have real numbers
export const SHOW_IMPACT = true;
export const IMPACT = [
  { value: 0, suffix: "+", label: "Years designing" },
  { value: 0, suffix: "", label: "Products shipped" },
  { value: 0, suffix: "k", label: "Users reached" },
];

// PLACEHOLDER
export const ABOUT = {
  bio: "I'm Charan — a UI/UX designer who also writes the code. I work across design, development and ops, so ideas don't get lost between Figma and production.",
  personal: "One personal detail outside work goes here.",
  location: "India · Working worldwide",
};

export const CONTACT = {
  email: "ragupathicharan@gmail.com",
  resume: "#", // PLACEHOLDER — /resume.pdf
  links: [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/charan-ragupathi" },
    { name: "Instagram", href: "https://www.instagram.com/charannn.r/" },
    { name: "GitHub", href: "#" }, // PLACEHOLDER
  ],
};
