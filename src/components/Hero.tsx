import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/content';

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  const socials = [
    { label: 'GitHub', href: profile.github, icon: Github, show: !!profile.github },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, show: !!profile.linkedin },
    { label: 'Email', href: profile.email ? `mailto:${profile.email}` : '#contact', icon: Mail, show: true },
  ].filter((s) => s.show);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      const el = document.getElementById(href.slice(1));
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', href);
    }
  };

  return (
    <section id="top" className="relative min-h-[100svh] flex items-end overflow-hidden pt-28 pb-10 sm:pb-14">
      {/* Subtle background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 h-[55vh] w-[45vw] max-w-[720px] bg-[var(--bg-muted)] opacity-60" />
        <div className="absolute top-[18%] right-[8%] h-[320px] w-[320px] rounded-full border border-[var(--line)] opacity-70" />
      </div>

      <div className="section-wrap relative w-full">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:items-end">
          <div className="max-w-[820px]">
            <motion.p className="eyebrow" {...reveal(0.12)}>
              <span className="text-[var(--fg-subtle)] mr-1">Based in</span>
              <span className="text-[var(--fg-muted)] normal-case tracking-normal font-sans text-[13px] font-normal ml-1">{profile.location}</span>
            </motion.p>

            <div className="mt-8 sm:mt-10">
              <motion.p
                className="font-sans text-[14px] sm:text-[15px] font-medium text-[var(--fg-muted)] mb-4 tracking-[0.01em]"
                {...reveal(0.22)}
              >
                Hello, I&apos;m
              </motion.p>
              <motion.h1
                className="font-display text-[clamp(2.8rem,7.5vw,6.2rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-[var(--fg)]"
                {...reveal(0.3)}
              >
                {profile.firstName}
                <br />
                <span className="text-[var(--accent)]">{profile.lastName}.</span>
              </motion.h1>
            </div>

            <motion.div className="mt-8 sm:mt-10 max-w-[560px]" {...reveal(0.44)}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)] mb-4">
                {profile.title}
              </p>
              <p className="text-[16px] sm:text-[17px] leading-[1.85] text-[var(--fg-muted)]">
                I&apos;m a diploma student in AI &amp; Machine Learning at CSMSS College of Polytechnic,
                building practical skills in Python, data analysis, and problem-solving through real projects.
              </p>
            </motion.div>

            <motion.div className="mt-10 flex flex-wrap items-center gap-4" {...reveal(0.56)}>
              <a href="#projects" onClick={handleNav} className="btn-primary">
                <span>View my work</span>
                <ArrowDown size={15} />
              </a>
              <a href="#contact" onClick={handleNav} className="btn-outline">
                <span>Get in touch</span>
                <ArrowUpRight size={15} />
              </a>
            </motion.div>

            <motion.div className="mt-10 flex items-center gap-5" {...reveal(0.66)}>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-subtle)]">Find me</span>
              <span className="h-px w-8 bg-[var(--line-strong)]" />
              <div className="flex items-center gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  const external = s.href.startsWith('http');
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      onClick={s.href.startsWith('#') ? handleNav : undefined}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:-translate-y-0.5"
                      aria-label={s.label}
                      title={s.label}
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Identity panel */}
          <motion.div
            className="relative lg:justify-self-end w-full max-w-[460px]"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
          >
            <div className="relative aspect-[4/5] w-full border border-[var(--line)] bg-[var(--bg-elevated)] overflow-hidden">
              <div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                    Portfolio / 2026
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <span className="text-[11px] font-medium tracking-[0.02em] text-[var(--fg-subtle)]">Open to opportunities</span>
                  </div>
                </div>

                <div className="py-8">
                  <p className="font-display text-[clamp(4.5rem,9vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-[var(--fg)]">
                    {profile.firstName.charAt(0)}
                    <span className="text-[var(--accent)]">{profile.lastName.charAt(0)}</span>
                  </p>
                  <div className="mt-8 h-px w-full bg-[var(--line)]" />
                  <div className="mt-6 flex items-end justify-between gap-6">
                    <div>
                      <p className="text-[13px] font-semibold text-[var(--fg)]">{profile.name}</p>
                      <p className="mt-1 text-[12px] text-[var(--fg-muted)]">AI &amp; Machine Learning Student</p>
                    </div>
                    <p className="text-[11px] font-medium tracking-[0.04em] text-[var(--fg-subtle)]">CSMSS Polytechnic</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                  <span className="text-[11px] font-medium tracking-[0.04em] text-[var(--fg-subtle)]">Chhatrapati Sambhajinagar, IN</span>
                  <span className="text-[11px] font-medium tracking-[0.04em] text-[var(--fg-subtle)]">AIML Diploma</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="mt-14 sm:mt-16 flex items-end justify-between gap-6 border-t border-[var(--line)] pt-6"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          <div className="flex items-center gap-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-subtle)]">Scroll</span>
            <motion.span
              className="inline-flex h-10 w-px bg-[var(--accent)] origin-top"
              animate={reduce ? {} : { scaleY: [0, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--fg-subtle)] hidden sm:block">
            Python / Data / Machine Learning
          </p>
          <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--fg-subtle)]">
            &copy; 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}
