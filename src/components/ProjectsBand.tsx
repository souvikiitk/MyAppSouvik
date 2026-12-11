"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, Rows3 } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectEntry } from "@/data/portfolio";
import { CourseworkSvgArt } from "./CourseworkSvgArt";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "MLOps & AI", "Quantum & FPGA", "Coursework"];

function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <article className="ps-card-interactive flex h-full flex-col overflow-hidden rounded-[8px] border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-card)] text-white">
      {/* 16:9 Key Art Header */}
      <div className="relative overflow-hidden bg-[var(--ps-surface-dark-elevated)]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            width={640}
            height={360}
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
        ) : project.svgKind ? (
          <CourseworkSvgArt kind={project.svgKind} />
        ) : null}
        <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-[var(--ps-primary)] px-2.5 py-1 text-[12px] font-medium text-white">
          {project.badge}
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="type-caption-md text-[var(--ps-mute-dark)]">{project.date}</p>
          <h3 className="type-heading-lg mt-1.5 text-white">{project.title}</h3>
          <ul className="mt-3 space-y-2">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="type-body-sm text-[var(--ps-body-dark)]">
                • {bullet}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-[var(--ps-hairline-dark)]">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="type-caption-sm rounded-full border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-elevated)] px-2.5 py-0.5 text-[var(--ps-on-dark-mute)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-caption-md mt-4 inline-flex min-h-11 items-center gap-1.5 font-medium text-[var(--ps-link-dark)] hover:underline"
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsBand() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<"rail" | "grid">("rail");
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  const trackRef = useRef<HTMLDivElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const settledIndexRef = useRef(0);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategories.includes(activeFilter));

  const getSlideElements = useCallback(() => {
    const track = trackRef.current;
    if (!track) return [];
    return Array.from(track.children) as HTMLElement[];
  }, []);

  const findNearestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = getSlideElements();
    if (slides.length === 0) return 0;

    let nearest = 0;
    let smallestDistance = Infinity;
    for (let i = 0; i < slides.length; i += 1) {
      const distance = Math.abs(slides[i].offsetLeft - track.scrollLeft);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        nearest = i;
      }
    }
    return nearest;
  }, [getSlideElements]);

  const scrollToSlide = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      const slides = getSlideElements();
      if (!track || slides.length === 0) return;

      const clamped = Math.max(0, Math.min(targetIndex, slides.length - 1));
      const slide = slides[clamped];
      if (!slide) return;

      setActiveIndex(clamped);
      track.scrollTo({
        left: slide.offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    },
    [getSlideElements]
  );

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    setActiveIndex(0);
    settledIndexRef.current = 0;
    setAnnouncement("");
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  };

  useEffect(() => {
    if (viewMode !== "rail") return;
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const handleSettled = () => {
      const idx = findNearestSlideIndex();
      setActiveIndex(idx);
      if (idx !== settledIndexRef.current) {
        settledIndexRef.current = idx;
        setAnnouncement(`Project ${idx + 1} of ${filteredProjects.length}`);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const idx = findNearestSlideIndex();
          setActiveIndex(idx);
        });
      }
      if (!("onscrollend" in window)) {
        if (settleTimer) clearTimeout(settleTimer);
        settleTimer = setTimeout(handleSettled, 150);
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", handleSettled, { passive: true });
    }

    return () => {
      track.removeEventListener("scroll", onScroll);
      if ("onscrollend" in window) {
        track.removeEventListener("scrollend", handleSettled);
      }
      if (rafId) cancelAnimationFrame(rafId);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, [filteredProjects.length, findNearestSlideIndex, viewMode]);

  const handlePrev = () => {
    const nextIdx = activeIndex <= 0 ? filteredProjects.length - 1 : activeIndex - 1;
    scrollToSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = activeIndex >= filteredProjects.length - 1 ? 0 : activeIndex + 1;
    scrollToSlide(nextIdx);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="ps-band ps-reveal bg-[var(--ps-canvas-dark)] text-[var(--ps-on-dark)]"
    >
      <div className="ps-container">
        {/* Header & Filter Strip */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="type-caption-sm uppercase tracking-[0.6px] text-[var(--ps-link-dark)]">
              Engineering &amp; Coursework Showcase
            </p>
            <h2 id="projects-heading" className="type-display-lg mt-2 text-white">
              Applied ML, MLOps &amp; Hardware Systems
            </h2>
            <p className="type-body-md mt-3 max-w-[640px] text-[var(--ps-body-dark)]">
              Five end-to-end production &amp; hardware projects alongside four graduate coursework implementations from IIT Kanpur.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === "rail" ? "grid" : "rail"))}
            className="ps-btn-secondary-dark self-start px-5 text-[14px]"
          >
            {viewMode === "rail" ? (
              <>
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                <span>View All ({filteredProjects.length}) Grid</span>
              </>
            ) : (
              <>
                <Rows3 className="h-4 w-4" aria-hidden="true" />
                <span>Carousel Rail View</span>
              </>
            )}
          </button>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by track"
          className="mt-8 flex flex-wrap gap-3"
        >
          {FILTERS.map((filter) => {
            const count =
              filter === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.filterCategories.includes(filter)).length;
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilterChange(filter)}
                className={`type-button-md inline-flex min-h-11 items-center rounded-full px-5 py-2 transition-colors ${
                  active
                    ? "bg-white text-black"
                    : "border border-[var(--ps-hairline-dark)] bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {filter} ({count})
              </button>
            );
          })}
        </div>

        {/* Rail Carousel OR Full Grid */}
        {viewMode === "rail" ? (
          <div
            className="relative mt-8"
            role="region"
            aria-roledescription="carousel"
            aria-label="Portfolio projects carousel"
          >
            {/* Carousel Paddles placed before track in DOM order */}
            <div className="mb-4 flex items-center justify-end gap-3">
              <button
                ref={prevButtonRef}
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/16 text-white transition-colors hover:bg-white/25"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                ref={nextButtonRef}
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/16 text-white transition-colors hover:bg-white/25"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scroll-Snap Track */}
            <div
              ref={trackRef}
              tabIndex={0}
              role="group"
              aria-label="Project slides"
              className="ps-carousel-track"
            >
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${filteredProjects.length}: ${project.title}`}
                  className="ps-carousel-slide"
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            {/* Visually Hidden Live Region */}
            <p className="visually-hidden" role="status" aria-live="polite">
              {announcement}
            </p>

            {/* Pagination Dots (active state changes width + color per WCAG 1.4.1) */}
            <nav
              aria-label="Choose a project slide"
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
            >
              {filteredProjects.map((project, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    aria-label={`Go to ${project.title}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => scrollToSlide(idx)}
                    className="inline-flex h-7 min-w-7 items-center justify-center px-1"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        isCurrent
                          ? "w-6 bg-white"
                          : "w-2 bg-[var(--ps-ash-dark)]"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
