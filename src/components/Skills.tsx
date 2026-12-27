import {
  BarChart3,
  Binary,
  BookOpen,
  BrainCircuit,
  Braces,
  Code2,
  Database,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  NotebookPen,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillGroups } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<string, LucideIcon> = {
  python: Terminal,
  brain: BrainCircuit,
  data: Binary,
  analysis: BarChart3,
  pandas: FileSpreadsheet,
  numpy: Binary,
  chart: BarChart3,
  git: GitBranch,
  vscode: Code2,
  web: Braces,
  js: FileCode2,
  sql: Database,
  mysql: Database,
  mongo: Database,
  jupyter: NotebookPen,
  default: Wrench,
};

function SkillIcon({ name }: { name: string }) {
  const Icon = iconMap[name] || iconMap.default;
  return <Icon size={18} strokeWidth={1.5} />;
}

export function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-[var(--line)] bg-[var(--bg-elevated)]" aria-labelledby="skills-heading">
      <div className="section-wrap">
        <SectionHeading
          index="02"
          label="Skills"
          title="Tools & technologies."
          description="The skills I'm building and the tools I use. This list will keep growing as I learn."
        />

        <div className="grid gap-px bg-[var(--line)] border border-[var(--line)] sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.06} className="bg-[var(--bg)]">
              <div className="h-full p-7 sm:p-8 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)] mb-2">
                      {String(gi + 1).padStart(2, '0')}
                    </p>
                    <h3 className="text-[17px] font-medium tracking-[-0.01em] text-[var(--fg)] leading-snug">
                      {group.category}
                    </h3>
                  </div>
                  <span className="mt-1 inline-flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--accent)] flex-shrink-0">
                    <BookOpen size={16} strokeWidth={1.5} />
                  </span>
                </div>

                {group.note && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-5">
                    {group.note}
                  </p>
                )}

                <ul className="space-y-3 mt-auto">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex items-center gap-3 group">
                      <span className="inline-flex h-9 w-9 items-center justify-center bg-[var(--bg-muted)] text-[var(--fg-muted)] transition-colors duration-300 group-hover:text-[var(--accent)] group-hover:bg-[var(--accent-soft)] flex-shrink-0">
                        <SkillIcon name={item.icon} />
                      </span>
                      <span className="text-[14px] text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors duration-300">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8 flex items-center gap-4 text-[var(--fg-subtle)]">
            <span className="h-px flex-1 bg-[var(--line)]" />
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-center">
              Always learning — more skills coming soon
            </p>
            <span className="h-px flex-1 bg-[var(--line)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
