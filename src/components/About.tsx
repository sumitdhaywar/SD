import { ArrowUpRight } from 'lucide-react';
import { about, profile } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="section-pad border-t border-[var(--line)]" aria-labelledby="about-heading">
      <div className="section-wrap">
        <SectionHeading
          index="01"
          label="About"
          title="A little about me."
          description="The person behind the work - what I'm learning, what drives me, and where I'm headed."
        />

        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-24 items-start">
          {/* Left column - statement + visual */}
          <Reveal>
            <div className="relative">
              <div className="border border-[var(--line)] bg-[var(--bg-elevated)] p-8 sm:p-10 lg:p-12">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)] mb-8 flex items-center gap-3">
                  <span className="inline-block h-px w-6 bg-[var(--accent)]" />
                  My approach
                </p>
                <p className="font-display font-bold text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.2] tracking-[-0.03em] text-[var(--fg)]">
                  Learn the fundamentals.
                  <span className="block text-[var(--fg-muted)]">Build with curiosity.</span>
                  <span className="block text-[var(--accent)] italic">Grow with purpose.</span>
                </p>
                <div className="mt-10 pt-8 border-t border-[var(--line)] flex items-end justify-between gap-6">
                  <div>
                    <p className="font-display text-4xl sm:text-5xl text-[var(--fg)] tracking-[-0.02em]">
                      {profile.initials}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                      {profile.location.split(',')[0]}
                    </p>
                  </div>
                  <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full border border-[var(--accent-line)] flex items-center justify-center">
                    <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border border-[var(--line-strong)] flex items-center justify-center">
                      <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--accent)]">AIML</span>
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="absolute -bottom-3 -right-3 -z-10 h-full w-full border border-[var(--line)] hidden sm:block" />
            </div>
          </Reveal>

          {/* Right column - bio + details */}
          <div>
            <Reveal delay={0.1}>
              <p className="text-[17px] sm:text-[19px] leading-[1.9] text-[var(--fg)] mb-6">
                {about.intro}
              </p>
            </Reveal>
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.15 + i * 0.06}>
                  <p className="body-muted">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.35}>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0 border-t border-[var(--line)]">
                {about.highlights.map((item) => (
                  <div key={item.label} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">{item.label}</span>
                    <span className="text-[14px] text-[var(--fg)] text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.42}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[14px] text-[var(--fg)] border-b border-[var(--accent-line)] pb-1 transition-colors duration-300 hover:text-[var(--accent)]"
                >
                  <span>See my GitHub</span>
                  <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <span className="font-mono text-[11px] text-[var(--fg-subtle)] tracking-[0.04em]">
                  {profile.availability}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
