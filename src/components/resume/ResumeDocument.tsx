import { ResumeSection } from "@/components/resume/ResumeSection";
import { getSocialEntries } from "@/lib/social";
import { experience } from "@content/experience";
import { profile } from "@content/profile";
import {
  certifications,
  education,
  organizations,
  resumeSkills,
  resumeSummary,
  selectedProjects,
  spokenLanguages,
} from "@content/resume";
import { skills } from "@content/skills";

interface ContactItem {
  key: string;
  label: string;
  href?: string;
}

/** Strips the scheme so links read cleanly in print and PDF output. */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** Contact details: location gets its own line; links share a second line. */
function ContactLine() {
  const entries = getSocialEntries();
  const items: ContactItem[] = entries.map((entry) => ({
    key: entry.kind,
    label: entry.value,
    href: entry.href,
  }));

  return (
    <div className="resume-contact mt-3 text-[0.8125rem] text-neutral-600">
      {profile.location ? <p>{profile.location}</p> : null}
      <ul className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
        {items.map((item, index) => (
          <li key={item.key} className="flex items-center gap-3">
            {index > 0 ? <span aria-hidden className="text-neutral-400">|</span> : null}
            {item.href ? (
              <a href={item.href} className="underline-offset-2 hover:underline">
                {item.label}
              </a>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResumeDocument() {
  const summary = resumeSummary || profile.bio[0] || profile.shortBio;
  const skillCategories = resumeSkills.length > 0 ? resumeSkills : skills;

  return (
    <article className="resume-sheet rounded-card border border-neutral-200 shadow-card">
      <header className="resume-block">
        <h1 className="text-[1.55rem] leading-tight font-semibold tracking-tight text-neutral-900">
          {profile.name}
        </h1>
        <p className="mt-0.5 text-[0.9rem] font-medium text-neutral-700">{profile.title}</p>
        <ContactLine />
      </header>

      {summary ? (
        <ResumeSection title="Summary">
          <p className="text-[0.8125rem] leading-[1.5] text-neutral-700">{summary}</p>
        </ResumeSection>
      ) : null}

      {experience.length > 0 ? (
        <ResumeSection title="Professional Experience">
          <ol className="resume-experience-list space-y-3.5">
            {experience.map((entry, index) => (
              <li key={`${entry.company}-${index}`} className="resume-block">
                <div className="resume-entry-heading">
                  <h3 className="text-[0.9rem] font-semibold text-neutral-900">
                    {entry.company}
                    {entry.location ? (
                      <span className="font-normal text-neutral-500">
                        {` · ${entry.location}`}
                      </span>
                    ) : null}
                  </h3>
                  <p className="resume-entry-date text-[0.75rem] text-neutral-500">
                    {entry.period}
                  </p>
                </div>

                <p className="mt-0.5 text-[0.8125rem] font-medium italic text-neutral-700">
                  {entry.role}
                </p>

                {entry.description ? (
                  <p className="mt-1 text-[0.8125rem] leading-[1.45] text-neutral-700">
                    {entry.description}
                  </p>
                ) : null}

                {entry.achievements && entry.achievements.length > 0 ? (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[0.8125rem] leading-[1.45] text-neutral-700 marker:text-neutral-400">
                    {entry.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex}>{achievement}</li>
                    ))}
                  </ul>
                ) : null}

                {entry.technologies && entry.technologies.length > 0 ? (
                  <p className="mt-1 text-[0.71875rem] text-neutral-500">
                    {entry.technologies.join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </ResumeSection>
      ) : null}

      {skillCategories.length > 0 ? (
        <ResumeSection title="Technical Skills">
          <dl className="space-y-1">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="resume-block resume-skill-row flex flex-col gap-0.5 sm:flex-row sm:gap-4"
              >
                <dt className="text-[0.8125rem] font-medium text-neutral-900 sm:w-36 sm:shrink-0">
                  {category.title}
                </dt>
                <dd className="text-[0.8125rem] leading-[1.45] text-neutral-700">
                  {category.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </ResumeSection>
      ) : null}

      {selectedProjects.length > 0 ? (
        <ResumeSection title="Selected Projects">
          <ol className="resume-project-list space-y-3.5">
            {selectedProjects.map((project) => (
              <li key={project.name} className="resume-block">
                <div className="resume-entry-heading">
                  <h3 className="text-[0.9rem] font-semibold text-neutral-900">
                    {project.name}
                    {project.context ? (
                      <span className="font-normal text-neutral-500">
                        {` · ${project.context}`}
                      </span>
                    ) : null}
                  </h3>
                  <p className="resume-entry-date text-[0.75rem] text-neutral-500">
                    {project.period}
                  </p>
                </div>

                <p className="mt-0.5 text-[0.8125rem] leading-[1.45] text-neutral-700">
                  {project.summary}
                </p>

                {project.highlights.length > 0 ? (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[0.8125rem] leading-[1.45] text-neutral-700 marker:text-neutral-400">
                    {project.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[0.71875rem] text-neutral-600">
                  <a
                    href={project.caseStudyUrl}
                    className="font-medium text-neutral-800 underline underline-offset-2"
                  >
                    Case study: {displayUrl(project.caseStudyUrl)}
                  </a>
                  {project.repoUrl ? (
                    <>
                      <span aria-hidden className="text-neutral-400">|</span>
                      <a
                        href={project.repoUrl}
                        className="font-medium text-neutral-800 underline underline-offset-2"
                      >
                        GitHub: {displayUrl(project.repoUrl)}
                      </a>
                    </>
                  ) : null}
                </div>

                {project.technologies.length > 0 ? (
                  <p className="mt-0.5 text-[0.71875rem] text-neutral-500">
                    {project.technologies.join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </ResumeSection>
      ) : null}

      {education.length > 0 ? (
        <ResumeSection title="Education">
          <ol className="space-y-2.5">
            {education.map((entry, index) => (
              <li key={`${entry.institution}-${index}`} className="resume-block">
                <div className="resume-entry-heading">
                  <h3 className="text-[0.9rem] font-semibold text-neutral-900">
                    {entry.institution}
                    {entry.location ? (
                      <span className="font-normal text-neutral-500">
                        {` · ${entry.location}`}
                      </span>
                    ) : null}
                  </h3>
                  <p className="resume-entry-date text-[0.75rem] text-neutral-500">
                    {entry.period}
                  </p>
                </div>
                <p className="mt-0.5 text-[0.8125rem] font-medium italic text-neutral-700">
                  {entry.qualification}
                  {entry.description ? `, ${entry.description}` : ""}
                </p>
              </li>
            ))}
          </ol>
        </ResumeSection>
      ) : null}

      {spokenLanguages.length > 0 ? (
        <ResumeSection title="Spoken Languages">
          <p className="resume-block text-[0.8125rem] text-neutral-700">
            {spokenLanguages
              .map((entry) => `${entry.language} (${entry.proficiency})`)
              .join(" · ")}
          </p>
        </ResumeSection>
      ) : null}

      {organizations.length > 0 ? (
        <ResumeSection title="Organizational Experience">
          <ol className="space-y-4">
            {organizations.map((entry, index) => (
              <li key={`${entry.company}-${index}`} className="resume-block">
                <div className="resume-entry-heading">
                  <h3 className="text-[0.9375rem] font-semibold text-neutral-900">
                    {entry.company}
                    {entry.location ? (
                      <span className="font-normal text-neutral-500">
                        {` · ${entry.location}`}
                      </span>
                    ) : null}
                  </h3>
                  <p className="resume-entry-date text-[0.75rem] text-neutral-500">
                    {entry.period}
                  </p>
                </div>

                <p className="mt-0.5 text-[0.84375rem] font-medium italic text-neutral-700">
                  {entry.role}
                </p>

                {entry.description ? (
                  <p className="mt-1.5 text-[0.84375rem] leading-[1.5] text-neutral-700">
                    {entry.description}
                  </p>
                ) : null}

                {entry.achievements && entry.achievements.length > 0 ? (
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[0.84375rem] leading-[1.5] text-neutral-700 marker:text-neutral-400">
                    {entry.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex}>{achievement}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </ResumeSection>
      ) : null}

      {certifications.length > 0 ? (
        <ResumeSection title="Certifications">
          <ul className="space-y-1.5">
            {certifications.map((certification, index) => (
              <li
                key={`${certification.name}-${index}`}
                className="resume-block text-[0.84375rem] text-neutral-700"
              >
                <span className="font-medium text-neutral-900">{certification.name}</span>
                {certification.issuer ? ` · ${certification.issuer}` : ""}
                {certification.year ? ` (${certification.year})` : ""}
              </li>
            ))}
          </ul>
        </ResumeSection>
      ) : null}
    </article>
  );
}
