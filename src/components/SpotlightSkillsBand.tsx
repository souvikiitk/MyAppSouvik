import { Award, BookOpen, ChevronDown, Cpu } from "lucide-react";
import {
  ACHIEVEMENTS,
  ONLINE_COURSES,
  RELEVANT_COURSEWORK,
  SKILL_GROUPS,
} from "@/data/portfolio";

export function SpotlightSkillsBand() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="ps-band ps-reveal ps-on-playstation-gradient text-[var(--ps-on-dark)]"
    >
      <div className="ps-container">
        {/* PS Plus-Inspired Achievements Spotlight Banner (exclusive gold bar accent) */}
        <div className="overflow-hidden rounded-[8px] border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-elevated)]">
          <div className="ps-plus-gold-bar h-1.5 w-full" aria-hidden="true" />
          <div className="p-6 md:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-[#ffce21]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                  <span className="type-caption-sm uppercase tracking-[0.6px]">
                    Recognitions &amp; Credentials
                  </span>
                </div>
                <h2 className="type-display-md mt-2 text-white">
                  Quantum Credentials &amp; Statistical Foundations
                </h2>
                <p className="type-body-sm mt-3 text-[var(--ps-body-dark)]">
                  Verified badges from IBM Quantum and Qiskit Summer School alongside quantitative econometrics and statistical ML training.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[8px] border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-card)] p-5"
                  >
                    <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-[#ffce21]">
                      {item.tier}
                    </span>
                    <h3 className="type-heading-md mt-3 text-white">{item.title}</h3>
                    <p className="type-caption-md mt-1.5 text-[var(--ps-body-dark)]">
                      {item.detail}
                    </p>
                  </div>
                ))}

                <div className="rounded-[8px] border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-card)] p-5 sm:col-span-2">
                  <p className="type-caption-sm uppercase tracking-[0.6px] text-[var(--ps-link-dark)]">
                    Online Courses
                  </p>
                  <ul className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
                    {ONLINE_COURSES.map((course) => (
                      <li key={course} className="type-body-sm text-white">
                        • {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Skills Matrix */}
        <div className="mt-16">
          <div className="max-w-[620px]">
            <p className="type-caption-sm uppercase tracking-[0.6px] text-[var(--ps-link-dark)]">
              Technical Capabilities
            </p>
            <h2 id="skills-heading" className="type-display-lg mt-2 text-white">
              Languages, Quantum Frameworks &amp; MLOps Stack
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-[8px] border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-card)] p-6"
              >
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-5 w-5 text-[var(--ps-primary)]" aria-hidden="true" />
                  <h3 className="type-heading-lg text-white">{group.title}</h3>
                </div>
                <p className="type-caption-md mt-1 text-[var(--ps-mute-dark)]">
                  {group.subtitle}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="type-button-md rounded-full border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-elevated)] px-4 py-2 text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Relevant Coursework Accordion */}
        <div id="coursework" className="mt-14">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[var(--ps-link-dark)]" aria-hidden="true" />
            <h3 className="type-heading-xl text-white">Relevant Academic Coursework</h3>
          </div>

          <div className="mt-5 space-y-3">
            {RELEVANT_COURSEWORK.map((group, idx) => (
              <details
                key={group.id}
                open={idx === 0}
                className="ps-details rounded-[8px] border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-card)] px-6 py-2"
              >
                <summary className="type-heading-md text-white">
                  <ChevronDown
                    className="ps-chevron h-4 w-4 text-[var(--ps-link-dark)]"
                    aria-hidden="true"
                  />
                  <span>
                    {group.degree} — {group.institute} ({group.courses.length} courses)
                  </span>
                </summary>
                <div className="flex flex-wrap gap-2 pb-5 pt-2">
                  {group.courses.map((course) => (
                    <span
                      key={course}
                      className="type-caption-md rounded-full border border-[var(--ps-hairline-dark)] bg-[var(--ps-surface-dark-elevated)] px-3.5 py-1.5 text-[var(--ps-on-dark-mute)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
