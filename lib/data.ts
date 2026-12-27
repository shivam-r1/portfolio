import type {
  AboutContent,
  Certification,
  ContactContent,
  Education,
  ExperienceItem,
  HeroContent,
  NavLink,
  Project,
  SiteConfig,
  SkillGroup,
} from "@/lib/types";

/*
 * All site content lives here. Components import from this file only.
 * Search for `TODO_` to find values that still need to be filled in.
 */

export const siteConfig: SiteConfig = {
  name: "Shivam Ruhela",
  initials: "SR",
  title: "Full Stack Developer & Software Engineer",
  tagline: "I build full-stack products end to end.",
  description:
    "Shivam Ruhela is a full stack developer and software engineer (B.Tech CSE, DTU 2026) who builds production web apps with Next.js, NestJS, TypeScript and SQL. Currently a Full Stack Developer Intern at Infinity Assurance.",
  url: "TODO_SITE_URL", // e.g. https://shivamruhela.vercel.app
  locale: "en_IN",
  location: "Delhi NCR, India",
  email: "official.shivam0103@gmail.com",
  phone: "+91 7678692079",
  resumeUrl: "/resume.pdf",
  photo: {
    src: "/images/shivam.jpg",
    alt: "Portrait of Shivam Ruhela",
  },
  socials: [
    { platform: "github", label: "GitHub", href: "https://github.com/shivam-r1" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/shivam-dtu" },
    { platform: "leetcode", label: "LeetCode", href: "https://leetcode.com/u/Shreeradhakrishna/" },
    { platform: "email", label: "Email", href: "mailto:official.shivam0103@gmail.com" },
  ],
  github: {
    username: "shivam-r1",
  },
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "#github" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const hero: HeroContent = {
  greeting: "Hi, I'm",
  roles: [
    "Full Stack Developer",
    "Software Engineer",
    "Next.js + NestJS Builder",
    "CS Graduate, DTU '26",
  ],
  pitch:
    "I design, build and ship web products end to end: from data model and API to a polished, accessible UI. Currently a Full Stack Developer Intern at Infinity Assurance, and looking for a full-time Full Stack / SDE role.",
  primaryCta: { label: "View Projects", href: "#projects" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
};

export const about: AboutContent = {
  paragraphs: [
    "I'm a Computer Science graduate from Delhi Technological University (2026) who likes owning a product from the first schema to the last pixel. At Infinity Assurance I work on the company's customer portal and admin panel with Next.js, NestJS and SQL Server.",
    "Before that I automated quality testing for a production GenAI chatbot at Amdocs and built backend APIs for an organisational dashboard at AIDEOA. Outside work I built most of the backend for FreewayStudy, a live study platform made by a team of four, shipped QuickAI, a solo full-stack AI app, and solved 500+ DSA problems.",
    "I care about clean architecture, honest error handling and interfaces that feel fast. I'm currently looking for a full-time Full Stack / SDE role where I can keep shipping end to end.",
  ],
  facts: [
    { label: "Based in", value: "Delhi NCR, India" },
    { label: "Education", value: "B.Tech CSE, DTU (2026)" },
    { label: "Currently", value: "Full Stack Intern @ Infinity Assurance" },
    { label: "Focus", value: "Full-stack TypeScript" },
    { label: "DSA", value: "500+ problems solved" },
    { label: "Open to", value: "Full Stack / SDE roles" },
  ],
};

export const experience: ExperienceItem[] = [
  {
    id: "infinity-assurance",
    company: "Infinity Assurance",
    role: "Full Stack Developer Intern",
    type: "Internship",
    location: "New Delhi, India",
    start: "Aug 2026",
    end: "Present",
    summary:
      "Working on the company's customer portal and internal admin panel, across the Next.js frontend, NestJS API and SQL Server.",
    highlights: [
      "Built the online plan-purchase flow for the customer portal: a 25-endpoint NestJS module for catalogue, cart, promo codes, payment and cancellation, plus 7 pages and 60+ React components.",
      "Integrated a payment gateway with checksum verification and an idempotent callback, along with email, SMS and WhatsApp purchase notifications.",
      "Delivered 5 admin-panel modules: 50+ REST endpoints with DTO validation, 9 T-SQL stored procedures and 11 Next.js pages with approval workflows and bulk actions.",
      "Migrated a legacy master table into 3 normalised SQL Server tables in stages with rollback, and integrated an OCR + Gemini Vision service that auto-fills forms from uploaded bills.",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "SQL Server", "Gemini Vision"],
  },
  {
    id: "amdocs",
    company: "Amdocs",
    role: "Software Engineer Intern",
    type: "Internship",
    location: "Gurugram, India",
    start: "Jan 2026",
    end: "Jun 2026",
    summary:
      "Automated regression testing and LLM-based quality evaluation for a production GenAI billing chatbot.",
    highlights: [
      "Built a Python regression-testing framework for a GenAI billing chatbot, cutting validation time per run from 2–3 hours to 30–40 minutes across 2–3 releases a week.",
      "Automated an LLM-based evaluation pipeline in Langfuse that scores 400–600 conversation traces a day for completeness, factual accuracy and groundedness.",
      "Shipped pipeline-ready automation scripts into the team's Azure DevOps CI/CD workflow and resolved script-level issues during integration.",
      "Caught a defect where the chatbot answered confidently from incomplete billing data instead of surfacing the failure; tracked it to resolution in Octane.",
    ],
    stack: ["Python", "Langfuse", "Azure DevOps", "Octane", "LLM Evaluation"],
  },
  {
    id: "aideoa",
    company: "AIDEOA",
    role: "Full Stack Developer Intern",
    type: "Internship",
    location: "Remote",
    start: "Jan 2025",
    end: "Jul 2025",
    summary:
      "Backend APIs and MongoDB-backed features for an internal organisational dashboard.",
    highlights: [
      "Delivered backend APIs and MongoDB-integrated features for the internal dashboard staff use to manage and view association data.",
      "Maintained RESTful APIs across multiple dashboard modules with MongoDB persistence.",
      "Extended the JWT authentication system with backend token validation and frontend token handling so only authenticated users can reach the dashboard.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "JWT", "React"],
  },
];

export const projects: Project[] = [
  {
    id: "freewaystudy",
    title: "FreewayStudy",
    tagline: "Live study platform for university students",
    description:
      "Study platform with course notes, an AI resume builder and a portfolio generator that publishes each student's site on their own subdomain. Built by a team of four; I did most of the backend (Express, MongoDB, Redis) and part of the Next.js frontend.",
    kind: "team",
    category: "Full Stack",
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Redis", "ImageKit"],
    links: { live: "https://www.freewaystudy.in" },
    image: { src: "/images/projects/freewaystudy.jpg", alt: "FreewayStudy website" },
    featured: true,
    role: "Full-stack developer, mostly backend",
    highlights: [
      "REST API with 120+ endpoints covering resources, resumes, portfolios, projects and admin",
      "Student portfolios served on wildcard subdomains, stored gzipped in MongoDB and cached in Redis",
      "JWT auth with Google and GitHub sign-in, plus a separate admin role",
      "Batched email delivery designed for serverless time limits",
    ],
  },
  {
    id: "quickai",
    title: "QuickAI",
    tagline: "Full-stack AI toolkit with Gemini",
    description:
      "Solo full-stack AI app shipped in two weeks: content generation, PDF resume analysis with ATS feedback, an AI chat assistant and image generation, with PostgreSQL-backed auth and per-user history.",
    kind: "personal",
    category: "AI / LLM",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Gemini API", "ClipDrop API", "Vercel"],
    links: { github: "https://github.com/shivam-r1/QuickAi", live: "https://quick-ai-tech.vercel.app/" },
    image: { src: "/images/projects/quickai.jpg", alt: "QuickAI landing page" },
    featured: true,
    period: "2025",
    highlights: [
      "Resume pipeline: pdf-parse text extraction, structured Gemini prompts, strengths / weaknesses / ATS feedback",
      "Separate image-generation pipeline via the ClipDrop API",
      "PostgreSQL-backed authentication with per-user generation history",
    ],
  },
  {
    id: "wanderlust",
    title: "WanderLust",
    tagline: "Airbnb-style rental platform",
    description:
      "Full-stack rental listings app with image uploads, reviews and map integration. Ownership-based authorisation in Express middleware checks the logged-in user against each listing's creator before edits or deletes.",
    kind: "personal",
    category: "Backend",
    stack: ["Node.js", "Express", "MongoDB", "Cloudinary", "Mapbox"],
    links: { github: "https://github.com/shivam-r1/Wanderlust_" },
    image: { src: "/images/projects/wanderlust.svg", alt: "WanderLust listings preview" }, // TODO: add image
    featured: false,
    period: "2024",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    description: "Accessible, responsive interfaces",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "HTML & CSS", icon: "html" },
    ],
  },
  {
    name: "Backend",
    description: "APIs, auth and integrations",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Express", icon: "express" },
      { name: "REST API design", icon: "api" },
      { name: "JWT auth", icon: "jwt" },
      { name: "Python", icon: "python" },
      { name: "LLM integration (Gemini)", icon: "gemini" },
    ],
  },
  {
    name: "Database",
    description: "Modelling, queries and stored procedures",
    skills: [
      { name: "SQL Server", icon: "sqlserver" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Redis", icon: "redis" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    name: "Tools",
    description: "Shipping and quality",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
      { name: "Vercel", icon: "vercel" },
      { name: "Azure DevOps", icon: "azuredevops" },
      { name: "Langfuse", icon: "langfuse" },
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Delhi Technological University",
    institutionUrl: "https://www.dtu.ac.in",
    degree: "B.Tech",
    field: "Computer Science",
    start: "2022",
    end: "2026",
    location: "New Delhi, India",
    highlights: ["JEE Main: 99.02 percentile (AIR 8915)"],
    coursework: [
      "Data Structures",
      "Operating Systems",
      "DBMS",
      "OOP",
      "Computer Networks",
      "Software Engineering",
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "Desh Ke Mentor — Certified Mentor",
    issuer: "Government of Delhi",
    year: "Jan – Apr 2023",
    description: "Guided 4–5 Class 12 students on career and higher-education planning.",
  },
];

export const contact: ContactContent = {
  heading: "Let's build something",
  description:
    "Have a role, a project or just a question? Send a message and I'll get back to you soon.",
  availability: "Open to full-time Full Stack / SDE roles.",
};
