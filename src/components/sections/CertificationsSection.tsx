import { Award, Trophy } from "lucide-react";
import { CERTIFICATIONS } from "@/data/site";
import { Reveal } from "../Reveal";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              Credentials &amp; Recognition
            </p>
            <h2 id="certifications-heading" className="heading-section font-bold text-[var(--text)]">
              Certifications and awards
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((item) => {
              const isAward = item.type === "award";
              return (
                <article
                  key={`${item.title}-${item.year}`}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: isAward
                          ? "var(--accent-soft)"
                          : "var(--primary-soft)",
                        color: isAward
                          ? "var(--accent-ink)"
                          : "var(--primary-ink)",
                      }}
                    >
                      {isAward ? (
                        <Trophy className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Award className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: isAward
                              ? "var(--accent-soft)"
                              : "var(--surface-2)",
                            color: isAward
                              ? "var(--accent-ink)"
                              : "var(--text-muted)",
                          }}
                        >
                          {isAward ? "Award" : "Certification"}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                          {item.year}
                        </span>
                      </div>

                      <h3 className="font-heading text-base font-bold text-[var(--text)] sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-[var(--primary-bright)]">
                        {item.issuer}
                      </p>
                      {"note" in item && item.note && (
                        <p className="pt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
