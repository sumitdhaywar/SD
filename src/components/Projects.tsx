import { ArrowUpRight, Github } from 'lucide-react';
import { profile, projects } from '../data/content';
import type { Project } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, '0');
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-muted)] border-b border-[var(--line)]">
      {project.image ? (
        <>
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />
          <p className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 bg-black/20 backdrop-blur-[2px] px-2.5 py-1.5 border border-white/10">
            {num} / {project.category}
          </p>
          {project.status && (
            <p className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 bg-black/25 backdrop-blur-[2px] border border-white/10 px-2.5 py-1.5">
              {project.status}
            </p>
          )}
        </>
      ) : (
        <div className="absolute inset-0">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.55]"
            style={{
              backgroundImage:
                'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[var(--bg-muted)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-[clamp(5rem,10vw,9rem)] leading-none tracking-[-0.04em] text-[var(--fg)] opacity-[0.06] select-none">
              {num}
            </span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="border border-[var(--line-strong)] bg-[var(--bg)]/70 backdrop-blur-sm px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                {project.category}
              </p>
            </div>
          </div>
          <p className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
            {num} / {project.category}
          </p>
          {project.status && (
            <p className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] bg-[var(--bg)]/70 backdrop-blur-sm border border-[var(--line)] px-2.5 py-1.5">
              {project.status}
            </p>
          )}
        </div>
      )}
      <div className="absolute inset-0 bg-[var(--accent)] opacity-0 transition-opacity duration-500 group-hover:opacity-[0.04]" />
    </div>
  );
}

function num(i: number) {
  return String(i + 1).padStart(2, '0');
}

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured?: boolean }) {
  return (
    <article className={`group border border-[var(--line)] bg-[var(--bg)] transition-all duration-500 hover:border-[var(--line-strong)] hover:-translate-y-1 ${featured ? 'lg:grid lg:grid-cols-[1.1fr_0.9fr]' : ''}`}>
      <ProjectVisual project={project} index={index} />
      <div className={`p-6 sm:p-8 flex flex-col ${featured ? 'lg:p-10 lg:justify-center border-t lg:border-t-0 lg:border-l border-[var(--line)]' : ''}`}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
              {project.category}
            </p>
            <h3 className={`font-display font-bold tracking-[-0.02em] text-[var(--fg)] leading-[1.15] ${featured ? 'text-[clamp(1.8rem,3vw,2.8rem)]' : 'text-[1.6rem] sm:text-[1.9rem]'}`}>
              {project.name}
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[var(--fg-subtle)] mt-1">/{num(index)}</span>
        </div>

        <p className="body-muted text-[14px] sm:text-[15px] leading-[1.8] max-w-[52ch]">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center border border-[var(--line)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-[var(--line)] flex flex-wrap items-center gap-4 sm:gap-6">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-[13px] font-medium text-[var(--fg)] transition-colors duration-300 hover:text-[var(--accent)]"
            >
              <span>Live demo</span>
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-[13px] text-[var(--fg-subtle)]" aria-disabled="true" title="No live demo deployed">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--fg-subtle)]/40" />
              <span>Live demo unavailable</span>
            </span>
          )}

          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-[13px] text-[var(--fg-muted)] transition-colors duration-300 hover:text-[var(--accent)]"
            >
              <Github size={14} />
              <span>Source code</span>
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-pad border-t border-[var(--line)]" aria-labelledby="projects-heading">
      <div className="section-wrap">
        <SectionHeading
          index="03"
          label="Projects"
          title="Things I've built."
          description="Real projects from my learning journey - from data analysis to full-stack applications. Each one taught me something new."
        />

        <div className="space-y-6">
          {featured.map((project) => (
            <Reveal key={project.id} delay={0.05}>
              <ProjectCard project={project} index={projects.indexOf(project)} featured />
            </Reveal>
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((project, i) => (
              <Reveal key={project.id} delay={0.1 + i * 0.08}>
                <ProjectCard project={project} index={projects.indexOf(project)} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-[var(--line)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <div>
              <p className="text-[15px] text-[var(--fg)] font-medium mb-1">More on GitHub</p>
              <p className="text-[14px] text-[var(--fg-muted)]">
                I'm actively learning and building. Explore my repositories for the latest work and experiments.
              </p>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline self-start sm:self-auto flex-shrink-0"
            >
              <Github size={16} />
              <span>Visit GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
