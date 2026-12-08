import {
  BookOpen,
  Compass,
  Heart,
  MessageSquareQuote,
  Sparkles,
} from "lucide-react";
import {
  ASK_TANVI_ENABLED,
  BEYOND_WORK,
  MY_STORY,
  TESTIMONIALS,
} from "@/data/site";
import { hasRealText } from "@/lib/site-utils";
import { Reveal } from "../Reveal";

function BeyondIcon({ name }: { name: string }) {
  switch (name) {
    case "book-open":
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Heart className="h-5 w-5" aria-hidden="true" />;
  }
}

export function MyStorySection() {
  if (!hasRealText(MY_STORY)) {
    return null;
  }

  const paragraphs = MY_STORY.split(/\n\n+/).filter((p) => hasRealText(p));

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-[68ch] space-y-4">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              Why AI PM
            </p>
            <h2 id="story-heading" className="heading-section font-bold text-[var(--text)]">
              My story
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-muted)]">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BeyondWorkSection() {
  const validItems = BEYOND_WORK.filter(
    (item) => hasRealText(item.title) && hasRealText(item.text)
  );
  if (validItems.length === 0) {
    return null;
  }

  return (
    <section
      id="beyond-work"
      aria-labelledby="beyond-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-2)]/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <h2 id="beyond-heading" className="heading-section font-bold text-[var(--text)]">
            Beyond work
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {validItems.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary-ink)]">
                  <BeyondIcon name={item.icon} />
                </div>
                <h3 className="mt-3 font-heading text-base font-bold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const validItems = TESTIMONIALS.filter(
    (item) => hasRealText(item.quote) && hasRealText(item.name)
  );
  if (validItems.length === 0) {
    return null;
  }

  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <h2
            id="recommendations-heading"
            className="heading-section font-bold text-[var(--text)]"
          >
            Recommendations
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {validItems.map((item) => (
              <blockquote
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs"
              >
                <div className="space-y-3">
                  <MessageSquareQuote
                    className="h-5 w-5 text-[var(--primary-bright)]"
                    aria-hidden="true"
                  />
                  <p className="text-base leading-relaxed text-[var(--text)]">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="mt-4 border-t border-[var(--border)] pt-3">
                  <p className="font-heading text-sm font-bold text-[var(--text)]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AskTanviPlaceholder() {
  // Future AI chat section ("Ask Tanvi").
  // Intentionally hidden while ASK_TANVI_ENABLED is false in src/data/site.ts.
  if (!ASK_TANVI_ENABLED) {
    return null;
  }

  return (
    <section
      id="ask-tanvi"
      aria-labelledby="ask-tanvi-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-2)]/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary-ink)]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Ask Tanvi AI</span>
          </div>
          <h2 id="ask-tanvi-heading" className="mt-2 heading-section font-bold text-[var(--text)]">
            Interactive Q&amp;A coming soon
          </h2>
        </div>
      </div>
    </section>
  );
}
