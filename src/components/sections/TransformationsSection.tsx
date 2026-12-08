"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, GripVertical, Sparkles } from "lucide-react";
import { COGNIZANT_SUMMARY, TRANSFORMATIONS } from "@/data/site";
import { Reveal } from "../Reveal";

export function TransformationsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const item = TRANSFORMATIONS[selectedIdx] ?? TRANSFORMATIONS[0];

  const updateFromClientX = (clientX: number, el: HTMLDivElement | null) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(15, Math.min(85, Math.round(pct))));
  };

  return (
    <section
      id="transformations"
      aria-labelledby="transformations-heading"
      className="border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              Cognizant Impact
            </p>
            <h2 id="transformations-heading" className="heading-section font-bold text-[var(--text)]">
              Before → After
            </h2>
            <p className="max-w-[68ch] text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              {COGNIZANT_SUMMARY}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 shadow-xs">
            {/* Section label: "Tap a workflow" on mobile, "Drag to compare" on desktop */}
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              <span className="md:hidden">Tap a workflow</span>
              <span className="hidden md:inline">Drag to compare</span>
            </p>

            {/* Workflow selector chips: single horizontally scrollable row on mobile with right fade, wrapped on desktop */}
            <div className="relative mt-3">
              <div
                role="tablist"
                aria-label="Workflow transformations"
                className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto snap-x snap-mandatory pr-10 md:flex-wrap md:overflow-visible md:pr-0"
              >
                {TRANSFORMATIONS.map((t, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={t.short}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedIdx(idx)}
                      className={`min-h-[44px] shrink-0 snap-start whitespace-nowrap rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition-colors sm:text-sm ${
                        active
                          ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary-ink)]"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:border-[var(--primary)] hover:text-[var(--text)]"
                      }`}
                    >
                      {t.short}
                    </button>
                  );
                })}
              </div>
              {/* Soft right-edge fade on mobile to hint horizontal scroll */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-[var(--surface)] to-transparent md:hidden"
              />
            </div>

            {/* Hero Metric & Workflow Title */}
            <div className="mt-6 space-y-1.5 border-t border-[var(--border)] pt-5">
              <p className="text-sm font-semibold text-[var(--text-muted)] sm:text-base">
                {item.area}
              </p>
              <p className="font-heading text-[28px] leading-tight font-bold tracking-tight text-[var(--primary-bright)] sm:text-[34px]">
                {item.metric}
              </p>
            </div>

            {/* Desktop / Tablet Side-by-Side Resizable Split (>= 768px) */}
            <div
              ref={desktopTrackRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX, desktopTrackRef.current);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateFromClientX(e.clientX, desktopTrackRef.current);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              className="relative mt-5 hidden min-h-[220px] select-none items-stretch overflow-hidden rounded-xl border border-[var(--border)] touch-none md:flex"
            >
              {/* Left Panel: Before */}
              <div
                style={{ width: `${sliderPos}%` }}
                className="flex shrink-0 flex-col justify-between bg-[var(--surface-2)] p-6 pr-12"
              >
                <span className="inline-flex w-fit items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[13px] font-bold text-[var(--text-muted)]">
                  Before
                </span>
                <p className="mt-4 font-heading text-base font-semibold leading-snug text-[var(--text)] lg:text-lg [overflow-wrap:anywhere]">
                  {item.before}
                </p>
              </div>

              {/* Right Panel: After (with tool tags at bottom) */}
              <div className="flex min-w-0 flex-1 flex-col justify-between bg-[var(--primary-soft)] p-6 pl-12">
                <div className="flex justify-end">
                  <span
                    className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-bold"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    After
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-right">
                  <p className="font-heading text-base font-bold leading-snug text-[var(--primary-ink)] lg:text-lg [overflow-wrap:anywhere]">
                    {item.after}
                  </p>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-muted)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Draggable Center Handle */}
              <div
                role="slider"
                tabIndex={0}
                aria-label={`Before and after comparison for ${item.area}`}
                aria-valuemin={15}
                aria-valuemax={85}
                aria-valuenow={sliderPos}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    setSliderPos((p) => Math.max(15, p - 5));
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    setSliderPos((p) => Math.min(85, p + 5));
                  }
                }}
                style={{ left: `${sliderPos}%` }}
                className="absolute inset-y-0 z-10 -translate-x-1/2 flex cursor-ew-resize items-center"
              >
                <div className="h-full w-0.5 bg-[var(--primary)]" />
                <span className="absolute left-1/2 -translate-x-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--primary)] bg-[var(--surface)] text-[var(--primary)] shadow-md">
                  <GripVertical className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Mobile (< 768px): Before card -> down arrow -> After card (with tool tags at bottom) */}
            <div className="mt-5 md:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.short}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-2.5"
                >
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                    <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-bold text-[var(--text-muted)]">
                      Before
                    </span>
                    <p className="mt-2.5 font-heading text-base font-semibold leading-snug text-[var(--text)]">
                      {item.before}
                    </p>
                  </div>

                  <div className="flex justify-center text-[var(--primary-bright)]" aria-hidden="true">
                    <ArrowDown className="h-5 w-5" />
                  </div>

                  <div className="rounded-xl border border-[var(--primary)]/40 bg-[var(--primary-soft)] p-4">
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent-ink)",
                      }}
                    >
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      After
                    </span>
                    <p className="mt-2.5 font-heading text-base font-bold leading-snug text-[var(--primary-ink)]">
                      {item.after}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-muted)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
