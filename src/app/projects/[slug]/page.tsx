import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/config/projects";
import type { Project } from "@/config/projects";
import { Section } from "@/components/ui/Section";
import { GithubIcon } from "@/components/ui/SocialIcons";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}/` },
  };
}

const backLinkClass =
  "inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

function DetailSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-9" aria-labelledby={id}>
      <h2
        id={id}
        className="text-xl font-semibold leading-snug tracking-tight text-fg sm:text-2xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 text-[0.9375rem] leading-[1.8] text-fg-muted sm:text-base">
      {children}
    </p>
  );
}

function ProjectPage({ project }: { project: Project }) {
  return (
    <Section id="project-detail" divided className="py-10! md:py-12! lg:py-16!">
      <article className="mx-auto max-w-3xl">
        <Link href="/#project" className={backLinkClass}>
          <span aria-hidden="true">←</span>
          Open-source engineering
        </Link>

        <header className="mt-8 border-b border-border pb-7">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-text">
            {project.category}
          </span>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl">
            {project.name}
          </h1>
          <BodyText>{project.summary}</BodyText>
          <p className="mt-5 font-mono text-[11px] leading-relaxed text-fg-subtle">
            Stack: {project.stack.join(" · ")}
          </p>
        </header>

        <DetailSection id="problem" title="Problem">
          <BodyText>{project.problem}</BodyText>
        </DetailSection>

        <DetailSection id="solution" title="Solution">
          <BodyText>{project.solution}</BodyText>
        </DetailSection>

        <DetailSection id="implementation" title="Implementation">
          <ul className="mt-4 space-y-2 border-l border-border pl-4">
            {project.implementation.map((item) => (
              <li
                key={item}
                className="text-[0.9375rem] leading-[1.75] text-fg-muted sm:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </DetailSection>

        <DetailSection id="architecture" title="Architecture">
          <ul className="mt-4 border-t border-border">
            {project.architecture.map((node, index) => (
              <li
                key={node.id}
                className="grid gap-1 border-b border-border py-3 sm:grid-cols-[180px_1fr] sm:gap-x-6"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[10px] text-accent-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-sm font-medium text-fg">{node.label}</h3>
                </div>
                <p className="text-[0.875rem] leading-relaxed text-fg-muted">
                  {node.detail}
                </p>
              </li>
            ))}
          </ul>
        </DetailSection>

        <DetailSection id="capabilities" title="Key capabilities">
          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {project.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-fg-muted sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                />
                {capability}
              </li>
            ))}
          </ul>
        </DetailSection>

        <DetailSection id="tradeoffs" title="Engineering trade-offs">
          <ul className="mt-4 space-y-2 border-l border-border pl-4">
            {project.tradeoffs.map((tradeoff) => (
              <li
                key={tradeoff}
                className="text-[0.9375rem] leading-[1.75] text-fg-muted sm:text-base"
              >
                {tradeoff}
              </li>
            ))}
          </ul>
        </DetailSection>

        <DetailSection id="impact" title="Impact">
          <BodyText>
            <span className="font-medium text-fg">{project.impact.headline}</span>{" "}
            {project.impact.description}
          </BodyText>
          {project.impact.detail ? (
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-fg-subtle">
              {project.impact.detail}
            </p>
          ) : null}
        </DetailSection>

        <footer className="mt-10 border-t border-border pt-6">
          <a
            href={project.repository.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <GithubIcon className="h-4 w-4 fill-current" />
            {project.repository.label}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <div className="mt-5">
            <Link href="/#project" className={backLinkClass}>
              <span aria-hidden="true">←</span>
              Back to Open-source engineering
            </Link>
          </div>
        </footer>
      </article>
    </Section>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);

  if (!project) notFound();

  return <ProjectPage project={project} />;
}
