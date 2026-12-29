import { SKILLS_CONTENT } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="hairline-t py-20 md:py-28 lg:py-32"
    >
      <div className="container-editorial">
        <SectionHeading
          index={SKILLS_CONTENT.index}
          label={SKILLS_CONTENT.label}
          heading={SKILLS_CONTENT.heading}
          description={SKILLS_CONTENT.description}
          headingId="skills-heading"
        />

        <div className="mt-12 grid grid-cols-1 border-l border-t border-line md:mt-16 md:grid-cols-2">
          {SKILLS_CONTENT.groups.map((group, idx) => (
            <Reveal
              key={group.title}
              delay={idx * 0.06}
              className="flex flex-col justify-between border-b border-r border-line bg-bg p-7 transition-colors duration-300 hover:bg-bg-elevated sm:p-9"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="micro-label text-accent">{group.index}</span>
                  <span className="micro-label">
                    {String(group.skills.length).padStart(2, '0')} items
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-[1.75rem]">
                  {group.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-fg-muted">
                  {group.description}
                </p>
              </div>

              <ul className="mt-8 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border border-line-strong bg-bg-elevated px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-fg"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
