"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Lightbulb,
  Rocket,
  Sparkles,
  Wrench,
} from "lucide-react";
import { MORE_PROJECTS, PROJECTS } from "@/data/site";
import { getValidProjectLinks } from "@/lib/site-utils";
import { useSkillFilter } from "../Providers";
import { Reveal } from "../Reveal";

type Project = (typeof PROJECTS)[number];

const STEP_META = [
  { key: "problem" as const, number: "01", label: "Problem", icon: Compass },
  { key: "insight" as const, number: "02", label: "Insight", icon: Lightbulb },
  { key: "solution" as const, number: "03", label: "Solution", icon: Wrench },
  { key: "impact" as const, number: "04", label: "Impact", icon: Rocket },
];

function CaseStudyCard({ project }: { project: Project }) {
  const { selectedSkill, selectedUsedIn } = useSkillFilter();
  const prefersReduced = useReducedMotion();

  const [expanded, setExpanded] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  const validLinks = getValidProjectLinks(project.links);
  const isSkillActive = selectedSkill !== null;
  const matchesSkill = isSkillActive && selectedUsedIn.includes(project.id);

  return (
    <article
      id={`project-${project.id}`}
      className={`rounded-2xl border bg-[var(--surface)] transition-all shadow-xs ${
        matchesSkill
          ? "border-[var(--primary)] ring-2 ring-[var(--primary)]/30"
          : isSkillActive
          ? "border-[var(--border)] opacity-65"
          : "border-[var(--border)] hover:border-[var(--primary)]/50"
      }`}
    >
      {/* Card Header */}
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[var(--primary-soft)] px-2.5 py-1 text-[13px] font-semibold text-[var(--primary-ink)]">
              {project.context}
            </span>
            <span className="font-mono text-[13px] text-[var(--text-muted)]">
              {project.date}
            </span>
            {matchesSkill && selectedSkill && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[13px] font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Uses {selectedSkill}
              </span>
            )}
          </div>

          <span className="text-[13px] font-medium text-[var(--text-muted)]">
            {project.role}
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl space-y-2">
            <h3 className="heading-card font-bold text-[var(--text)]">
              {project.title}
            </h3>
            <p className="text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              {project.pitch}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={`case-study-body-${project.id}`}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
          >
            <span>{expanded ? "Hide case study" : "Read case study"}</span>
            {expanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Tags & valid links */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[13px] font-medium text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {validLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {validLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-semibold text-[var(--primary-bright)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Expandable 4-Step Animated Stepper */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`case-study-body-${project.id}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface-2)]/50"
          >
            <div className="space-y-6 p-5 sm:p-7">
              {/* Interactive Stepper Tabs */}
              <div>
                <div
                  role="tablist"
                  aria-label={`${project.title} case study steps`}
                  className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
                  {STEP_META.map((step, idx) => {
                    const Icon = step.icon;
                    const isActive = activeStep === idx;
                    return (
                      <button
                        key={step.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveStep(idx)}
                        className={`flex min-h-[44px] shrink-0 items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-sm font-semibold transition-all ${
                          isActive
                            ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary-ink)] shadow-xs"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--primary)]/50 hover:text-[var(--text)]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 whitespace-nowrap">
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{step.label}</span>
                        </span>
                        <span className="font-mono text-xs opacity-75">
                          {step.number}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Full-width Step Content */}
                <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={STEP_META[activeStep].key}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                          Step {STEP_META[activeStep].number} · {STEP_META[activeStep].label}
                        </span>
                        {STEP_META[activeStep].key === "impact" && project.metricsAreTargets && (
                          <span
                            className="rounded-full px-3 py-0.5 text-xs font-bold"
                            style={{
                              backgroundColor: "var(--accent-soft)",
                              color: "var(--accent-ink)",
                            }}
                          >
                            Target
                          </span>
                        )}
                      </div>
                      <p className="w-full text-base leading-relaxed text-[var(--text)] md:text-[17px]">
                        {project[STEP_META[activeStep].key]}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3">
                    <button
                      type="button"
                      disabled={activeStep === 0}
                      onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                      className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)] disabled:opacity-40"
                    >
                      ← Previous step
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((s) => (s + 1) % STEP_META.length)
                      }
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-[var(--primary-bright)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                    >
                      <span>
                        {activeStep < STEP_META.length - 1
                          ? `Next: ${STEP_META[activeStep + 1].label}`
                          : "Restart stepper"}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Key decisions & What I'd do next */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[var(--text)]">
                    Key decisions
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                    {project.decisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[var(--text)]">
                    What I&apos;d do next
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                    {project.next}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export function CaseStudiesSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-2)]/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              0 → 1 AI Products &amp; PRDs
            </p>
            <h2 id="projects-heading" className="heading-section font-bold text-[var(--text)]">
              Product case studies
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              Tap any card to step through the Problem, Insight, Solution and Impact.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {PROJECTS.map((project) => (
              <CaseStudyCard key={project.id} project={project} />
            ))}
          </div>

          {/* Always-visible More projects row */}
          {MORE_PROJECTS.length > 0 && (
            <div className="mt-10 space-y-3">
              <h3 className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                More projects
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MORE_PROJECTS.map((extra) => (
                  <article
                    key={extra.title}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
                  >
                    <div className="space-y-2">
                      <h4 className="font-heading text-base font-bold text-[var(--text)]">
                        {extra.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                        {extra.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {extra.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-[13px] font-medium text-[var(--text-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={extra.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-semibold text-[var(--primary-bright)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
