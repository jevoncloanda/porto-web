import type {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  ResumeProjectEntry,
  SkillCategory,
  SpokenLanguageEntry,
} from "@/lib/types";

/**
 * Resume-specific content.
 *
 * The resume page reuses `profile` and `experience` from the shared content
 * modules while keeping CV-specific framing (summary, selective skills,
 * selected projects, education, and spoken languages) in one place.
 */

export const resumeSummary =
  "Full-Stack Software Engineer building and maintaining enterprise applications, ERP systems, and backend services with TypeScript, React, Node.js, and relational databases. Experienced in API integrations, workflow automation, authentication and authorization, offline-first applications, and legacy system modernization with Docker and automated CI/CD.";

/** Selective technical skills prioritized for the CV. */
export const resumeSkills: SkillCategory[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "SQL", "PHP", "Go", "Kotlin"],
  },
  {
    title: "Backend & APIs",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Fastify",
      "REST APIs",
      "System Integrations",
      "Prisma",
      "CodeIgniter",
      "Laravel",
    ],
  },
  {
    title: "Frontend & Mobile",
    items: ["React", "Next.js", "Nuxt.js", "Tailwind CSS", "Jetpack Compose"],
  },
  {
    title: "Databases & Caching",
    items: ["PostgreSQL", "Microsoft SQL Server", "MySQL", "Redis", "Room (SQLite)"],
  },
  {
    title: "Infrastructure & QA",
    items: [
      "Docker",
      "CI/CD",
      "Git",
      "Nginx",
      "GitHub Actions",
      "Burp Suite",
      "OWASP ZAP",
    ],
  },
];

/** Independent projects selected to complement professional experience. */
export const selectedProjects: ResumeProjectEntry[] = [
  {
    name: "Baso Kang Gito",
    context: "Client · Production",
    period: "Oct — Nov 2026",
    summary:
      "Offline-first Android bookkeeping app and multi-device sync backend actively used in daily operations by a family food business.",
    highlights: [
      "Built the offline-first Android app separating sales revenue, delivery settlements, customer credit tabs, and item-level ingredient costs",
      "Deployed the Fastify, Kysely, and PostgreSQL sync backend on a self-hosted VPS with an automated GitHub Actions APK release pipeline",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "TypeScript",
      "Fastify",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
    ],
    caseStudyUrl: "https://jevoncl.com/projects/baso-kang-gito",
  },
  {
    name: "Poros",
    context: "Personal · Offline-First Application",
    period: "Oct — Dec 2026",
    summary:
      "Offline-first personal finance, budget, subscription, schedule, and media management system across Android, self-hosted sync, and web.",
    highlights: [
      "Built the native Android app with exact minor-unit multi-currency accounting, subscription forecasting, home-screen widgets, and local reminders",
      "Extended with an optional Fastify, Drizzle ORM, and PostgreSQL sync server, private calendar feeds, and a React web companion",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "Fastify",
      "PostgreSQL",
      "Drizzle ORM",
      "React",
      "Tailwind CSS",
    ],
    caseStudyUrl: "https://jevoncl.com/projects/poros",
  },
];

export const education: EducationEntry[] = [
  {
    institution: "BINUS University",
    qualification: "Bachelor's degree in Computer Science (S.Kom.)",
    period: "Sep 2021 — May 2025",
    location: "Jakarta, Indonesia",
    description: "GPA 3.89 / 4.00",
  },
];

export const spokenLanguages: SpokenLanguageEntry[] = [
  { language: "Indonesian", proficiency: "Native" },
  { language: "English", proficiency: "Professional Working" },
];

/** Omitted from the CV to keep focus on software engineering experience. */
export const organizations: ExperienceEntry[] = [];

// Add entries when you have them, or leave empty and the section stays hidden.
export const certifications: CertificationEntry[] = [];
