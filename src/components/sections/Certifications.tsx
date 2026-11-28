import Image from "next/image";
import { GraduationCap } from "lucide-react";

import { certifications } from "@/config/certifications";
import { education } from "@/config/education";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  return (
    <Section id="certifications" divided>
      <SectionHeading title="Certifications & education." />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {certifications.map((cert) => (
          <article
            key={cert.id}
            className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-border bg-bg-elevated p-1.5">
                <Image
                  src={cert.badge}
                  alt={`${cert.name} official certification badge`}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="min-w-0">
                <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-fg">
                  {cert.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
                  {cert.shortName} · {cert.issuer}
                </p>
                <p className="mt-2 text-[0.8125rem] text-fg-muted">
                  {cert.issueDate}
                </p>
              </div>
            </div>

            <a
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-fit pt-5 text-[13px] font-medium text-accent-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {cert.hrefLabel}
            </a>
          </article>
        ))}
      </div>

      <article
        id="education"
        className="mt-4 flex scroll-mt-24 flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
      >
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-bg-elevated text-accent">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
              Education
            </p>
            <h3 className="mt-1.5 text-[1.0625rem] font-semibold leading-snug text-fg">
              {education.degree} · {education.field}
            </h3>
            <p className="mt-1 text-[0.875rem] text-fg-muted">
              {education.institution}
            </p>
          </div>
        </div>
        <span className="font-mono text-[11.5px] text-fg-subtle sm:shrink-0">
          {education.period}
        </span>
      </article>
    </Section>
  );
}
