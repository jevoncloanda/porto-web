import type { SkillCategory } from "@/lib/types";

/**
 * Portfolio skill catalog. Delete any category you do not need; the section
 * renders whatever is in this array, and an empty array hides it entirely.
 *
 * The resume uses its own selective subset (`resumeSkills` in `content/resume.ts`)
 * so the CV stays focused while the portfolio shows the broader verified stack.
 */
export const skills: SkillCategory[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "SQL", "Go", "PHP", "Kotlin"],
  },
  {
    title: "Backend & APIs",
    description: "Enterprise services, integrations, and queues",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Fastify",
      "REST APIs",
      "Prisma",
      "Drizzle ORM",
      "Kysely",
      "Bull / BullMQ",
      "CodeIgniter",
      "Laravel",
    ],
  },
  {
    title: "Frontend & Mobile",
    description: "Web interfaces and offline-first Android apps",
    items: [
      "React",
      "Next.js",
      "Nuxt.js",
      "Vite",
      "Tailwind CSS",
      "Jetpack Compose",
    ],
  },
  {
    title: "Databases & Caching",
    items: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Room (SQLite)"],
  },
  {
    title: "Infrastructure & DevOps",
    description: "Containers, pipelines, and version control",
    items: ["Docker", "Docker Compose", "CI/CD", "GitHub Actions", "Nginx", "Git"],
  },
  {
    title: "Security & Testing",
    items: ["Burp Suite", "OWASP ZAP", "UAT"],
  },
];
