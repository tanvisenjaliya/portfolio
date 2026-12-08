"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SKILLS, TIMELINE } from "@/data/site";
import { useSkillFilter } from "../Providers";
import { Reveal } from "../Reveal";

function resolveReference(id: string): { label: string; href: string } | null {
  const project = PROJECTS.find((p) => p.slug === id);
  if (project) {
    return { label: project.shortTitle, href: `/projects/${project.slug}` };
  }
  const role = TIMELINE.find((t) => t.id === id);
  if (role) {
    return { label: `${role.org} (${role.title})`, href: `#timeline-${role.id}` };
  }
  return null;
}

export function SkillsSection() {
  const { selectedSkill, selectedUsedIn, selectSkill } = useSkillFilter();

  const resolvedTargets = selectedUsedIn
    .map(resolveReference)
    .filter((item): item is { label: string; href: string } => item !== null);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-2)]/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                Capabilities
              </p>
              <h2 id="skills-heading" className="heading-section font-bold text-[var(--text)]">
                Skills and toolkit
              </h2>
              <p className="text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
                Tap any interactive skill to highlight the case studies and experience roles where I applied it.
              </p>
            </div>

            {selectedSkill && (
              <button
                type="button"
                onClick={() => selectSkill(null)}
                className="inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Clear filter ({selectedSkill})</span>
              </button>
            )}
          </div>

          {/* Interactive Filter Callout */}
          {selectedSkill && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex flex-col gap-3 rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--primary-ink)]">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{selectedSkill} is highlighted in:</span>
              </div>

              {resolvedTargets.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {resolvedTargets.map((target) => (
                    <Link
                      key={target.href}
                      href={target.href}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
                    >
                      <span>{target.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {Object.entries(SKILLS).map(([groupName, skills]) => (
              <div
                key={groupName}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 shadow-xs"
              >
                <h3 className="font-heading text-base font-bold text-[var(--text)] sm:text-lg">
                  {groupName}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => {
                    const isInteractive = skill.usedIn.length > 0;
                    if (!isInteractive) {
                      return (
                        <span
                          key={skill.name}
                          className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--text-muted)]"
                        >
                          {skill.name}
                        </span>
                      );
                    }

                    const active = selectedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => selectSkill(skill.name, skill.usedIn)}
                        aria-pressed={active}
                        className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-sm font-medium transition-all ${
                          active
                            ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-xs"
                            : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                        }`}
                      >
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
