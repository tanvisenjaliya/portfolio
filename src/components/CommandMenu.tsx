"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { CONTACT_EMAIL, NAME, RESUME_FILE, SOCIAL_LINKS } from "@/data/site";
import { PRD_TOC_ITEMS } from "@/lib/prd-toc";
import { useCommandMenu } from "./Providers";
import { LinkedinIcon } from "./SocialIcons";

export function CommandMenu() {
  const { open, setOpen } = useCommandMenu();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);

  const linkedinUrl =
    SOCIAL_LINKS.find((item) => item.icon === "linkedin")?.url ?? "https://linkedin.com";

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const navigateToSection = (hash: string) => {
    setOpen(false);
    if (pathname === "/") {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    router.push(`/${hash}`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
      setOpen(false);
    }
  };

  const handleDownloadResume = () => {
    window.open(RESUME_FILE, "_blank", "noopener,noreferrer");
    const link = document.createElement("a");
    link.href = RESUME_FILE;
    link.download = `${NAME.replace(/\s+/g, "_")}_Resume.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-16 sm:pt-24 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command
          label="Quick navigation and actions"
          className="flex flex-col"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
            }
          }}
        >
          <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
            <Command.Input
              autoFocus
              placeholder="Jump to section, switch theme, or run an action..."
              className="flex-1 bg-transparent text-base text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close command menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <Command.List className="max-h-[65vh] overflow-y-auto p-2">
            <Command.Empty className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching commands found.
            </Command.Empty>

            <Command.Group
              heading="Navigate"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
            >
              {pathname === "/prd" ? (
                <>
                  {PRD_TOC_ITEMS.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.number} ${item.label}`}
                      onSelect={() => {
                        setOpen(false);
                        const target = document.getElementById(item.id);
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                    >
                      <span className="font-mono text-xs text-[var(--primary-bright)]">
                        {item.number}
                      </span>
                      <span>{item.label}</span>
                    </Command.Item>
                  ))}

                  <Command.Item
                    value="Back to portfolio"
                    onSelect={() => {
                      setOpen(false);
                      router.push("/");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                    <span>Back to portfolio</span>
                  </Command.Item>
                </>
              ) : pathname.startsWith("/projects/") ? (
                (() => {
                  const slug = pathname.replace("/projects/", "").split("/")[0];
                  const currentProject = PROJECTS.find((p) => p.slug === slug);
                  const otherProjects = PROJECTS.filter((p) => p.slug !== slug);

                  return (
                    <>
                      <Command.Item
                        value="Problem statement"
                        onSelect={() => {
                          setOpen(false);
                          document
                            .getElementById("problem-statement")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                      >
                        <ArrowRight className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                        <span>Problem statement</span>
                      </Command.Item>

                      {currentProject?.sections.map((section) => (
                        <Command.Item
                          key={section.id}
                          value={section.heading}
                          onSelect={() => {
                            setOpen(false);
                            document
                              .getElementById(section.id)
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                        >
                          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                          <span>{section.heading}</span>
                        </Command.Item>
                      ))}

                      {otherProjects.map((other) => (
                        <Command.Item
                          key={other.slug}
                          value={`case study ${other.shortTitle}`}
                          onSelect={() => {
                            setOpen(false);
                            router.push(`/projects/${other.slug}`);
                          }}
                          className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                        >
                          <Layers className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                          <span>{other.shortTitle}</span>
                        </Command.Item>
                      ))}

                      <Command.Item
                        value="Back to portfolio"
                        onSelect={() => {
                          setOpen(false);
                          router.push("/");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                      >
                        <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                        <span>Back to portfolio</span>
                      </Command.Item>
                    </>
                  );
                })()
              ) : (
                <>
                  {[
                    { label: "Top / Hero", hash: "#hero", icon: ArrowRight },
                    { label: "Impact numbers", hash: "#impact", icon: ArrowRight },
                    { label: "Before → After (Cognizant)", hash: "#transformations", icon: ArrowRight },
                    { label: "Product case studies", hash: "#case-studies", icon: Layers },
                    { label: "Experience timeline", hash: "#timeline", icon: ArrowRight },
                    { label: "Skills & toolkit", hash: "#skills", icon: Wrench },
                    { label: "Certifications & awards", hash: "#certifications", icon: Award },
                    { label: "Education", hash: "#education", icon: GraduationCap },
                    { label: "Contact", hash: "#contact", icon: Mail },
                  ].map((item) => (
                    <Command.Item
                      key={item.hash}
                      value={`jump ${item.label}`}
                      onSelect={() => navigateToSection(item.hash)}
                      className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                    >
                      <item.icon className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Command.Item>
                  ))}

                  <Command.Item
                    value="Read me as a PRD page"
                    onSelect={() => {
                      setOpen(false);
                      router.push("/prd");
                    }}
                    className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                    <span>Read me as a PRD (/prd)</span>
                  </Command.Item>
                </>
              )}
            </Command.Group>

            {pathname === "/" && (
              <Command.Group
                heading="Case studies"
                className="mt-2 border-t border-[var(--border)] pt-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
              >
                {PROJECTS.map((project) => (
                  <Command.Item
                    key={project.slug}
                    value={`case study ${project.shortTitle}`}
                    onSelect={() => {
                      setOpen(false);
                      router.push(`/projects/${project.slug}`);
                    }}
                    className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors"
                  >
                    <Layers className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                    <span>{project.shortTitle}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            <Command.Group
              heading="Theme"
              className="mt-2 border-t border-[var(--border)] pt-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
            >
              <Command.Item
                value="Toggle theme light dark mode"
                onSelect={() => {
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)]"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                )}
                <span>
                  Switch to {resolvedTheme === "dark" ? "light mode" : "dark mode"}
                </span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Actions"
              className="mt-2 border-t border-[var(--border)] pt-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
            >
              <Command.Item
                value="Download resume PDF"
                onSelect={handleDownloadResume}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)]"
              >
                <Download className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                <span>Download resume (PDF)</span>
              </Command.Item>

              <Command.Item
                value="Copy email address"
                onSelect={handleCopyEmail}
                className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)]"
              >
                <span className="flex items-center gap-3">
                  {copied ? (
                    <Check className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied!" : `Copy email (${CONTACT_EMAIL})`}</span>
                </span>
              </Command.Item>

              <Command.Item
                value="Open LinkedIn profile"
                onSelect={() => {
                  window.open(linkedinUrl, "_blank", "noopener,noreferrer");
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)]"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" />
                <span>Open LinkedIn</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
