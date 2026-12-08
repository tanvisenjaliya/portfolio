import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  GitCommitHorizontal,
  Layers,
  Map,
  Target,
  Users,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  NAME,
  PRD_VIEW,
  ROLE_LABEL,
} from "@/data/site";
import { cleanRoadmapItems } from "@/lib/site-utils";
import { PrdToc } from "@/components/PrdToc";
import { PRD_TOC_ITEMS } from "@/lib/prd-toc";
import { ResumeButton } from "@/components/ResumeButton";

export const metadata: Metadata = {
  title: `${NAME} · Read me as a PRD`,
  description: `${NAME} (${ROLE_LABEL}) resume structured as a Product Requirements Document.`,
  alternates: {
    canonical: "/prd",
  },
};

export default function PrdPage() {
  const roadmapItems = cleanRoadmapItems(PRD_VIEW.roadmap);

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        {/* Back link */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <ResumeButton variant="nav">Download PDF resume</ResumeButton>
        </div>

        {/* Spec Document Header */}
        <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-xs font-bold text-[var(--primary-ink)]">
              {PRD_VIEW.version}
            </span>

            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent-ink)",
              }}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent-ink)" }}
              />
              {PRD_VIEW.status}
            </span>

            <span className="font-mono text-xs text-[var(--text-muted)]">
              Updated {PRD_VIEW.lastUpdated}
            </span>
          </div>

          <h1 className="heading-hero mt-4 font-bold text-[var(--text)]">
            PRD: {NAME}
          </h1>
          <p className="mt-2 font-heading text-base font-medium text-[var(--primary-bright)] sm:text-lg">
            {ROLE_LABEL} · Product Requirements Document
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-5 text-sm sm:grid-cols-4">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Owner
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">{NAME}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Release
              </dt>
              <dd className="mt-1 font-mono font-semibold text-[var(--text)]">
                {PRD_VIEW.version}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Status
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">{PRD_VIEW.status}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Contact
              </dt>
              <dd className="mt-1 [overflow-wrap:anywhere]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-[var(--primary-bright)] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </header>

        {/* Main Spec Body + TOC */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 xl:col-span-3">
            <PrdToc items={PRD_TOC_ITEMS} />
          </div>

          <div className="space-y-6 lg:col-span-8 xl:col-span-9">
            {/* 01 Product overview */}
            <section
              id="overview"
              aria-labelledby="prd-overview-heading"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                01 · Product overview
              </p>
              <h2
                id="prd-overview-heading"
                className="heading-card mt-1.5 font-bold text-[var(--text)]"
              >
                Summary
              </h2>
              <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
                {PRD_VIEW.overview}
              </p>
            </section>

            {/* 02 Problem it solves */}
            <section
              id="problem"
              aria-labelledby="prd-problem-heading"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                02 · Problem it solves
              </p>
              <h2
                id="prd-problem-heading"
                className="heading-card mt-1.5 font-bold text-[var(--text)]"
              >
                Why teams hire for this profile
              </h2>
              <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
                {PRD_VIEW.problem}
              </p>
            </section>

            {/* 03 Target users */}
            <section
              id="users"
              aria-labelledby="prd-users-heading"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>03 · Target users</span>
              </div>
              <h2
                id="prd-users-heading"
                className="heading-card mt-1.5 font-bold text-[var(--text)]"
              >
                Who gets the most value
              </h2>
              <ul className="mt-4 space-y-2.5">
                {PRD_VIEW.targetUsers.map((user) => (
                  <li
                    key={user}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-3.5 text-base text-[var(--text)]"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--primary-bright)]"
                      aria-hidden="true"
                    />
                    <span>{user}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 04 Core features */}
            <section
              id="features"
              aria-labelledby="prd-features-heading"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>04 · Core features</span>
              </div>
              <h2
                id="prd-features-heading"
                className="heading-card mt-1.5 font-bold text-[var(--text)]"
              >
                Product capabilities
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {PRD_VIEW.coreFeatures.map((feature) => (
                  <div
                    key={feature.name}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
                  >
                    <h3 className="font-heading text-base font-bold text-[var(--text)]">
                      {feature.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {feature.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 05 Success metrics */}
            <section
              id="metrics"
              aria-labelledby="prd-metrics-heading"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                <Target className="h-4 w-4" aria-hidden="true" />
                <span>05 · Success metrics</span>
              </div>
              <h2
                id="prd-metrics-heading"
                className="heading-card mt-1.5 font-bold text-[var(--text)]"
              >
                Measured outcomes
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {PRD_VIEW.successMetrics.map((metric) => (
                  <li
                    key={metric}
                    className="rounded-xl border border-[var(--border)] bg-[var(--primary-soft)]/50 p-4 text-sm font-medium text-[var(--text)]"
                  >
                    {metric}
                  </li>
                ))}
              </ul>
            </section>

            {/* 06 Roadmap */}
            <section
              id="roadmap"
              aria-labelledby="prd-roadmap-heading"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                <Map className="h-4 w-4" aria-hidden="true" />
                <span>06 · Roadmap</span>
              </div>
              <h2
                id="prd-roadmap-heading"
                className="heading-card mt-1.5 font-bold text-[var(--text)]"
              >
                What&apos;s shipping next
              </h2>
              <ul className="mt-4 space-y-2.5">
                {roadmapItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 text-sm sm:text-base text-[var(--text)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 07 Changelog */}
            <section
              id="changelog"
              aria-labelledby="prd-changelog-heading"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
                <GitCommitHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>07 · Changelog</span>
              </div>
              <h2
                id="prd-changelog-heading"
                className="heading-card mt-1.5 font-bold text-[var(--text)]"
              >
                Version history
              </h2>
              <ol className="mt-4 space-y-3">
                {PRD_VIEW.changelog.map((entry) => (
                  <li
                    key={entry.version}
                    className="flex flex-col gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="rounded-md bg-[var(--primary-soft)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--primary-ink)]">
                        {entry.version}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {entry.date}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text)] sm:text-base">{entry.note}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
