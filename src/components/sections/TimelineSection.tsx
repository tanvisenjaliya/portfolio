"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp, MapPin, Sparkles } from "lucide-react";
import { TIMELINE } from "@/data/site";
import { useSkillFilter } from "../Providers";
import { Reveal } from "../Reveal";

type TimelineEntry = (typeof TIMELINE)[number];

function TimelineCard({
  item,
  index,
}: {
  item: TimelineEntry;
  index: number;
}) {
  const { selectedSkill, selectedUsedIn } = useSkillFilter();
  const prefersReduced = useReducedMotion();

  const hasHighlights = item.highlights.length > 0;
  // Current Cognizant role opens expanded by default; all others collapsed by default
  const [expanded, setExpanded] = useState(item.id === "cognizant");

  const isSkillActive = selectedSkill !== null;
  const matchesSkill = isSkillActive && selectedUsedIn.includes(item.id);
  const isNextGoal = item.id === "next";

  return (
    <motion.div
      id={`timeline-${item.id}`}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.25, delay: prefersReduced ? 0 : index * 0.04 }}
      className="relative pl-8 sm:pl-10"
    >
      {/* Timeline dot */}
      <span
        aria-hidden="true"
        className={`absolute left-[7px] top-6 z-10 h-4 w-4 rounded-full border-2 ${
          isNextGoal
            ? "border-[var(--accent-ink)] bg-[var(--accent)]"
            : matchesSkill
            ? "border-[var(--surface)] bg-[var(--primary)] ring-4 ring-[var(--primary)]/25"
            : "border-[var(--primary)] bg-[var(--surface)]"
        }`}
      />

      <div
        className={`rounded-2xl border bg-[var(--surface)] p-5 sm:p-6 shadow-xs transition-all ${
          matchesSkill
            ? "border-[var(--primary)] ring-2 ring-[var(--primary)]/30"
            : isSkillActive
            ? "border-[var(--border)] opacity-65"
            : isNextGoal
            ? "border-[var(--primary)]/60 bg-[var(--primary-soft)]/35"
            : "border-[var(--border)]"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg bg-[var(--surface-2)] px-3 py-1 font-mono text-[13px] font-semibold text-[var(--primary-ink)]">
            {item.period}
          </span>

          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-muted)]">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            {item.place}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <h3 className="font-heading text-lg font-bold text-[var(--text)] sm:text-xl">
            {item.title}
          </h3>
          {"badge" in item && item.badge && (
            <span
              className="rounded-full px-2.5 py-0.5 text-xs font-bold"
              style={{
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent-ink)",
              }}
            >
              {item.badge}
            </span>
          )}
          {matchesSkill && selectedSkill && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[13px] font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {selectedSkill}
            </span>
          )}
        </div>

        <p className="text-sm font-semibold text-[var(--primary-bright)] sm:text-base">
          {item.org}
        </p>

        <p className="mt-2 max-w-[75ch] text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
          {item.oneLiner}
        </p>

        {hasHighlights && (
          <div className="mt-3.5">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls={`timeline-highlights-${item.id}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
            >
              <span>
                {expanded ? "Hide highlights" : `Highlights (${item.highlights.length})`}
              </span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.ul
                  id={`timeline-highlights-${item.id}`}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3.5 space-y-2 overflow-hidden border-t border-[var(--border)] pt-3.5 text-sm leading-relaxed text-[var(--text-muted)] md:text-base"
                >
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function TimelineSection() {
  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              Career Progression
            </p>
            <h2 id="timeline-heading" className="heading-section font-bold text-[var(--text)]">
              Experience timeline
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              From engineering ensemble models at Wipro and an MBA in Data Science to owning end-to-end automation at Cognizant and building AI products.
            </p>
          </div>

          <div className="relative mt-10 space-y-5">
            {/* Single vertical line on the left */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[14px] w-0.5 bg-[var(--border)]"
            />

            {TIMELINE.map((item, idx) => (
              <TimelineCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
