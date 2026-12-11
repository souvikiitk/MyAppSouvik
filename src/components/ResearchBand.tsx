import { Briefcase, Microscope } from "lucide-react";
import { FEATURED_RESEARCH, INTERNSHIP } from "@/data/portfolio";

export function ResearchBand() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="ps-band ps-reveal bg-[var(--ps-canvas-light)] text-[var(--ps-ink)]"
    >
      <div className="ps-container">
        <div className="max-w-[680px]">
          <p className="type-caption-sm uppercase tracking-[0.6px] text-[var(--ps-primary)]">
            Research &amp; Quantum Industry
          </p>
          <h2 id="research-heading" className="type-display-lg mt-2 text-black">
            Experimental Quantum Control &amp; Photonic Simulation
          </h2>
          <p className="type-body-md mt-3 text-[var(--ps-body-light)]">
            Bridging hardware-level laser stabilization for trapped-ion quantum processors with continuous-variable photonic and spintronic modeling.
          </p>
        </div>

        {/* Industry Internship Callout (feature-card on white with hairline border) */}
        <article className="mt-10 rounded-[8px] border border-[var(--ps-ash-light)]/60 bg-white p-6 md:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--ps-primary)] px-3 py-1 text-[12px] font-medium text-white">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Industry Internship</span>
              </div>
              <h3 className="type-heading-xl mt-3 text-black">{INTERNSHIP.company}</h3>
              <p className="type-body-strong mt-1 text-[var(--ps-primary-pressed)]">
                {INTERNSHIP.role}
              </p>
              <p className="type-caption-md mt-1 text-[var(--ps-mute-light)]">
                {INTERNSHIP.location} · {INTERNSHIP.period}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="space-y-2.5">
                {INTERNSHIP.bullets.map((bullet) => (
                  <li key={bullet} className="type-body-md text-[var(--ps-body-light)]">
                    • {bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {INTERNSHIP.tags.map((tag) => (
                  <span
                    key={tag}
                    className="type-caption-sm rounded-full bg-[var(--ps-surface-card)] px-3 py-1 text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Featured Research 2-Up Studio Showcase (product-card #f5f7fa) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_RESEARCH.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-[8px] border border-[var(--ps-hairline-light)] bg-[var(--ps-surface-card)]"
            >
              <div className="relative bg-white">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={960}
                  height={540}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--ps-primary)] px-3 py-1 text-[12px] font-medium text-white">
                  <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.badge}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="type-caption-md text-[var(--ps-mute-light)]">
                    {item.role} · {item.period}
                  </p>
                  <h3 className="type-heading-xl mt-2 text-black">{item.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="type-body-sm text-[var(--ps-body-light)]">
                        • {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-black/10 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="type-caption-sm rounded-full bg-white px-3 py-1 text-black"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
