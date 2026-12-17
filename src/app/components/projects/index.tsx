"use client";

import SectionTitle from "../section-title";
import { GitHubIcon } from "../icons/github-icon";
import { useLanguage } from "../../i18n/language-provider";

export default function Projects() {
  const { t } = useLanguage();
  const { labels } = t.projects;

  return (
    <section id="projects" className="section-container py-14 sm:py-16">
      <SectionTitle text={t.projects.title} />

      <p className="mb-8 max-w-2xl text-text-muted">{t.projects.note}</p>

      {/*
        One card per row. Each project now carries a problem, a list of decisions
        and an outcome, which is too much text for a two-column grid to keep
        readable. Order is the argument: the two projects anyone can run come
        first, then the two that only exist as a description.
      */}
      <div className="flex flex-col gap-5 sm:gap-6">
        {t.projects.items.map((project, i) => (
          <article
            key={i}
            className="rounded-xl border border-border bg-surface p-6 transition-shadow hover:shadow-md sm:p-8"
          >
            <header className="mb-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-text sm:text-xl">
                  {project.title}
                </h3>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} — GitHub`}
                    className="shrink-0 text-text-muted hover:text-accent"
                  >
                    <GitHubIcon />
                  </a>
                )}
              </div>
              <p className="mt-1 font-mono text-xs text-accent">
                {project.kind} · {project.role}
              </p>
            </header>

            <div className="space-y-5 text-sm sm:text-base">
              <div>
                <h4 className="mb-1 font-mono text-xs uppercase tracking-wide text-text-muted">
                  {labels.problem}
                </h4>
                <p className="text-text-muted">{project.problem}</p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wide text-text-muted">
                  {labels.built}
                </h4>
                <ul className="list-disc space-y-2 pl-5 text-text-muted marker:text-accent">
                  {project.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-1 font-mono text-xs uppercase tracking-wide text-text-muted">
                  {labels.outcome}
                </h4>
                <p className="text-text">{project.outcome}</p>
              </div>
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
              {project.stack.map((tech) => (
                <li key={tech} className="font-mono text-xs text-text-muted">
                  {tech}
                </li>
              ))}
            </ul>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm font-medium text-accent hover:text-accent-hover"
              >
                {t.projects.viewLive}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
