"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FileText, Menu, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

const PRIMARY_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const SUB_NAV_LINKS = [
  { label: "Ion Trap Thesis", href: "#research" },
  { label: "Skyrmion Dynamics", href: "#research" },
  { label: "MLOps & AI", href: "#projects" },
  { label: "FPGA Hardware", href: "#projects" },
  { label: "Coursework", href: "#coursework" },
  { label: "Printable CV", href: "/resume" },
];

export function Navbar() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    const dialog = dialogRef.current;
    if (!scroller || !dialog) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      setDrawerOpen(false);
      return;
    }
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.99] }
    );

    observer.observe(sheet);
    return () => observer.disconnect();
  }, []);

  const handleDialogCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (event.nativeEvent instanceof Event && event.nativeEvent.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  };

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
      closeDrawer();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--ps-canvas-dark)] text-[var(--ps-on-dark)]">
      {/* Primary Nav (48px) */}
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4 md:px-8">
        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={openDrawer}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Brand Monogram */}
        <Link
          href="#top"
          className="inline-flex items-center gap-2.5 text-white no-underline"
          aria-label="Souvik Sarkar home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="6" fill="#0070d1" />
            <path
              d="M8.5 18.5C8.5 19.6 9.5 20.5 11.2 20.5C13 20.5 14 19.6 14 18.2C14 16.9 13 16.3 11.1 15.8L10.3 15.6C8.8 15.2 7.8 14.4 7.8 12.8C7.8 11.1 9.2 10 11.2 10C13.2 10 14.5 11 14.6 12.6M15.4 18.5C15.4 19.6 16.4 20.5 18.1 20.5C19.9 20.5 20.9 19.6 20.9 18.2C20.9 16.9 19.9 16.3 18 15.8L17.2 15.6C15.7 15.2 14.7 14.4 14.7 12.8C14.7 11.1 16.1 10 18.1 10C20.1 10 21.4 11 21.5 12.6"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="type-heading-md hidden tracking-tight text-white sm:inline">
            {PROFILE.name}
          </span>
        </Link>

        {/* Desktop Centered Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {PRIMARY_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-[15px] font-medium tracking-[0.3px] text-white/90 transition-colors hover:text-[var(--ps-link-dark)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Cluster */}
        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (souvikiitk)"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/85 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (souvik-sarkar1)"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/85 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <Link
            href="/resume"
            className="ml-1 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--ps-primary)] px-4 py-1.5 text-[14px] font-bold tracking-[0.324px] text-white transition-colors hover:bg-[var(--ps-primary-pressed)]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </Link>
        </div>
      </div>

      {/* Secondary Sub-Nav (40px) */}
      <div className="border-t border-b border-[var(--ps-hairline-dark)] bg-[var(--ps-canvas-dark)]">
        <nav
          aria-label="Section shortcuts"
          className="mx-auto flex h-10 max-w-[1440px] items-center gap-6 overflow-x-auto px-4 md:justify-center md:px-8"
        >
          {SUB_NAV_LINKS.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.label}
                href={item.href}
                className="type-caption-md shrink-0 whitespace-nowrap text-[var(--ps-link-dark)] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="type-caption-md shrink-0 whitespace-nowrap text-[var(--ps-body-dark)] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            )
          )}
        </nav>
      </div>

      {/* Mobile Native Swipeable <dialog> Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation drawer"
        className="ps-drawer md:hidden"
        onCancel={handleDialogCancel}
        onClick={handleDialogClick}
      >
        <div ref={scrollerRef} className="ps-drawer-scroller">
          <nav ref={sheetRef} className="ps-drawer-sheet p-6">
            <div className="flex items-center justify-between border-b border-[var(--ps-hairline-dark)] pb-4">
              <span className="type-heading-md text-white">{PROFILE.name}</span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flex flex-col justify-between">
              <ul className="space-y-2">
                {PRIMARY_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeDrawer}
                      className="type-heading-lg flex min-h-12 items-center rounded-[8px] px-3 text-white active:bg-white/10"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-4">
                  <Link
                    href="/resume"
                    onClick={closeDrawer}
                    className="ps-btn-primary w-full"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Printable Resume / CV</span>
                  </Link>
                </li>
              </ul>
              <div className="mt-8 border-t border-[var(--ps-hairline-dark)] pt-4">
                <p className="type-caption-md text-[var(--ps-mute-dark)]">
                  {PROFILE.tagline}
                </p>
              </div>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
