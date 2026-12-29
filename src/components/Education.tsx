import { MapPin } from 'lucide-react';
import { EDUCATION_CONTENT } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="hairline-t py-20 md:py-28 lg:py-32"
    >
      <div className="container-editorial">
        <SectionHeading
          index={EDUCATION_CONTENT.index}
          label={EDUCATION_CONTENT.label}
          heading={EDUCATION_CONTENT.heading}
          description={EDUCATION_CONTENT.description}
          headingId="education-heading"
        />

        <div className="mt-12 space-y-6 md:mt-16">
          {EDUCATION_CONTENT.items.map((item) => (
            <Reveal
              key={item.degree}
              className="grid grid-cols-1 border border-line bg-bg-elevated/60 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between border-b border-line p-7 sm:p-9 lg:col-span-4 lg:border-b-0 lg:border-r">
                <div>
                  <span className="micro-label text-accent">{item.period}</span>
                  <p className="mt-4 font-display text-3xl font-bold tracking-tightest text-fg">
                    {item.yearLabel}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-fg-subtle">
                    {item.status}
                  </p>
                </div>

                <div className="mt-8 flex items-start gap-2.5 text-sm text-fg-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-8">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-accent">
                    {item.institution}
                  </p>
                  <p className="mt-5 max-w-2xl text-sm leading-[1.75] text-fg-muted sm:text-base">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <p className="micro-label mb-3">Core focus areas</p>
                  <ul className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <li
                        key={course}
                        className="border border-line-strong bg-bg px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-fg-muted"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
