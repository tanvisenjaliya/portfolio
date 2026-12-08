import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/site";
import { Reveal } from "../Reveal";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-2)]/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              Academic Foundation
            </p>
            <h2 id="education-heading" className="heading-section font-bold text-[var(--text)]">
              Education
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {EDUCATION.map((item) => (
              <article
                key={item.degree}
                className="flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary-ink)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    {item.years}
                  </span>
                  <h3 className="font-heading text-base font-bold text-[var(--text)] sm:text-lg">
                    {item.degree}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">{item.school}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
