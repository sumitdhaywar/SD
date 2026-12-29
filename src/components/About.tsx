import { ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="hairline-t py-20 md:py-28 lg:py-32"
    >
      <div className="container-editorial">
        <SectionHeading
          index={ABOUT_CONTENT.index}
          label={ABOUT_CONTENT.label}
          heading={ABOUT_CONTENT.heading}
          description={ABOUT_CONTENT.description}
          headingId="about-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Narrative copy */}
          <Reveal className="space-y-6 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-lg leading-[1.7] text-fg sm:text-[1.2rem]'
                    : 'text-base leading-[1.75] text-fg-muted'
                }
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-7">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 text-xs font-medium uppercase tracking-[0.18em] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                {ABOUT_CONTENT.ctaLabel}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="inline-flex items-center gap-2.5 text-xs text-fg-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-status-ok" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>
            </div>
          </Reveal>

          {/* 2x2 Highlights grid */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <dl className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between border-b border-r border-line bg-bg-elevated/60 p-6 transition-colors duration-300 hover:bg-bg-elevated"
                >
                  <dt className="micro-label">{item.label}</dt>
                  <dd className="mt-5 font-display text-lg font-semibold leading-snug tracking-tight text-fg">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
