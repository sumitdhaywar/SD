import { Reveal } from './Reveal';

type Props = {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'split';
  dark?: boolean;
};

export function SectionHeading({ index, label, title, description, align = 'split' }: Props) {
  return (
    <div className={`mb-14 sm:mb-18 lg:mb-20 ${align === 'split' ? 'grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end' : ''}`}>
      <div>
        <Reveal>
          <p className="eyebrow">
            <span className="text-[var(--fg-subtle)] mr-1">{index}</span>
            <span className="mx-1 text-[var(--fg-subtle)]">/</span>
            {label}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="heading-display mt-5">{title}</h2>
        </Reveal>
      </div>
      {description && (
        <Reveal delay={0.16} className={align === 'split' ? 'lg:justify-self-end lg:max-w-[480px]' : 'max-w-[560px] mt-4'}>
          <p className="body-muted">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
