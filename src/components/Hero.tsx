import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_CONTENT, PROFILE, SITE_META, SOCIAL_LINKS } from '../data/content';
import { EDITORIAL_EASE } from './Reveal';

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24"
    >
      {/* Subtle blurred architectural rectangles behind the hero */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-28 h-80 w-72 bg-bg-muted opacity-55 blur-3xl" />
        <div className="absolute right-[8%] top-20 h-[26rem] w-[22rem] bg-bg-muted opacity-50 blur-3xl" />
        <div className="absolute bottom-16 left-[38%] h-56 w-96 bg-bg-muted opacity-35 blur-3xl" />
      </div>

      <div className="container-editorial flex flex-1 items-center py-12 md:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial intro column */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0.05)}
              className="mb-8 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-fg-subtle"
            >
              <span>{HERO_CONTENT.eyebrowPrefix}</span>
              <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
              <span className="text-fg-muted">{PROFILE.location}</span>
            </motion.div>

            <motion.p
              {...fadeUp(0.12)}
              className="mb-3 font-sans text-sm font-medium tracking-[0.04em] text-fg-muted sm:text-base"
            >
              {HERO_CONTENT.greeting}
            </motion.p>

            <motion.h1
              id="hero-heading"
              {...fadeUp(0.18)}
              className="font-display text-[clamp(3.35rem,9vw,6.8rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-fg"
            >
              <span className="block">{PROFILE.firstName}</span>
              <span className="block text-accent">
                {PROFILE.lastName}
                <span className="text-accent">.</span>
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.28)}
              className="mt-7 text-[11px] font-medium uppercase tracking-[0.24em] text-accent"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              {...fadeUp(0.34)}
              className="mt-4 max-w-xl text-base leading-[1.7] text-fg-muted sm:text-[17px]"
            >
              {HERO_CONTENT.intro}
            </motion.p>

            <motion.div {...fadeUp(0.42)} className="mt-9 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn-primary">
                {HERO_CONTENT.primaryCta}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-outline">
                {HERO_CONTENT.secondaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              {...fadeUp(0.5)}
              className="mt-10 flex flex-wrap items-center gap-5 border-t border-line pt-6"
            >
              <span className="micro-label">{HERO_CONTENT.findMeLabel}</span>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = socialIconMap[link.id];
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      aria-label={
                        link.external
                          ? `${link.label} (${link.handle}, opens in new tab)`
                          : `Email ${PROFILE.email}`
                      }
                      className="icon-square"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right bordered 4/5 identity panel */}
          <motion.div
            {...fadeUp(0.24)}
            className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[440px]"
          >
            <div className="relative flex aspect-[4/5] flex-col justify-between border border-line-strong bg-bg-elevated p-6 sm:p-8">
              {/* Top row */}
              <div className="flex items-center justify-between gap-3">
                <span className="micro-label text-fg-muted">{SITE_META.portfolioTag}</span>
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-status-ok"
                    aria-hidden="true"
                  />
                  {PROFILE.shortAvailability}
                </span>
              </div>

              {/* Center monogram */}
              <div className="flex flex-1 items-center justify-center py-6">
                <span
                  aria-hidden="true"
                  className="select-none font-display text-[clamp(6.5rem,18vw,10.5rem)] font-extrabold leading-none tracking-[-0.06em] text-fg"
                >
                  {PROFILE.initials[0]}
                  <span className="text-accent">{PROFILE.initials[1]}</span>
                </span>
              </div>

              {/* Metadata footer inside panel */}
              <div>
                <div className="hairline-t pt-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-bold tracking-tight text-fg">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-0.5 text-xs text-fg-muted">{PROFILE.role}</p>
                    </div>
                    <p className="text-right text-[10px] uppercase tracking-[0.16em] text-accent">
                      {PROFILE.institutionShort}
                    </p>
                  </div>
                </div>

                <div className="hairline-t mt-4 flex items-center justify-between gap-4 pt-3.5 text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                  <span>{PROFILE.shortLocation}</span>
                  <span>{PROFILE.credentialShort}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom editorial bar */}
      <div className="hairline-t">
        <div className="container-editorial flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center">
          <a
            href="#about"
            className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-fg-subtle transition-colors hover:text-fg"
          >
            <span className="relative block h-8 w-px overflow-hidden bg-line-strong" aria-hidden="true">
              {prefersReducedMotion ? (
                <span className="absolute inset-x-0 top-0 h-3 bg-accent" />
              ) : (
                <motion.span
                  className="absolute inset-x-0 top-0 h-3 bg-accent"
                  animate={{ y: [-12, 32] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </span>
            {HERO_CONTENT.scrollLabel}
          </a>

          <p className="text-[10px] uppercase tracking-[0.22em] text-fg-muted">
            {SITE_META.stackLine}
          </p>

          <p className="text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
            © {SITE_META.year}
          </p>
        </div>
      </div>
    </section>
  );
}
