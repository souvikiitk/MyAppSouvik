import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import {
  ACHIEVEMENTS,
  EDUCATION,
  FEATURED_RESEARCH,
  INTERNSHIP,
  ONLINE_COURSES,
  PROFILE,
  PROJECTS,
  RELEVANT_COURSEWORK,
  SKILL_GROUPS,
  TEACHING_AND_LEADERSHIP,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume / CV — Souvik Sarkar",
  description:
    "Printable CV for Souvik Sarkar — Photonics & Quantum Computing Researcher and ML/MLOps Engineer.",
};

export default function ResumePage() {
  const selfProjects = PROJECTS.filter((p) => !p.isCoursework);
  const courseworkProjects = PROJECTS.filter((p) => p.isCoursework);

  return (
    <div className="min-h-screen bg-[var(--ps-surface-card)] px-4 py-8 text-black md:px-8">
      {/* Screen-only action bar */}
      <div className="no-print mx-auto mb-6 flex max-w-[960px] flex-wrap items-center justify-between gap-4">
        <Link href="/" className="ps-btn-secondary-light bg-white px-5 text-[15px]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
        <PrintResumeButton />
      </div>

      {/* Printable Resume Sheet */}
      <main className="print-container mx-auto max-w-[960px] rounded-[8px] border border-[var(--ps-hairline-light)] bg-white p-8 md:p-12">
        {/* Header */}
        <header className="border-b border-black/15 pb-6">
          <h1 className="type-display-lg text-black">{PROFILE.name}</h1>
          <p className="type-heading-lg mt-1 text-[var(--ps-primary-pressed)]">
            {PROFILE.tagline}
          </p>
          <p className="type-caption-md mt-3 text-[var(--ps-body-light)]">
            {PROFILE.emails[0].value} · {PROFILE.emails[1].value} · github.com/
            {PROFILE.githubHandle} · linkedin.com/in/{PROFILE.linkedinHandle}
          </p>
        </header>

        {/* Education */}
        <section className="mt-6">
          <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
            Education
          </h2>
          <div className="mt-3 space-y-2.5">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <span className="type-body-sm font-semibold text-black">
                    {edu.degree}
                  </span>{" "}
                  <span className="type-body-sm text-[var(--ps-body-light)]">
                    — {edu.institute}
                  </span>
                </div>
                <span className="type-caption-md shrink-0 font-medium text-black">
                  {edu.score} · {edu.years}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Internship */}
        <section className="mt-6">
          <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
            Internship Experience
          </h2>
          <div className="mt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="type-body-sm font-semibold text-black">
                {INTERNSHIP.company} — {INTERNSHIP.role} ({INTERNSHIP.location})
              </h3>
              <span className="type-caption-md text-[var(--ps-mute-light)]">
                {INTERNSHIP.period}
              </span>
            </div>
            <ul className="mt-1.5 space-y-1">
              {INTERNSHIP.bullets.map((b) => (
                <li key={b} className="type-caption-md text-[var(--ps-body-light)]">
                  • {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Featured Research */}
        <section className="mt-6">
          <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
            Featured Research
          </h2>
          <div className="mt-3 space-y-4">
            {FEATURED_RESEARCH.map((res) => (
              <div key={res.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-body-sm font-semibold text-black">
                    {res.title} ({res.badge})
                  </h3>
                  <span className="type-caption-md text-[var(--ps-mute-light)]">
                    {res.period}
                  </span>
                </div>
                <ul className="mt-1.5 space-y-1">
                  {res.bullets.map((b) => (
                    <li key={b} className="type-caption-md text-[var(--ps-body-light)]">
                      • {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Self Projects */}
        <section className="mt-6">
          <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
            Self Projects
          </h2>
          <div className="mt-3 space-y-3.5">
            {selfProjects.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-body-sm font-semibold text-black">{proj.title}</h3>
                  <span className="type-caption-md text-[var(--ps-mute-light)]">
                    {proj.date}
                  </span>
                </div>
                <ul className="mt-1 space-y-1">
                  {proj.bullets.map((b) => (
                    <li key={b} className="type-caption-md text-[var(--ps-body-light)]">
                      • {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Coursework Projects */}
        <section className="mt-6">
          <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
            Coursework Projects
          </h2>
          <div className="mt-3 space-y-3">
            {courseworkProjects.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-body-sm font-semibold text-black">{proj.title}</h3>
                  <span className="type-caption-md text-[var(--ps-mute-light)]">
                    {proj.date}
                  </span>
                </div>
                <ul className="mt-1 space-y-1">
                  {proj.bullets.map((b) => (
                    <li key={b} className="type-caption-md text-[var(--ps-body-light)]">
                      • {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills & Coursework */}
        <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-2">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id} className="type-caption-md text-[var(--ps-body-light)]">
                  <span className="font-semibold text-black">{group.title}:</span>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
              Achievements &amp; Online Courses
            </h2>
            <ul className="mt-3 space-y-1.5">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.id} className="type-caption-md text-[var(--ps-body-light)]">
                  • <span className="font-semibold text-black">{a.title}</span> — {a.tier}
                </li>
              ))}
              {ONLINE_COURSES.map((c) => (
                <li key={c} className="type-caption-md text-[var(--ps-body-light)]">
                  • {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Relevant Coursework */}
        <section className="mt-6">
          <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
            Relevant Coursework
          </h2>
          <div className="mt-3 space-y-1.5">
            {RELEVANT_COURSEWORK.map((cw) => (
              <p key={cw.id} className="type-caption-md text-[var(--ps-body-light)]">
                <span className="font-semibold text-black">{cw.degree}:</span>{" "}
                {cw.courses.join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Teaching & Leadership */}
        <section className="mt-6">
          <h2 className="type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black">
            Teaching &amp; Positions of Responsibility
          </h2>
          <div className="mt-3 space-y-1.5">
            {TEACHING_AND_LEADERSHIP.map((exp) => (
              <div
                key={exp.id}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <p className="type-caption-md text-[var(--ps-body-light)]">
                  <span className="font-semibold text-black">{exp.role}</span> ·{" "}
                  {exp.organization}
                  {exp.details ? ` (${exp.details.join(", ")})` : ""}
                </p>
                <span className="type-caption-md shrink-0 text-[var(--ps-mute-light)]">
                  {exp.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
