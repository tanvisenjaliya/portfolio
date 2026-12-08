"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { NAME, SOCIAL_LINKS } from "@/data/site";
import { LogoMark } from "./LogoMark";
import { SocialIcon } from "./SocialIcons";

const emptySubscribe = () => () => {};

export function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] safe-bottom safe-x">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <LogoMark size="sm" />
            <div>
              <p className="font-heading text-sm font-bold text-[var(--text)]">
                © {year} {NAME}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Built with Next.js, deployed on Vercel
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/prd"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Read me as a PRD</span>
          </Link>

          <div className="flex items-center gap-2">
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
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
                >
                  <SocialIcon icon={item.icon} className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
