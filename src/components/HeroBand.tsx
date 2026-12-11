import Link from "next/link";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

export function HeroBand() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="ps-band bg-[var(--ps-canvas-dark)] text-[var(--ps-on-dark)]"
    >
      <div className="ps-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column (~520px target width) */}
        <div className="max-w-[520px] lg:col-span-5">
          <span className="inline-flex items-center rounded-full bg-[var(--ps-primary)] px-3 py-1 text-[12px] font-medium text-white">
            IIT Kanpur · MS(R) Photonics
          </span>

          <h1 id="hero-heading" className="type-display-xl mt-5 text-white">
            {PROFILE.name}
          </h1>

          <p className="type-heading-lg mt-3 text-white/90">{PROFILE.tagline}</p>

          <p className="type-body-md mt-5 text-[var(--ps-body-dark)]">
            {PROFILE.heroIntro}
          </p>

          {/* Primary & Secondary Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="ps-btn-primary">
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="ps-btn-secondary-dark">
              <span>Contact Me</span>
            </a>
          </div>

          {/* Inline Profile Links */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--ps-hairline-dark)] pt-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-caption-md inline-flex min-h-11 items-center gap-2 text-[var(--ps-link-dark)] hover:underline"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>github.com/{PROFILE.githubHandle}</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-caption-md inline-flex min-h-11 items-center gap-2 text-[var(--ps-link-dark)] hover:underline"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>{PROFILE.linkedinHandle}</span>
            </a>
            <a
              href={`mailto:${PROFILE.emails[0].value}`}
              className="type-caption-md inline-flex min-h-11 items-center gap-2 text-[var(--ps-link-dark)] hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.emails[0].value}</span>
            </a>
            <Link
              href="/resume"
              className="type-caption-md inline-flex min-h-11 items-center gap-2 text-white/90 hover:text-[var(--ps-link-dark)]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Save Resume PDF</span>
            </Link>
          </div>
        </div>

        {/* Right Hero Studio Hardware Visual (60–90% chapter visual presence) */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[8px] border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-elevated)]">
            <img
              src="/images/hero-ion-trap.jpg"
              alt="Precision optical quantum ion-trap setup with blue coherent laser beams and FPGA control electronics"
              width={1280}
              height={720}
              fetchPriority="high"
              className="aspect-video w-full object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-[var(--ps-hairline-dark)] pt-4">
            <div>
              <p className="type-caption-sm text-[var(--ps-mute-dark)]">Research Focus</p>
              <p className="type-body-sm mt-1 text-white">Ion-Trap Gate Fidelity</p>
            </div>
            <div>
              <p className="type-caption-sm text-[var(--ps-mute-dark)]">Academic Standing</p>
              <p className="type-body-sm mt-1 text-white">8.77 CGPA · IIT Kanpur</p>
            </div>
            <div>
              <p className="type-caption-sm text-[var(--ps-mute-dark)]">Engineering Track</p>
              <p className="type-body-sm mt-1 text-white">MLOps · AI Agents · FPGA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
