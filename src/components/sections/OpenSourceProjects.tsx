import { ArrowUpRight } from "lucide-react";

import { projects } from "@/config/projects";
import type { Project } from "@/config/projects";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong sm:p-6">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-text">
        {project.category}
      </span>

      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-fg">
        {project.name}
      </h3>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-fg-muted">
        {project.description}
      </p>

      <ul className="mt-4 space-y-1.5">
        {project.capabilities.map((capability) => (
          <li
            key={capability}
            className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-fg-muted"
          >
            <span
              aria-hidden="true"
              className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent"
            />
            {capability}
          </li>
        ))}
      </ul>

      <p className="mt-4 font-mono text-[11px] leading-relaxed text-fg-subtle">
        {project.stack.join(" · ")}
      </p>

      <a
        href={project.repository.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-sm font-medium text-accent-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        {project.repository.label}
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </article>
  );
}

export function OpenSourceProjects() {
  return (
    <Section id="project" divided>
      <SectionHeading
        title="Built to solve real problems."
        description="Tools I've built to automate operational workflows, simplify troubleshooting, and improve infrastructure reliability."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
