"use client";

import { Download } from "lucide-react";
import { NAME, RESUME_FILE } from "@/data/site";
import type { MouseEvent, ReactNode } from "react";

interface ResumeButtonProps {
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "nav";
  onAction?: () => void;
}

export function ResumeButton({
  children,
  className = "",
  variant = "secondary",
  onAction,
}: ResumeButtonProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Open in a new tab (native anchor behavior) and also trigger download
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey) {
      const link = document.createElement("a");
      link.href = RESUME_FILE;
      link.download = `${NAME.replace(/\s+/g, "_")}_Resume.pdf`;
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    onAction?.();
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[var(--primary)] text-white hover:opacity-95 shadow-sm"
      : variant === "nav"
      ? "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--primary)] hover:bg-[var(--surface-2)]";

  return (
    <a
      href={RESUME_FILE}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${baseStyles} ${className}`}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children ?? "Download resume"}</span>
    </a>
  );
}
