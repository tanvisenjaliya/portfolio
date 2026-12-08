import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileDown,
  FileText,
  Info,
  Presentation,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type ProjectLink } from "@/data/projects";
import { NAME } from "@/data/site";
import { hasRealText } from "@/lib/site-utils";
import { ProjectToc, type ProjectTocItem } from "@/components/ProjectToc";
import { ResumeButton } from "@/components/ResumeButton";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: `Case study not found · ${NAME}`,
    };
  }

  return {
    title: `${project.shortTitle} · ${NAME}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.shortTitle} · ${NAME}`,
      description: project.summary,
      images: [
        {
          url: project.cover,
          width: 1600,
          height: 900,
          alt: project.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.shortTitle} · ${NAME}`,
      description: project.summary,
      images: [project.cover],
    },
  };
}

function SecondaryLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  switch (kind) {
    case "prd":
      return <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "github":
      return <GithubIcon className="h-4 w-4 shrink-0" />;
    case "pdf":
      return <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "deck":
      return <Presentation className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "post":
      return <LinkedinIcon className="h-4 w-4 shrink-0" />;
    default:
      return <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const isLive = hasRealText(project.liveUrl);
  const secondaryLinks = project.links.filter(
    (link) => hasRealText(link.url) && link.kind !== "live"
  );

  const tocItems: ProjectTocItem[] = [
    { id: "problem-statement", label: "Problem statement" },
    ...project.sections.map((s) => ({ id: s.id, label: s.heading })),
  ];

  return (
    <article className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        {/* 1. Back link */}
        <div className="mb-6">
          <Link
            href="/#case-studies"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All case studies</span>
          </Link>
        </div>

        {/* 2. Header */}
        <header className="mx-auto max-w-[900px] space-y-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="rounded-full bg-[var(--primary-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--primary-ink)] sm:text-[13px]">
              {project.category}
            </span>
            <span className="font-mono text-sm font-medium text-[var(--text-muted)]">
              {project.date}
            </span>
          </div>

          <h1 className="heading-hero font-bold text-[var(--text)] [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl [text-wrap:balance]">
            {project.tagline}
          </p>

          {/* Meta row: Role, Timeline, Tools */}
          <dl className="grid gap-5 border-t border-[var(--border)] pt-5 text-center text-sm sm:grid-cols-3 sm:gap-4">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Role
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Tag
              </dt>
              <dd className="mt-1.5 flex justify-center">
                <span className="rounded-lg bg-[var(--primary-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--primary-ink)]">
                  {project.tag}
                </span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Tools
              </dt>
              <dd className="mt-1.5 flex flex-wrap justify-center gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-muted)]"
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        {/* 3. Cover Image */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] shadow-xs">
          <div className="relative aspect-video w-full">
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 1180px) 100vw, 1084px"
              className="object-cover"
            />
          </div>
        </div>

        {/* 4. Try it / Links Banner */}
        {(isLive || secondaryLinks.length > 0) && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[var(--primary)]/35 bg-[var(--primary-soft)]/55 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--primary-bright)] shadow-xs">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-heading text-base font-bold text-[var(--text)] sm:text-lg">
                {isLive ? "Try the product right now" : "Read the full analysis"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {isLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
                >
                  <span>{project.liveLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {secondaryLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
                >
                  <SecondaryLinkIcon kind={link.kind} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* 5. At a glance stats */}
        <section aria-label="At a glance" className="mt-8">
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {project.atAGlance.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 shadow-xs"
              >
                <p className="font-heading text-2xl font-bold tracking-tight text-[var(--primary-bright)] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-snug text-[var(--text-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6 & 7. Reading Column (~720px) + Sticky "On this page" (>= 1200px) */}
        <div className="mt-12 grid gap-10 min-[1200px]:grid-cols-[minmax(0,720px)_1fr] min-[1200px]:items-start">
          <div className="max-w-[720px] space-y-12">
            {/* Problem statement */}
            <section id="problem-statement" aria-labelledby="problem-statement-heading">
              <h2
                id="problem-statement-heading"
                className="heading-section font-bold text-[var(--text)]"
              >
                Problem statement
              </h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-[var(--text-muted)] sm:text-[18px]">
                {project.problemStatement}
              </p>
            </section>

            {/* Case study sections */}
            {project.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`heading-${section.id}`}
                className="border-t border-[var(--border)] pt-10"
              >
                <h2
                  id={`heading-${section.id}`}
                  className="heading-section font-bold text-[var(--text)]"
                >
                  {section.heading}
                </h2>

                {section.body && (
                  <p className="mt-4 text-[17px] leading-[1.7] text-[var(--text-muted)] sm:text-[18px]">
                    {section.body}
                  </p>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-3 text-[17px] leading-[1.7] text-[var(--text-muted)] sm:text-[18px]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* 8. Optional Note callout */}
            {project.note && (
              <aside
                aria-label="Project note"
                className="flex items-start gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5"
              >
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary-bright)]"
                  aria-hidden="true"
                />
                <p className="text-base leading-relaxed text-[var(--text)]">
                  {project.note}
                </p>
              </aside>
            )}
          </div>

          {/* Sticky TOC on >= 1200px */}
          <ProjectToc items={tocItems} />
        </div>

        {/* 9. Next / Previous Project */}
        <nav
          aria-label="More case studies"
          className="mt-16 grid gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--primary)]"
          >
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--surface-2)]">
              <Image
                src={prevProject.cover}
                alt={prevProject.coverAlt}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </p>
              <p className="mt-1 truncate font-heading text-base font-bold text-[var(--text)] group-hover:text-[var(--primary-bright)]">
                {prevProject.shortTitle}
              </p>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-right transition-colors hover:border-[var(--primary)]"
          >
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center justify-end gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
              <p className="mt-1 truncate font-heading text-base font-bold text-[var(--text)] group-hover:text-[var(--primary-bright)]">
                {nextProject.shortTitle}
              </p>
            </div>
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--surface-2)]">
              <Image
                src={nextProject.cover}
                alt={nextProject.coverAlt}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
          </Link>
        </nav>

        {/* 10. Closing CTA */}
        <section
          aria-labelledby="closing-cta-heading"
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h2
              id="closing-cta-heading"
              className="heading-card font-bold text-[var(--text)]"
            >
              Like this way of thinking? Let&apos;s talk.
            </h2>
            <p className="mt-1 text-base text-[var(--text-muted)]">
              Open to AI Product Manager, Technical PM and Associate PM roles.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/#contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[var(--primary)] px-5 py-3 text-base font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
            >
              Get in touch
            </Link>
            <ResumeButton variant="secondary" className="min-h-[48px] px-5 text-base">
              Download resume
            </ResumeButton>
          </div>
        </section>
      </div>
    </article>
  );
}
