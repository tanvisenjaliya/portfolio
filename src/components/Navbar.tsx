"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAME } from "@/data/site";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";
import { ResumeButton } from "./ResumeButton";
import { useCommandMenu } from "./Providers";

const NAV_LINKS = [
  { href: "/#transformations", label: "Before → After" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#timeline", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { setOpen: setCommandOpen } = useCommandMenu();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const mobileOpen = openPathname === pathname;
  const openMenu = () => setOpenPathname(pathname);
  const closeMenu = () => setOpenPathname(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const isPrdPage = pathname === "/prd";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md safe-top safe-x">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
          {/* Brand Logo + Single-line Name */}
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl pr-2 transition-opacity hover:opacity-90"
            aria-label={`${NAME} — Home`}
          >
            <LogoMark size="sm" />
            <span className="font-heading text-base font-bold tracking-tight text-[var(--text)] whitespace-nowrap">
              {NAME}
            </span>
          </Link>

          {/* Desktop Navigation (visible >= 1100px) */}
          <nav aria-label="Primary" className="hidden items-center gap-1 min-[1100px]:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)] whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/prd"
              aria-current={isPrdPage ? "page" : undefined}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                isPrdPage
                  ? "bg-[var(--primary-soft)] text-[var(--primary-ink)] font-semibold"
                  : "text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>PRD</span>
            </Link>
          </nav>

          {/* Desktop Controls (visible >= 1100px) */}
          <div className="hidden shrink-0 items-center gap-2 min-[1100px]:flex">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command menu (Cmd+K)"
              title="Command menu (⌘K)"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <kbd className="rounded bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-xs text-[var(--primary-ink)]">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <ResumeButton variant="nav" className="px-4 whitespace-nowrap">
              Resume
            </ResumeButton>
          </div>

          {/* Mobile / Tablet Controls (visible < 1100px) */}
          <div className="flex shrink-0 items-center gap-1.5 min-[1100px]:hidden">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open quick navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--primary)]"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--primary)]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile / Tablet Menu (< 1100px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-[var(--bg)] safe-top safe-bottom safe-x min-[1100px]:hidden"
          >
            <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-5 sm:px-8">
              <Link
                href="/"
                onClick={closeMenu}
                className="inline-flex min-h-[44px] items-center gap-2.5"
              >
                <LogoMark size="sm" />
                <span className="font-heading text-base font-bold text-[var(--text)] whitespace-nowrap">
                  {NAME}
                </span>
              </Link>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6 sm:px-8">
              <nav aria-label="Mobile sections" className="flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-[48px] items-center justify-between rounded-xl border border-transparent px-4 py-3 font-heading text-lg font-semibold text-[var(--text)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)]"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      →
                    </span>
                  </Link>
                ))}

                <Link
                  href="/prd"
                  onClick={closeMenu}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 font-heading text-lg font-semibold transition-colors ${
                    isPrdPage
                      ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary-ink)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                    Read me as a PRD
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </nav>

              <div className="mt-8 space-y-4 border-t border-[var(--border)] pt-6">
                <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                  <span className="text-sm font-semibold text-[var(--text)]">
                    Color theme
                  </span>
                  <ThemeToggle />
                </div>

                <ResumeButton
                  variant="primary"
                  className="w-full min-h-[48px] text-base"
                  onAction={closeMenu}
                >
                  Download resume (PDF)
                </ResumeButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
