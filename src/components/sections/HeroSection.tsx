"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  FileText,
  GraduationCap,
  MapPin,
  Route,
} from "lucide-react";
import {
  AVAILABILITY_LABEL,
  HEADLINE,
  HERO_HIGHLIGHTS,
  INTRO,
  LOCATION,
  NAME,
  PROFILE_PHOTO,
  ROLE_LABEL,
  ROTATING_ROLES,
  SOCIAL_LINKS,
} from "@/data/site";
import { hasRealText } from "@/lib/site-utils";
import { LogoMark } from "../LogoMark";
import { ResumeButton } from "../ResumeButton";
import { SocialIcon } from "../SocialIcons";

function HighlightIcon({ name }: { name: string }) {
  switch (name) {
    case "route":
      return <Route className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />;
    case "award":
      return <Award className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />;
    default:
      return <GraduationCap className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />;
  }
}

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    if (prefersReduced || ROTATING_ROLES.length <= 1) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const showPhoto = hasRealText(PROFILE_PHOTO) && !photoError;
  const currentRole = ROTATING_ROLES[roleIndex] ?? ROLE_LABEL;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border)] py-10 sm:py-16 lg:py-24"
    >
      {/* Subtle violet hero glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "var(--hero-glow)" }}
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Right Column Profile Card (last on mobile, right column on desktop) */}
          <aside
            aria-label="Profile highlights"
            className="order-2 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:p-7 shadow-xs">
              <div className="flex items-center gap-4 lg:flex-col lg:items-center lg:text-center">
                {showPhoto ? (
                  <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[25%] ring-[3px] ring-[var(--primary)] ring-offset-4 ring-offset-[var(--surface)] dark:shadow-[0_0_28px_rgba(139,92,246,0.28)] lg:h-36 lg:w-36">
                    <Image
                      src={PROFILE_PHOTO}
                      alt={NAME}
                      fill
                      priority
                      sizes="(max-width: 1024px) 72px, 144px"
                      className="object-cover object-[center_20%]"
                      onError={() => setPhotoError(true)}
                    />
                  </div>
                ) : (
                  <LogoMark
                    size="xl"
                    className="!h-[72px] !w-[72px] !text-2xl lg:!h-36 lg:!w-36 lg:!text-5xl"
                  />
                )}

                <div className="min-w-0 space-y-2 lg:flex lg:flex-col lg:items-center">
                  <div>
                    <p className="font-heading text-lg font-bold text-[var(--text)] sm:text-xl">
                      {NAME}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)]">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[var(--primary-bright)]"
                        aria-hidden="true"
                      />
                      <span>{LOCATION}</span>
                    </p>
                  </div>

                  {/* Availability pill with small pulsing dot */}
                  <span
                    className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold sm:text-[13px]"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                      {!prefersReduced && (
                        <span
                          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                          style={{ backgroundColor: "var(--accent-ink)" }}
                        />
                      )}
                      <span
                        className="relative inline-flex h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: "var(--accent-ink)" }}
                      />
                    </span>
                    <span>{AVAILABILITY_LABEL}</span>
                  </span>
                </div>
              </div>

              {/* Mini highlight rows */}
              <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4">
                {HERO_HIGHLIGHTS.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center gap-3 rounded-xl bg-[var(--surface-2)]/70 px-3.5 py-2.5 text-sm font-medium text-[var(--text)]"
                  >
                    <HighlightIcon name={item.icon} />
                    <span className="lg:whitespace-nowrap">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Left Column Main Hero Copy (first on mobile, left column on desktop) */}
          <div className="order-1 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-[var(--primary-soft)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--primary-ink)] sm:text-[13px]">
                {ROLE_LABEL}
              </span>

              <Link
                href="/prd"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-[13px] font-semibold text-[var(--primary-ink)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Read me as a PRD</span>
              </Link>
            </div>

            <h1 id="hero-heading" className="heading-hero font-bold text-[var(--text)]">
              {HEADLINE}
            </h1>

            {/* Plain rotating role line with changing word in violet (no MODE: prefix) */}
            <div
              className="flex min-h-[32px] items-center text-base font-medium sm:text-lg"
              aria-live="polite"
            >
              {prefersReduced ? (
                <span className="font-heading font-semibold text-[var(--primary-bright)]">
                  {ROTATING_ROLES[0]}
                </span>
              ) : (
                <div className="relative h-7 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentRole}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      className="inline-block font-heading font-semibold text-[var(--primary-bright)]"
                    >
                      {currentRole}
                    </motion.span>
                  </AnimatePresence>
                </div>
              )}
            </div>

            <p className="max-w-[68ch] text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              {INTRO}
            </p>

            {/* Primary CTAs + Social Icon Buttons */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#case-studies"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-base font-semibold text-white shadow-sm transition-opacity hover:opacity-95 sm:w-auto"
              >
                <span>View case studies</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <ResumeButton
                variant="secondary"
                className="min-h-[48px] w-full px-5 text-base sm:w-auto"
              >
                Download resume
              </ResumeButton>

              <div className="flex items-center gap-2 pt-1 sm:pt-0">
                {SOCIAL_LINKS.map((item) => {
                  const isExternal = item.url.startsWith("http");
                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                    >
                      <SocialIcon icon={item.icon} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
