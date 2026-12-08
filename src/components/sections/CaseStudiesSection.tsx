"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { hasRealText } from "@/lib/site-utils";
import { useSkillFilter } from "../Providers";
import { Reveal } from "../Reveal";

function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const { selectedSkill, selectedUsedIn } = useSkillFilter();
  const isLive = hasRealText(project.liveUrl);

  const isSkillActive = selectedSkill !== null;
  const matchesSkill = isSkillActive && selectedUsedIn.includes(project.slug);

  return (
    <Link
      href={`/projects/${project.slug}`}
      id={`project-${project.slug}`}
      className={`group block overflow-hidden rounded-2xl border bg-[var(--surface)] shadow-xs transition-all duration-200 md:hover:-translate-y-1 md:hover:border-[var(--primary)] md:hover:shadow-md ${
        matchesSkill
          ? "border-[var(--primary)] ring-2 ring-[var(--primary)]/30"
          : isSkillActive
          ? "border-[var(--border)] opacity-65"
          : "border-[var(--border)]"
      } ${featured ? "md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch" : "flex flex-col"}`}
    >
      {/* Cover Image (16:9) */}
      <div
        className={`relative aspect-video w-full overflow-hidden bg-[var(--surface-2)] ${
          featured ? "lg:col-span-6 lg:aspect-auto lg:min-h-[300px]" : ""
        }`}
      >
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          priority={featured}
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 560px"
              : "(max-width: 768px) 100vw, 560px"
          }
          className="object-cover transition-transform duration-300 md:group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6 ${
          featured ? "lg:col-span-6 lg:p-8" : ""
        }`}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[13px] font-medium text-[var(--text-muted)]">
              {project.category} · {project.date}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {isLive && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent-ink)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: "var(--accent-ink)" }}
                  />
                  Live
                </span>
              )}

              {matchesSkill && selectedSkill && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-xs font-semibold text-white">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {selectedSkill}
                </span>
              )}
            </div>
          </div>

          <h3 className="heading-card font-bold text-[var(--text)] transition-colors group-hover:text-[var(--primary-bright)]">
            {project.shortTitle}
          </h3>

          <p
            className={`text-sm leading-relaxed text-[var(--text-muted)] sm:text-base ${
              featured ? "line-clamp-2 lg:line-clamp-3" : "line-clamp-2"
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div className="space-y-4 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[13px] font-medium text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary-bright)]">
            <span>Read case study</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 md:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

export function CaseStudiesSection() {
  const [featuredProject, ...otherProjects] = PROJECTS;

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-2)]/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              0 → 1 AI Products &amp; PRDs
            </p>
            <h2 id="case-studies-heading" className="heading-section font-bold text-[var(--text)]">
              Product case studies
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              Click any project to read the full case study.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {featuredProject && (
              <ProjectCard project={featuredProject} featured />
            )}
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
