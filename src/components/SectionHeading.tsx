import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  label: string;
  heading: string;
  description: string;
  headingId: string;
}

export function SectionHeading({
  index,
  label,
  heading,
  description,
  headingId,
}: SectionHeadingProps) {
  return (
    <Reveal className="hairline-b pb-10 md:pb-14">
      <div className="mb-5 flex items-center gap-3">
        <span className="micro-label text-accent font-medium">{index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
        <span className="micro-label">{label}</span>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id={headingId}
          className="font-display text-4xl font-bold leading-[1.03] tracking-tightest text-fg sm:text-5xl lg:text-[3.75rem]"
        >
          {heading}
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-fg-muted sm:text-base lg:text-right">
          {description}
        </p>
      </div>
    </Reveal>
  );
}
