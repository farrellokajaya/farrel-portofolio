import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { getButtonLinkClassName } from "@/components/ui/link-styles";
import type { Project } from "@/data/projects";

type ProjectCardProps = Readonly<{
  project: Project;
  index: number;
}>;

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="min-w-0 overflow-hidden rounded-panel border border-border bg-surface shadow-soft">
      <div className="flex min-w-0 flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </p>

          <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            {project.status}
          </span>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          {project.category} · {project.year}
        </p>

        <h3 className="mt-3 break-words text-2xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-4 break-words text-sm leading-7 text-muted-foreground [overflow-wrap:anywhere] sm:text-base">
          {project.summary}
        </p>

        <ul
          aria-label={`${project.title} technologies`}
          className="mt-6 flex flex-wrap gap-2"
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs leading-5 text-muted-foreground"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live site (opens in a new tab)`}
              className={getButtonLinkClassName({
                variant: "primary",
                size: "sm",
              })}
            >
              Live site
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
              className={getButtonLinkClassName({
                variant: "secondary",
                size: "sm",
              })}
            >
              GitHub
              <FaGithub aria-hidden="true" className="size-4 shrink-0" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
