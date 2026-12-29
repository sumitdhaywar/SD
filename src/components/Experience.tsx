import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { EXPERIENCE_CONTENT, StatItem } from '../data/content';
import { Reveal, EDITORIAL_EASE } from './Reveal';
import { SectionHeading } from './SectionHeading';

function AnimatedStat({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion ? stat.value : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(stat.value);
      return;
    }
    if (!isInView) return;

    const controls = animate(0, stat.value, {
      duration: 1.15,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, stat.value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {stat.suffix}
    </span>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="hairline-t py-20 md:py-28 lg:py-32"
    >
      <div className="container-editorial">
        <SectionHeading
          index={EXPERIENCE_CONTENT.index}
          label={EXPERIENCE_CONTENT.label}
          heading={EXPERIENCE_CONTENT.heading}
          description={EXPERIENCE_CONTENT.description}
          headingId="experience-heading"
        />

        {/* Vertical timeline */}
        <div className="mt-12 md:mt-16">
          <ol className="relative border-l border-line-strong">
            {EXPERIENCE_CONTENT.timeline.map((entry, idx) => (
              <li key={entry.id} className="relative list-none pb-12 pl-8 last:pb-2 sm:pl-12">
                <Reveal delay={idx * 0.06}>
                  <span
                    className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] border border-accent bg-bg"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-3 border-b border-line pb-10 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <p className="micro-label text-accent">{entry.period}</p>
                      <span className="mt-2 inline-block border border-line px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                        {entry.tag}
                      </span>
                    </div>

                    <div className="lg:col-span-9">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-[1.75rem]">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-fg-subtle">
                        {entry.subtitle}
                      </p>
                      <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-fg-muted sm:text-base">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Stats strip with animated counters */}
        <Reveal className="mt-14 md:mt-20">
          <dl className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
            {EXPERIENCE_CONTENT.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between border-b border-r border-line bg-bg-elevated/60 p-6 sm:p-8"
              >
                <dd className="font-display text-4xl font-extrabold tracking-[-0.04em] text-fg sm:text-5xl">
                  <AnimatedStat stat={stat} />
                </dd>
                <dt className="mt-4">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                    {stat.label}
                  </span>
                  <span className="mt-1 block text-xs text-fg-subtle">{stat.detail}</span>
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
