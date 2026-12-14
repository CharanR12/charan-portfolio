// ─────────────────────────────────────────────────────────────
// ALL SITE COPY. Anything marked PLACEHOLDER needs your real content.
// ─────────────────────────────────────────────────────────────

export const INTRO = {
  hello: "Hello, I am Charan.",
  role: "The designer who also ships the code.",
  tagline: "UI/UX designer & developer",
  location: "India · IST",
};

// PLACEHOLDER — real numbers only. value=null renders "—".
export const NUMBERS = {
  hero: { value: null as number | null, suffix: "+", label: "Years designing products" },
  card: { title: "Projects taken from Figma to production", value: null as number | null, suffix: "" },
  odometer: { title: "Design-to-dev handoffs I didn't need", value: null as number | null, suffix: "%" },
  small: [
    { value: null as number | null, suffix: "+", label: "Screens designed" },
    { value: null as number | null, suffix: "", label: "Live products" },
  ],
};

export const PROCESS = {
  label: "How I work",
  title: "From blank page to production",
  text: "One person across research, interface and code — so nothing gets lost in handoff.",
  steps: [
    {
      n: ".01", title: "Discover", icon: "search",
      text: "Understand the people, the problem and the constraints before drawing a single box.",
      points: ["Stakeholder & user interviews", "Flows and journey maps", "Audit of what exists"],
    },
    {
      n: ".02", title: "Design", icon: "pen",
      text: "Interfaces and systems in Figma, prototyped and tested until the flow feels obvious.",
      points: ["Wireframes to high fidelity", "Design systems & tokens", "Interactive prototypes"],
    },
    {
      n: ".03", title: "Build", icon: "code",
      text: "The same design, shipped as production front-end with real data and auth.",
      points: ["React & Next.js", "Supabase & Clerk", "Accessible, responsive UI"],
    },
    {
      n: ".04", title: "Ship", icon: "rocket",
      text: "Deploy, measure and iterate — the work isn't done when the Figma file is.",
      points: ["CI/CD & deploys", "Analytics & performance", "Iteration on real usage"],
    },
  ],
};

export interface Project {
  slug: string;
  n: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  tone: string; // placeholder cover colour
  problem: string;
  process: { stage: string; text: string }[];
  result: string;
}

// PLACEHOLDER — replace with real projects
export const PROJECTS: Project[] = [
  {
    slug: "project-one", n: ".01", title: "Project One", role: "Lead UI/UX · Front-end", year: "2026",
    summary: "One line on what it is and the outcome.", tone: "#e8b547",
    problem: "Describe the problem, who had it, and why it mattered.",
    process: [
      { stage: "Discover", text: "What you learned." },
      { stage: "Design", text: "Key design decisions." },
      { stage: "Build", text: "What you shipped and how." },
    ],
    result: "Measured result — real numbers only.",
  },
  {
    slug: "project-two", n: ".02", title: "Project Two", role: "Product Designer", year: "2025",
    summary: "One line on what it is and the outcome.", tone: "#c9822e",
    problem: "Describe the problem, who had it, and why it mattered.",
    process: [
      { stage: "Discover", text: "What you learned." },
      { stage: "Design", text: "Key design decisions." },
      { stage: "Build", text: "What you shipped and how." },
    ],
    result: "Measured result — real numbers only.",
  },
  {
    slug: "project-three", n: ".03", title: "Project Three", role: "Designer & Developer", year: "2025",
    summary: "One line on what it is and the outcome.", tone: "#f5d78e",
    problem: "Describe the problem, who had it, and why it mattered.",
    process: [
      { stage: "Discover", text: "What you learned." },
      { stage: "Design", text: "Key design decisions." },
      { stage: "Build", text: "What you shipped and how." },
    ],
    result: "Measured result — real numbers only.",
  },
  {
    slug: "project-four", n: ".04", title: "Project Four", role: "UI/UX", year: "2024",
    summary: "One line on what it is and the outcome.", tone: "#a8741f",
    problem: "Describe the problem, who had it, and why it mattered.",
    process: [
      { stage: "Discover", text: "What you learned." },
      { stage: "Design", text: "Key design decisions." },
      { stage: "Build", text: "What you shipped and how." },
    ],
    result: "Measured result — real numbers only.",
  },
];

// PLACEHOLDER
export const ABOUT = {
  statement: "Design that survives contact with code.",
  bio: "I'm Charan — a UI/UX designer who works across design, development and ops. I design in Figma and build in React and Next.js, so what gets shipped is what was designed.",
  facts: [
    ["Based", "India · remote-friendly"],
    ["Focus", "Product UI, design systems"],
    ["Stack", "Figma · React · Next.js · Supabase"],
    ["Outside work", "PLACEHOLDER"],
  ] as [string, string][],
};

export const CONTACT = {
  headline: ["Let's build", "something", "real."],
  email: "ragupathicharan@gmail.com",
  resume: "#", // PLACEHOLDER
  links: [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/charan-ragupathi" },
    { name: "Instagram", href: "https://www.instagram.com/charannn.r/" },
    { name: "GitHub", href: "#" }, // PLACEHOLDER
  ],
};
