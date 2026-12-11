"use client";

import { useRef, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PROFILE, TEACHING_AND_LEADERSHIP } from "@/data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ExperienceContactBand() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleCopyEmail = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedEmail(address);
      setStatusMessage(`Copied ${address} to clipboard.`);
      setTimeout(() => setCopiedEmail(null), 2500);
    } catch {
      setStatusMessage(`Email address: ${address}`);
    }
  };

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === "name" && trimmed.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    if (field === "message" && trimmed.length < 10) {
      return "Please enter a message (at least 10 characters).";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors, value: string) => {
    if (!value.trim()) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleInputChange = (field: keyof FormErrors, value: string) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "message") setMessage(value);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      setStatusMessage("Please fix the highlighted errors before sending.");
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      setStatusMessage("Please fix the highlighted errors before sending.");
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      setStatusMessage("Please fix the highlighted errors before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.emails[0].value}?subject=${subject}&body=${body}`;
    setStatusMessage(
      `Opening your email client to send a message to ${PROFILE.emails[0].value}.`
    );
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="ps-band ps-reveal bg-[var(--ps-canvas-light)] text-[var(--ps-ink)]"
    >
      <div className="ps-container grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Column: Teaching & Positions of Responsibility (support-row pattern) */}
        <div className="lg:col-span-6">
          <p className="type-caption-sm uppercase tracking-[0.6px] text-[var(--ps-primary)]">
            Teaching &amp; Governance
          </p>
          <h2 id="experience-heading" className="type-display-lg mt-2 text-black">
            Teaching &amp; Positions of Responsibility
          </h2>
          <p className="type-body-md mt-3 text-[var(--ps-body-light)]">
            Instructional lab mentorship and elected student leadership at IIT Kanpur.
          </p>

          <ul className="mt-8 border-t border-[var(--ps-hairline-light)]">
            {TEACHING_AND_LEADERSHIP.map((entry) => (
              <li
                key={entry.id}
                className="border-b border-[var(--ps-hairline-light)] py-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="inline-flex rounded-full bg-[var(--ps-surface-card)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--ps-primary-pressed)]">
                    {entry.category}
                  </span>
                  <span className="type-caption-md text-[var(--ps-mute-light)]">
                    {entry.period}
                  </span>
                </div>
                <h3 className="type-heading-md mt-2 text-black">{entry.role}</h3>
                <p className="type-body-sm mt-0.5 text-[var(--ps-body-light)]">
                  {entry.organization}
                </p>
                {entry.details ? (
                  <p className="type-caption-md mt-1.5 text-[var(--ps-mute-light)]">
                    Experiments: {entry.details.join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Contact Form & Direct Channels */}
        <div id="contact" className="lg:col-span-6">
          <div className="rounded-[8px] border border-[var(--ps-hairline-light)] bg-[var(--ps-surface-card)] p-6 md:p-8">
            <p className="type-caption-sm uppercase tracking-[0.6px] text-[var(--ps-primary)]">
              Get in Touch
            </p>
            <h2 className="type-display-md mt-2 text-black">
              Collaborate on Quantum, Photonics, or ML Systems
            </h2>

            {/* Direct Contact Channels */}
            <div className="mt-6 space-y-3">
              {PROFILE.emails.map((item) => {
                const isCopied = copiedEmail === item.value;
                return (
                  <div
                    key={item.value}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] bg-white px-4 py-3"
                  >
                    <a
                      href={`mailto:${item.value}`}
                      className="type-body-sm inline-flex items-center gap-2 font-medium text-[var(--ps-link-light)] hover:underline"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.value}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(item.value)}
                      aria-label={`Copy ${item.value}`}
                      className="type-caption-sm inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--ps-ash-light)] px-3 py-1 text-black hover:bg-[var(--ps-surface-soft)]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--ps-primary)]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn-secondary-light px-5 text-[14px]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub: {PROFILE.githubHandle}</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn-secondary-light px-5 text-[14px]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn: {PROFILE.linkedinHandle}</span>
                </a>
              </div>
            </div>

            {/* Accessible Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Send a message to Souvik Sarkar"
              className="mt-8 space-y-5 border-t border-black/10 pt-6"
            >
              <div>
                <label htmlFor="contact-name" className="type-body-sm block font-medium text-black">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  onBlur={(e) => handleBlur("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Your full name"
                  className="ps-input mt-1.5"
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    className="type-caption-md mt-1 text-[var(--ps-warning)]"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className="type-body-sm block font-medium text-black">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  onBlur={(e) => handleBlur("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  placeholder="you@example.com"
                  className="ps-input mt-1.5"
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className="type-caption-md mt-1 text-[var(--ps-warning)]"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="type-body-sm block font-medium text-black"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  onBlur={(e) => handleBlur("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Share research, engineering, or collaboration details..."
                  className="ps-input mt-1.5 min-h-[120px]"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="type-caption-md mt-1 text-[var(--ps-warning)]"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button type="submit" className="ps-btn-primary w-full sm:w-auto">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>

              <p role="status" aria-live="polite" className="type-caption-md min-h-5 text-[var(--ps-primary-pressed)]">
                {statusMessage}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
