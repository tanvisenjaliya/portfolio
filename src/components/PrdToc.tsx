"use client";

import { useState } from "react";
import { ChevronDown, List } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
  number: string;
}

export function PrdToc({ items }: { items: TocItem[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState("Jump to section");

  const handleJump = (item: TocItem) => {
    setSelectedLabel(`${item.number} ${item.label}`);
    setMobileOpen(false);
    const el = document.getElementById(item.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Mobile Dropdown Table of Contents */}
      <div className="lg:hidden">
        <div className="relative">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="prd-mobile-toc"
            className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--text)]"
          >
            <span className="inline-flex items-center gap-2">
              <List className="h-4 w-4 text-[var(--primary-bright)]" aria-hidden="true" />
              <span>{selectedLabel}</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${mobileOpen ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>

          {mobileOpen && (
            <nav
              id="prd-mobile-toc"
              aria-label="PRD table of contents"
              className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-lg"
            >
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item)}
                  className="flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-[var(--text)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                >
                  <span className="font-mono text-xs text-[var(--primary-bright)]">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* Desktop Sticky Table of Contents */}
      <aside className="hidden lg:block">
        <nav
          aria-label="PRD table of contents"
          className="sticky top-24 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Contents
          </p>
          <ul className="mt-3 space-y-1">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex min-h-[40px] items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                >
                  <span className="font-mono text-xs text-[var(--primary-bright)]">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
