import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto max-w-[720px] px-5 py-20 text-center sm:px-8">
      <p className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
        404 · Case study not found
      </p>
      <h1 className="heading-section mt-3 font-bold text-[var(--text)]">
        This case study doesn&apos;t exist
      </h1>
      <p className="mt-3 text-base text-[var(--text-muted)]">
        It may have been moved or renamed. You can browse all 5 product case studies back on the portfolio.
      </p>
      <div className="mt-8 flex justify-center">
        <Link
          href="/#case-studies"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-base font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all case studies</span>
        </Link>
      </div>
    </div>
  );
}
