import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS_CONTENT } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="hairline-t py-20 md:py-28 lg:py-32"
    >
      <div className="container-editorial">
        <SectionHeading
          index={PROJECTS_CONTENT.index}
          label={PROJECTS_CONTENT.label}
          heading={PROJECTS_CONTENT.heading}
          description={PROJECTS_CONTENT.description}
          headingId="projects-heading"
        />

        <div className="mt-4 divide-y divide-line md:mt-8">
          {PROJECTS_CONTENT.items.map((project, idx) => {
            const isActiveBuild = project.status === 'In progress';
            return (
              <Reveal key={project.id} delay={idx * 0.05}>
                <article className="group grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16">
                  {/* Cover art */}
                  <div
                    className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="relative overflow-hidden border border-line bg-bg-elevated">
                      <img
                        src={project.cover}
                        alt={project.coverAlt}
                        width={800}
                        height={500}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  {/* Project details */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="micro-label text-accent">{project.index}</span>
                          <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                          <span className="micro-label">{project.category}</span>
                        </div>

                        <span className="inline-flex items-center gap-2 border border-line px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-fg-muted">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActiveBuild ? 'bg-accent' : 'bg-status-ok'
                            }`}
                            aria-hidden="true"
                          />
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tightest text-fg sm:text-3xl lg:text-[2.15rem]">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-sm leading-[1.75] text-fg-muted sm:text-base">
                        {project.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-fg-muted">
                        {project.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 bg-accent"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
                      <ul className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="border border-line px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-fg-subtle"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-b border-line-strong pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-fg transition-colors hover:border-accent hover:text-accent"
                        aria-label={`${project.sourceLabel} for ${project.title} (opens in new tab)`}
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.sourceLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
