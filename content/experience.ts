import type { ExperienceEntry } from "@/lib/types";

/**
 * Work history, most recent first.
 *
 * `achievements`, `technologies`, `location` and `description` are optional —
 * delete the key entirely for roles where you have nothing to list and the UI
 * will hide it rather than render an empty block.
 */
export const experience: ExperienceEntry[] = [
  {
    company: "Harita Group",
    role: "Full Stack Developer",
    period: "Jun 2025 — Present",
    location: "Jakarta, Indonesia",
    description:
      "Developing and maintaining internal enterprise applications, ERP systems, shared backend services, and legacy deployment workflows.",
    achievements: [
      "Developed and maintained 3 HMS ERP deployments serving 830+ users across 8 business units, supporting procurement, inventory management, material requests, financial approvals, and ongoing reliability improvements",
      "Implemented HMS enterprise integrations, including external inventory synchronization and approval workflows, while maintaining legacy CodeIgniter codebases and Microsoft SQL Server databases",
      "Designed and built a production Notification Center gateway delivering 140k+ Email and Telegram notifications per month, extended with two-step verified Telegram approvals and callback reconciliation",
      "Architected and built Nexus, a multi-system approval platform and versioned integration protocol with signed employee assertions and encrypted credentials, completed and verified for pilot system onboarding",
      "Defined operator workflows and safety requirements for a production Email Migration tool across MySQL/MariaDB, SQL Server, and PostgreSQL with previews, conflict checks, audit trails, and dry-run recovery",
      "Contributed incident, investigation, governance, inspection, hazard, action management, and insights modules to a team-built production Portal HSE platform",
      "Replaced manual server deployments on legacy systems with Git version control, standardized Docker containers, and automated CI/CD pipelines",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "NestJS",
      "Express",
      "PHP",
      "CodeIgniter",
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "Redis",
      "Docker",
      "CI/CD",
    ],
  },
  {
    company: "PT Hartono Istana Teknologi (Polytron)",
    role: "Full Stack Developer",
    period: "Feb 2025 — May 2025",
    location: "Jakarta, Indonesia",
    description:
      "Developed backend APIs and full-stack web applications using Node.js (Express), Go, CodeIgniter, WordPress, MySQL, and Docker.",
    achievements: [
      "Developed backend APIs and technical documentation for a chatbot integration",
      "Resolved web application security vulnerabilities identified through Burp Suite and OWASP ZAP testing",
      "Designed and executed user acceptance testing and investigated and resolved application defects",
    ],
    technologies: [
      "Node.js",
      "Express",
      "Go",
      "CodeIgniter",
      "WordPress",
      "MySQL",
      "Docker",
    ],
  },
  {
    company: "PT Hartono Istana Teknologi (Polytron)",
    role: "Full Stack Developer Intern",
    period: "Feb 2024 — Jan 2025",
    location: "Jakarta, Indonesia",
    description:
      "Assisted in developing and maintaining web applications using Node.js (Express), Go, CodeIgniter, WordPress, MySQL, and Docker.",
    achievements: [
      "Built and maintained backend APIs and web application modules across Node.js, Go, and CodeIgniter services",
      "Investigated and resolved application defects",
    ],
    technologies: [
      "Node.js",
      "Express",
      "Go",
      "CodeIgniter",
      "WordPress",
      "MySQL",
      "Docker",
    ],
  },
];
