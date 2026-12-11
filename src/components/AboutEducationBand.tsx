"use client";

import { useState } from "react";
import { ChevronDown, GraduationCap } from "lucide-react";
import { EDUCATION, PROFILE, RELEVANT_COURSEWORK } from "@/data/portfolio";

export function AboutEducationBand() {
  const higherEd = EDUCATION.filter((entry) => entry.tier === "higher");
  const schoolEd = EDUCATION.filter((entry) => entry.tier === "school");
  const [selectedId, setSelectedId] = useState<string>(higherEd[0].id);

  const selectedEducation =
    higherEd.find((entry) => entry.id === selectedId) ?? higherEd[0];

  const matchingCoursework = RELEVANT_COURSEWORK.find(
    (group) => group.degree === selectedEducation.courseworkGroup
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="ps-band ps-reveal bg-[var(--ps-canvas-light)] text-[var(--ps-ink)]"
    >
      <div className="ps-container">
        {/* Editorial Bio Row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="type-caption-sm uppercase tracking-[0.6px] text-[var(--ps-primary)]">
              About &amp; Academic Pedigree
            </p>
            <h2 id="about-heading" className="type-display-lg mt-3 text-black">
              Physics rigor meets deployed machine intelligence
            </h2>
          </div>
          <div className="max-w-[680px] space-y-4 lg:col-span-7">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="type-body-md text-[var(--ps-body-light)]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* PlayStation Hardware-Showcase Style Academic Selector */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
            <h3 className="type-heading-xl text-black">Education Timeline</h3>
            <p className="type-caption-md text-[var(--ps-mute-light)]">
              Select an academic chapter to inspect coursework and focus
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Academic degrees"
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {higherEd.map((entry) => {
              const isSelected = entry.id === selectedId;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`edu-panel-${entry.id}`}
                  id={`edu-tab-${entry.id}`}
                  onClick={() => setSelectedId(entry.id)}
                  className={`ps-card-interactive flex flex-col justify-between rounded-[8px] bg-[var(--ps-surface-card)] p-6 text-left transition-colors ${
                    isSelected
                      ? "border-2 border-[var(--ps-primary)]"
                      : "border border-[var(--ps-hairline-light)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[12px] font-medium ${
                          isSelected
                            ? "bg-[var(--ps-primary)] text-white"
                            : "bg-white text-[var(--ps-ink)]"
                        }`}
                      >
                        {entry.years}
                      </span>
                      <span className="type-heading-md text-[var(--ps-primary-pressed)]">
                        {entry.score}
                      </span>
                    </div>
                    <h4 className="type-heading-lg mt-4 text-black">{entry.degree}</h4>
                    <p className="type-body-sm mt-1 text-[var(--ps-body-light)]">
                      {entry.institute}
                    </p>
                  </div>
                  <p className="type-caption-md mt-4 text-[var(--ps-link-light)]">
                    {isSelected ? "Active chapter" : "Inspect coursework →"}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Degree Detail Panel */}
          <div
            role="tabpanel"
            id={`edu-panel-${selectedEducation.id}`}
            aria-labelledby={`edu-tab-${selectedEducation.id}`}
            className="mt-6 rounded-[8px] border border-[var(--ps-hairline-light)] bg-[var(--ps-surface-card)] p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 text-[var(--ps-primary)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span className="type-caption-md font-medium">
                    {selectedEducation.years} · {selectedEducation.score}
                  </span>
                </div>
                <h4 className="type-heading-xl mt-2 text-black">
                  {selectedEducation.degree}
                </h4>
                <p className="type-body-md mt-2 text-[var(--ps-body-light)]">
                  {selectedEducation.summary}
                </p>
              </div>
              {matchingCoursework ? (
                <div className="lg:col-span-7">
                  <p className="type-heading-md text-black">
                    Relevant {matchingCoursework.degree} Coursework
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {matchingCoursework.courses.map((course) => (
                      <span
                        key={course}
                        className="type-caption-md rounded-full border border-[var(--ps-ash-light)] bg-white px-4 py-1.5 text-black"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Foundational Schooling Disclosure */}
          <details className="ps-details mt-6 rounded-[8px] border border-[var(--ps-hairline-light)] bg-white px-6 py-2">
            <summary className="type-body-sm font-medium text-black">
              <ChevronDown className="ps-chevron h-4 w-4 text-[var(--ps-primary)]" aria-hidden="true" />
              <span>Secondary &amp; Higher Secondary Education (WBCHSE &amp; WBBSE)</span>
            </summary>
            <div className="grid grid-cols-1 gap-4 pb-4 pt-2 md:grid-cols-2">
              {schoolEd.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[8px] bg-[var(--ps-surface-card)] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="type-heading-md text-black">{item.degree}</p>
                    <span className="type-caption-md font-semibold text-[var(--ps-primary-pressed)]">
                      {item.score}
                    </span>
                  </div>
                  <p className="type-caption-md mt-1 text-[var(--ps-body-light)]">
                    {item.institute} · {item.years}
                  </p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
