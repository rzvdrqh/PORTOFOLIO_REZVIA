import { Briefcase, FileCheck2, GraduationCap } from 'lucide-react';
import type { TimelineEntry } from '../data/portfolio';
import type { ProofAttachment } from '../utils/proofStorage';

interface TimelineSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: TimelineEntry[];
  icon: 'briefcase' | 'graduation';
  tintedBackground?: boolean;
  isOwner?: boolean;
  attachments?: Record<string, ProofAttachment>;
  onSelectProof?: (item: TimelineEntry) => void;
}

export function TimelineSection({
  id,
  eyebrow,
  title,
  description,
  items,
  icon,
  tintedBackground = false,
  isOwner = false,
  attachments,
  onSelectProof,
}: TimelineSectionProps) {
  const Icon = icon === 'briefcase' ? Briefcase : GraduationCap;

  return (
    <section
      id={id}
      className={`${tintedBackground ? 'bg-muted/40 ' : ''}py-20 md:py-28`}
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <ol className="relative mx-auto max-w-5xl">
          <span
            className="absolute bottom-2 left-5 top-2 w-px bg-border md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {items.map((item, idx) => {
            const colClass = idx % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2';
            const hasProof = Boolean(attachments?.[item.id] || item.proofUrl);

            return (
              <li
                key={item.id}
                className="relative pb-10 pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span
                  className="absolute left-0 top-0 z-10 grid size-10 place-items-center rounded-full bg-brand text-primary-foreground shadow-md shadow-primary/30 ring-4 ring-background md:left-1/2 md:-translate-x-1/2"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>

                <article className={`card p-6 sm:p-7 ${colClass}`}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {item.period}
                  </p>
                  <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                  <p className="mt-1 font-medium text-primary">
                    {item.organization}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Kata kunci">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {onSelectProof && (
                    <div className="mt-5 border-t border-border pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProof(item)}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <FileCheck2 className="size-4 text-primary" aria-hidden="true" />
                        {isOwner && !hasProof
                          ? 'Unggah Bukti Pengalaman'
                          : 'Bukti Pengalaman Kerja'}
                      </button>
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
