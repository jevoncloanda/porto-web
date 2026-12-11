import type { Profile } from "@/lib/types";

/**
 * Single source of truth for personal information. Changing a value here
 * updates the whole site (navigation, hero, contact, footer, resume, SEO).
 * Never duplicate these values in components.
 *
 * Any value left in `[BRACKETS]` is detected as a placeholder by
 * `isPlaceholder()` and rendered as inert, clearly-marked content instead of
 * a broken link.
 */
export const profile: Profile = {
  name: "Jevon Christopher Loanda",
  title: "Full-Stack Software Engineer",
  location: "Greater Jakarta, Indonesia",
  email: "jevon.loanda@gmail.com",

  shortBio:
    "Full-Stack Software Engineer building enterprise web applications, backend services, API integrations, and offline-first systems with TypeScript, React, Node.js, NestJS, and PostgreSQL.",

  bio: [
    "I'm a Full-Stack Software Engineer currently working as a Full Stack Developer at Harita Group, where I develop and maintain enterprise web applications, ERP-style workflows, backend services, and system integrations across TypeScript, React, Node.js, NestJS, Express, PHP/CodeIgniter, PostgreSQL, SQL Server, and MySQL. Previously at Polytron — first as an intern and then full-time — I worked across Node.js, Go, CodeIgniter, and WordPress, building chatbot APIs, resolving defects, and closing security findings.",
    "I focus on translating business requirements into dependable software and strengthening the engineering practices behind it: workflow automation, authentication and authorization, relational database design, offline-first architecture, and legacy system modernization with Git, Docker, and automated CI/CD pipelines. I graduated with a Bachelor's degree in Computer Science from BINUS University in 2025.",
  ],

  // Replace the file at public/profile/portrait.png with your own photo and
  // update the dimensions below to match it.
  photo: {
    src: "/profile/portrait.png",
    alt: "Portrait of Jevon Christopher Loanda",
    width: 720,
    height: 900,
  },

  // Delete this line if you would rather not show a status.
  availability: "Currently at Harita Group",

  links: {
    website: "https://jevoncl.com",
    github: "https://github.com/jevoncloanda",
    linkedin: "https://www.linkedin.com/in/jevoncl",
  },
};

/**
 * Public origin of the deployed site, used for canonical URLs and Open Graph.
 * Set NEXT_PUBLIC_SITE_URL in your hosting provider (see .env.example).
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
