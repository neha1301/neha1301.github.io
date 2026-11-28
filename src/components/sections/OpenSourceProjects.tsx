import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/config/projects";
import type { Project } from "@/config/projects";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/ui/SocialIcons";

function ProjectPreview({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Reveal delay={0.05 * index} className="h-full">
      <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong sm:p-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-text">
          {project.category}
        </span>

        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-fg">
          {project.name}
        </h3>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-fg-muted">
          {project.summary}
        </p>

        <div className="mt-5">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
            Key capabilities
          </h4>
          <ul className="mt-2.5 space-y-1.5">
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
        </div>

        <p className="mt-5 font-mono text-[11px] leading-relaxed text-fg-subtle">
          <span className="text-fg-muted">Stack:</span>{" "}
          {project.stack.join(" · ")}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4">
          <Link
            href={`/projects/${project.id}/`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            View Project Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href={project.repository.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-fg-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <GithubIcon className="h-3.5 w-3.5 fill-current" />
            GitHub repository
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function OpenSourceProjects() {
  return (
    <Section id="project" divided>
      <SectionHeading
        title="Open-source engineering."
        description="Practical engineering tools built to simplify infrastructure operations, incident response, and Kubernetes troubleshooting."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectPreview key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
