import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface ResumeSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function ResumeSection({ title, children, className }: ResumeSectionProps) {
  return (
    <section className={cn("resume-section mt-5", className)}>
      <h2 className="border-b border-neutral-300 pb-1 text-[0.75rem] font-semibold tracking-[0.04em] text-neutral-600 uppercase print:tracking-normal">
        {title}
      </h2>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}
