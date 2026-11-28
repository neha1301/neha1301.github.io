import { ArrowUp, Mail } from "lucide-react";

import { site } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const iconLink =
  "inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-elevated">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-xs text-fg-subtle">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconLink}
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconLink}
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={site.links.email}
            aria-label="Email"
            className={iconLink}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <span
            aria-hidden="true"
            className="mx-1 hidden h-4 w-px bg-border sm:block"
          />

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs text-fg-subtle transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Back to top
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
