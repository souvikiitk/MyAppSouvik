import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-[var(--ps-primary)] px-6 py-12 text-white md:px-12">
      <div className="ps-container">
        <div className="grid grid-cols-1 gap-10 border-b border-white/25 pb-10 md:grid-cols-12">
          {/* Top-Left Brand Lockup */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <svg
                width="36"
                height="36"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <rect width="28" height="28" rx="6" fill="#ffffff" />
                <path
                  d="M8.5 18.5C8.5 19.6 9.5 20.5 11.2 20.5C13 20.5 14 19.6 14 18.2C14 16.9 13 16.3 11.1 15.8L10.3 15.6C8.8 15.2 7.8 14.4 7.8 12.8C7.8 11.1 9.2 10 11.2 10C13.2 10 14.5 11 14.6 12.6M15.4 18.5C15.4 19.6 16.4 20.5 18.1 20.5C19.9 20.5 20.9 19.6 20.9 18.2C20.9 16.9 19.9 16.3 18 15.8L17.2 15.6C15.7 15.2 14.7 14.4 14.7 12.8C14.7 11.1 16.1 10 18.1 10C20.1 10 21.4 11 21.5 12.6"
                  stroke="#0070d1"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span className="type-heading-xl text-white">{PROFILE.name}</span>
            </div>
            <p className="type-body-sm mt-4 max-w-[380px] text-white/85">
              {PROFILE.tagline} — IIT Kanpur.
            </p>
          </div>

          {/* Multi-Column Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="type-heading-md text-white">Chapters</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href="#about" className="type-caption-md text-white/85 hover:text-white">
                    About &amp; Education
                  </a>
                </li>
                <li>
                  <a href="#projects" className="type-caption-md text-white/85 hover:text-white">
                    Projects Rail
                  </a>
                </li>
                <li>
                  <a href="#research" className="type-caption-md text-white/85 hover:text-white">
                    Research &amp; Qulabs
                  </a>
                </li>
                <li>
                  <a href="#skills" className="type-caption-md text-white/85 hover:text-white">
                    Skills &amp; Coursework
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="type-heading-md text-white">Profiles</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-caption-md inline-flex items-center gap-1.5 text-white/85 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-caption-md inline-flex items-center gap-1.5 text-white/85 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.emails[0].value}`}
                    className="type-caption-md inline-flex items-center gap-1.5 text-white/85 hover:text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="type-heading-md text-white">Document</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/resume"
                    className="type-caption-md inline-flex items-center gap-1.5 text-white/95 underline-offset-4 hover:underline"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Printable Resume / CV</span>
                  </Link>
                </li>
                <li>
                  <a href="#contact" className="type-caption-md text-white/85 hover:text-white">
                    Contact Form
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="type-caption-sm text-white/80">
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js &amp; PlayStation Design Tokens.
          </p>
          <p className="type-caption-sm text-white/80">
            {PROFILE.emails[0].value} · {PROFILE.emails[1].value}
          </p>
        </div>
      </div>
    </footer>
  );
}
