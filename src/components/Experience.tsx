import { GraduationCap, Briefcase, Milestone } from 'lucide-react';
import { timeline, stats } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

function StatNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    let frame = 0;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduce]);

  return <span ref={ref}>{n}{suffix}</span>;
}

const typeIcon = {
  education: GraduationCap,
  experience: Briefcase,
  milestone: Milestone,
};

export function Experience() {
  const education = timeline.filter((t) => t.type === 'education');
  const milestones = timeline.filter((t) => t.type !== 'education');

  return (
    <section id="experience" className="section-pad border-t border-[var(--line)] bg-[var(--bg-elevated)]" aria-labelledby="education-heading">
      <div className="section-wrap">
        <SectionHeading
          index="04"
          label="Education"
          title="Education & learning."
          description="My academic foundation and the practical learning I'm building alongside it."
        />

        {/* Stats */}
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)] mb-14 sm:mb-16">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[var(--bg)] p-6 sm:p-8">
                <p className="font-display text-[2.2rem] sm:text-[2.8rem] font-bold leading-none tracking-[-0.03em] text-[var(--fg)]">
                  <StatNumber value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-[13px] font-semibold text-[var(--fg)]">{stat.label}</p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--fg-subtle)]">{stat.note}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Education */}
          <div>
            <Reveal>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-subtle)] mb-6 flex items-center gap-3">
                <span className="h-px w-5 bg-[var(--accent)]" />
                Education
              </p>
            </Reveal>
            <div className="space-y-0">
              {education.map((item, i) => {
                const Icon = typeIcon[item.type];
                return (
                  <Reveal key={item.title} delay={i * 0.06}>
                    <div className="border-t border-[var(--line)] py-7">
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--accent)] flex-shrink-0">
                          <Icon size={17} strokeWidth={1.6} />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">{item.period}</span>
                          </div>
                          <h3 className="text-[1.15rem] sm:text-[1.3rem] font-display font-bold tracking-[-0.02em] text-[var(--fg)] leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] text-[var(--fg-muted)]">
                            {item.organisation}
                            {item.location && <span className="text-[var(--fg-subtle)]"> · {item.location}</span>}
                          </p>
                          <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.8] text-[var(--fg-muted)] max-w-[620px]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Experience / milestones */}
          <div id="work">
            <Reveal>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-subtle)] mb-6 flex items-center gap-3">
                <span className="h-px w-5 bg-[var(--accent)]" />
                Experience &amp; milestones
              </p>
            </Reveal>

            <div className="space-y-0">
              {milestones.map((item, i) => {
                const Icon = typeIcon[item.type];
                return (
                  <Reveal key={item.title} delay={i * 0.06}>
                    <div className="border-t border-[var(--line)] py-7">
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--accent)] flex-shrink-0">
                          <Icon size={17} strokeWidth={1.6} />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">{item.period}</span>
                            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--fg-subtle)]">{item.type}</span>
                          </div>
                          <h3 className="text-[1.1rem] sm:text-[1.2rem] font-display font-bold tracking-[-0.02em] text-[var(--fg)] leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] text-[var(--fg-muted)]">{item.organisation}</p>
                          <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.8] text-[var(--fg-muted)] max-w-[620px]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              <Reveal delay={0.12}>
                <div className="border-t border-[var(--line)] py-7">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] bg-[var(--bg-elevated)] text-[var(--fg-subtle)] flex-shrink-0">
                      <Briefcase size={17} strokeWidth={1.6} />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-subtle)] mb-2">Professional experience</p>
                      <h3 className="text-[1.05rem] font-display font-semibold tracking-[-0.01em] text-[var(--fg)]">No professional experience yet</h3>
                      <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.8] text-[var(--fg-muted)] max-w-[560px]">
                        I&apos;m currently focused on building my fundamentals and project experience. I&apos;m open to internships and entry-level opportunities where I can learn and contribute.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
