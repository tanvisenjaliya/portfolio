"use client";

import { useRef, useState, type FormEvent } from "react";
import { useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { AVAILABILITY_LABEL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/data/site";
import { Reveal } from "../Reveal";
import { GithubIcon, LinkedinIcon } from "../SocialIcons";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPICS = [
  {
    id: "hiring",
    label: "💼 Hiring for a PM role",
    subject: "Hiring: PM role for Tanvi",
    placeholder: "Tell me about the role, team and what you're building…",
  },
  {
    id: "collaborate",
    label: "🤝 Collaborate on a project",
    subject: "Collaboration idea for Tanvi",
    placeholder: "What's the project and how could we work together?",
  },
  {
    id: "chat",
    label: "💬 Chat about AI products",
    subject: "Let's chat about AI products",
    placeholder: "What's on your mind? A product, an idea, a question…",
  },
  {
    id: "hi",
    label: "👋 Just saying hi",
    subject: "Hello from your portfolio",
    placeholder: "Say hi, share feedback on the site, anything!",
  },
] as const;

export function ContactSection() {
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? "";
  const hasWeb3Forms = web3FormsKey.length > 0;
  const prefersReduced = useReducedMotion();

  const [selectedTopicId, setSelectedTopicId] = useState<string>(TOPICS[0].id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedName, setSubmittedName] = useState("");
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const selectedTopic =
    TOPICS.find((t) => t.id === selectedTopicId) ?? TOPICS[0];

  const linkedinUrl =
    SOCIAL_LINKS.find((s) => s.icon === "linkedin")?.url ?? "https://linkedin.com";
  const githubUrl =
    SOCIAL_LINKS.find((s) => s.icon === "github")?.url ?? "https://github.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasWeb3Forms || status === "submitting") return;

    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      if (validation.name) {
        nameRef.current?.focus();
      } else if (validation.email) {
        emailRef.current?.focus();
      } else if (validation.message) {
        messageRef.current?.focus();
      }
      return;
    }

    if (botcheck) {
      setSubmittedName(name.trim());
      setStatus("success");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          topic: selectedTopic.label,
          subject: `${selectedTopic.subject} — from ${name.trim()}`,
          from_name: "Tanvi's Portfolio",
          replyto: email.trim(),
          botcheck: false,
        }),
      });

      const data = (await response.json()) as { success?: boolean };
      if (response.ok && data.success) {
        setSubmittedName(name.trim());
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setSubmittedName("");
    setErrors({});
  };

  const infoPanel = (
    <div className="flex flex-col justify-between space-y-6">
      <div className="space-y-5">
        {/* 1. Availability pill */}
        <span
          className="inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold sm:text-[13px]"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent-ink)",
          }}
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            {!prefersReduced && (
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: "var(--accent-ink)" }}
              />
            )}
            <span
              className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: "var(--accent-ink)" }}
            />
          </span>
          <span>{AVAILABILITY_LABEL}</span>
        </span>

        {/* 2. Three small info rows */}
        <ul className="space-y-3 text-sm text-[var(--text-muted)] sm:text-base">
          <li className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
            <span>Usually replies within 24 hours</span>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
            <span>Bengaluru, India · IST</span>
          </li>
          <li className="flex items-center gap-3">
            <Briefcase className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
            <span>AI PM · Technical PM · Associate PM</span>
          </li>
        </ul>
      </div>

      <div className="space-y-3 border-t border-[var(--border)] pt-5">
        {/* 3. Email row with Copy button */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="truncate text-sm font-semibold text-[var(--text)] hover:text-[var(--primary-bright)]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? "Email copied" : "Copy email address"}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
          >
            {copied ? (
              <span>Copied ✓</span>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* 4. LinkedIn and GitHub equal outline buttons */}
        <div className="grid grid-cols-2 gap-3">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[var(--primary-bright)]">
              Contact
            </p>
            <h2 id="contact-heading" className="heading-section font-bold text-[var(--text)]">
              Let&apos;s build something useful
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              Open to AI Product Manager, Technical PM and Associate PM roles. Reach out about a role, a product problem, or any of the case studies above.
            </p>
          </div>

          {hasWeb3Forms ? (
            <div className="mt-8 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs sm:p-8 lg:p-10">
              <div className="grid gap-8 min-[900px]:grid-cols-[35%_1fr] min-[900px]:gap-0">
                {/* LEFT: Info Panel */}
                <div className="min-[900px]:border-r min-[900px]:border-[var(--border)] min-[900px]:pr-8">
                  {infoPanel}
                </div>

                {/* RIGHT: Form or Success Panel */}
                <div className="min-[900px]:pl-8">
                  {status === "success" ? (
                    <div
                      role="status"
                      className="flex h-full flex-col items-start justify-center space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-6 sm:p-8"
                    >
                      <span
                        className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent-ink)",
                        }}
                      >
                        <Check className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="heading-card font-bold text-[var(--text)]">
                          Message sent!
                        </h3>
                        <p className="text-base text-[var(--text-muted)]">
                          Thanks, {submittedName}. I&apos;ll reply within 24 hours.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-bright)]"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      {/* Honeypot anti-spam field */}
                      <input
                        type="checkbox"
                        name="botcheck"
                        checked={botcheck}
                        onChange={(e) => setBotcheck(e.target.checked)}
                        tabIndex={-1}
                        autoComplete="off"
                        className="hidden"
                        aria-hidden="true"
                      />

                      {/* 1. Topic Chips */}
                      <div>
                        <p
                          id="contact-topic-label"
                          className="mb-2.5 text-sm font-semibold text-[var(--text)]"
                        >
                          What&apos;s this about?
                        </p>
                        <div
                          role="radiogroup"
                          aria-labelledby="contact-topic-label"
                          className="flex flex-wrap gap-2"
                        >
                          {TOPICS.map((topic) => {
                            const active = selectedTopicId === topic.id;
                            return (
                              <button
                                key={topic.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => setSelectedTopicId(topic.id)}
                                className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${
                                  active
                                    ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary-ink)]"
                                }`}
                              >
                                {topic.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 2. Name & Email */}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-1.5 block text-sm font-semibold text-[var(--text)]"
                          >
                            Name
                          </label>
                          <input
                            ref={nameRef}
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errors.name) {
                                setErrors((prev) => ({ ...prev, name: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "contact-name-error" : undefined}
                            placeholder="Your name"
                            className="h-12 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-base text-[var(--text)] placeholder:text-[var(--text-muted)]"
                          />
                          {errors.name && (
                            <p
                              id="contact-name-error"
                              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                            >
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-1.5 block text-sm font-semibold text-[var(--text)]"
                          >
                            Email
                          </label>
                          <input
                            ref={emailRef}
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) {
                                setErrors((prev) => ({ ...prev, email: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "contact-email-error" : undefined}
                            placeholder="you@company.com"
                            className="h-12 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-base text-[var(--text)] placeholder:text-[var(--text-muted)]"
                          />
                          {errors.email && (
                            <p
                              id="contact-email-error"
                              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* 3. Message */}
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-sm font-semibold text-[var(--text)]"
                        >
                          Message
                        </label>
                        <textarea
                          ref={messageRef}
                          id="contact-message"
                          name="message"
                          rows={6}
                          required
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "contact-message-error" : undefined}
                          placeholder={selectedTopic.placeholder}
                          className="w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-3 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors"
                        />
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                          >
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Error banner above button */}
                      {status === "error" && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-sm font-medium text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            Something went wrong. Please email me at{" "}
                            <a
                              href={`mailto:${CONTACT_EMAIL}`}
                              className="underline font-semibold"
                            >
                              {CONTACT_EMAIL}
                            </a>{" "}
                            instead.
                          </span>
                        </div>
                      )}

                      {/* 4 & 5. Submit button + direct email note */}
                      <div className="space-y-2.5">
                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-base font-semibold text-white shadow-xs transition-opacity hover:opacity-95 disabled:opacity-65 sm:w-auto"
                        >
                          {status === "submitting" ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              <span>Sending…</span>
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" aria-hidden="true" />
                              <span>Send message</span>
                            </>
                          )}
                        </button>

                        <p className="text-sm text-[var(--text-muted)]">
                          Or email me directly at{" "}
                          <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="font-medium text-[var(--primary-bright)] hover:underline"
                          >
                            {CONTACT_EMAIL}
                          </a>
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-md rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs sm:p-8">
              {infoPanel}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
