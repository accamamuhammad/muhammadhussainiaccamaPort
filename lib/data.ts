export const site = {
  title: "Accama Muhammad | Full-Stack Developer",
  logo: "ACCAMA.DEV",
  location: "Abuja, NG",
  email: "hello@accama.dev",
};

export const hero = {
  eyebrow: "ACCAMA.DEV // NEW GAME",
  headingLine1: "Building",
  headingLine2: "Modern Web Apps.",
  description:
    "Hi, I'm Accama Muhammad, a Full-Stack Developer based in Abuja, Nigeria. I build fast, scalable web applications with React, Next.js, and TypeScript. My focus is creating products that look great, perform exceptionally, and solve real business problems.",
};

export const levelSelect = {
  eyebrow: "Level select",
  heading: "Featured Projects",
  description:
    "Explore a selection of production-ready applications and client projects. Every project is fully responsive, optimized for performance, and deployed live.",
};

export type Project = {
  slot: string;
  index: string;
  title: string;
  description: string;
  url: string;
};

export const projects: Project[] = [
  {
    slot: "SLOT 01",
    index: "01",
    title: "LoadStack",
    description:
      "AI-powered developer platform that analyzes your workflow and recommends the best VS Code extensions, tools, and configurations to improve productivity.",
    url: "https://vision-template-website.vercel.app/",
  },
  {
    slot: "SLOT 02",
    index: "02",
    title: "Envision",
    description:
      "High-converting marketing website built with Next.js, optimized for speed, SEO, and lead generation.",
    url: "https://vision-template-website.vercel.app/",
  },
  {
    slot: "SLOT 03",
    index: "03",
    title: "Business Consultant",
    description:
      "Modern business website featuring responsive design, engaging animations, and a conversion-focused user experience.",
    url: "https://upreach-template-website.vercel.app/",
  },
];

export const about = {
  waypoint: "STOP 01",
  eyebrow: "Player profile",
  heading: "About Me",
  description:
    "I'm a Full-Stack Developer who enjoys building fast, interactive, and user-focused web applications. My primary stack includes React, Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and AI APIs. Alongside client work, I build developer tools and experiment with AI-powered products.",
};

export type Metric = { value: string; label: string };

export const metrics: Metric[] = [
  { value: "15+", label: "Websites Built" },
  { value: "8+", label: "Modern Technologies" },
  { value: "3+", label: "Years Learning & Building" },
  { value: "100%", label: "Responsive Design" },
];

export const metricBadges = ["Performance First", "SEO Optimized"];

export type QuestItem = {
  when: string;
  role: string;
  detail: string;
};

export const experience = {
  waypoint: "STOP 02",
  eyebrow: "Career progress",
  heading: "Experience",
  items: [
    {
      when: "Dec 2025 — Present",
      role: "Web Developer",
      detail: "Nile MSSN",
    },
    {
      when: "Aug 2025 — Present",
      role: "Founder & Full-Stack Developer",
      detail:
        "Protus Web — Building modern websites and SaaS products for startups, businesses, and creators.",
    },
    {
      when: "May 2025",
      role: "React Fundamentals",
      detail: "Mastering Hooks and Dynamic Rendering — Bro Code",
    },
    {
      when: "Sept 2024",
      role: "Front-End Web Development",
      detail: "HTML, CSS, JavaScript & TailwindCSS — FreeCodeCamp",
    },
  ] satisfies QuestItem[],
};

export type Post = {
  date: string;
  title: string;
  url: string;
};

export const blog = {
  waypoint: "STOP 03",
  eyebrow: "Writing",
  heading: "Thoughts on Web Development",
  posts: [
    {
      date: "04.09.2025",
      title: "7 Tailwind CSS Features You're Not Using But Should",
      url: "https://accamamuhammad.hashnode.dev/7-tailwind-css-features-youre-not-using-but-should",
    },
    {
      date: "30.07.2024",
      title: "7 Reasons Why TailwindCSS Outshines Traditional CSS",
      url: "https://accamamuhammad.hashnode.dev/7-reasons-why-tailwindcss-outshines-traditional-css",
    },
  ] satisfies Post[],
};

export const skillsSection = {
  waypoint: "STOP 04",
  eyebrow: "Skill tree",
  heading: "Tech Stack",
  description:
    "Technologies I use to design, build, deploy, and maintain modern web applications.",
};

export const tech = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "Prisma",
  "PostgreSQL",
  "Neon",
  "Git",
  "GitHub",
  "Clerk",
  "Stripe",
  "OpenAI API",
  "Vercel",
  "Figma",
];

export const bonus = {
  label: "Catch the Tech Stack",
  tag: "SECRET ROOM ★",
  note: "A tiny arcade break — catch the falling tech, chase a high score. Purely for fun, no strings attached.",
};

export const nav = {
  links: [
    { label: "Projects", href: "#levels" },
    { label: "Experience", href: "#quest" },
    { label: "Tech Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ],
  cta: "Hire Me",
};

export const footer = {
  eyebrow: "Ready to build something?",
  headingLine1: "Need a high-performance website or web application?",
  headingLine2: "Let's turn your idea into reality.",
};
