"use client";

import { useEffect, useState } from "react";

export interface ProjectTocItem {
  id: string;
  label: string;
}

export function ProjectToc({ items }: { items: ProjectTocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: [0, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden min-[1200px]:block">
      <nav
        aria-label="On this page"
        className="sticky top-24 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          On this page
        </p>
        <ul className="mt-3 space-y-1">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-[38px] items-center rounded-xl px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "bg-[var(--primary-soft)] font-semibold text-[var(--primary-ink)]"
                      : "font-medium text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
