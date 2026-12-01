import { BriefcaseBusiness, CodeXml, Languages, Sparkles } from 'lucide-react';
import {
  FOCUS_AREAS,
  LANGUAGES,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
} from '../data/portfolio';

export function Skills() {
  const getIcon = (icon: 'code' | 'briefcase' | 'sparkles') => {
    switch (icon) {
      case 'code':
        return CodeXml;
      case 'briefcase':
        return BriefcaseBusiness;
      case 'sparkles':
        return Sparkles;
    }
  };

  return (
    <section id="keahlian" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Fokus Profesional
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Keahlian &amp; Cara Saya Berkarya
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Area yang saya kembangkan melalui pengalaman kerja, perkuliahan, dan
            proyek aplikasi web.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {FOCUS_AREAS.map((area) => {
            const Icon = getIcon(area.icon);
            return (
              <li key={area.title} className="card flex flex-col gap-4 p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{area.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {area.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
                <CodeXml className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold">Keahlian Teknis</h3>
            </div>

            <div className="mt-6">
              <ul className="flex flex-wrap gap-2">
                {TECHNICAL_SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
                <Languages className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold">Bahasa</h3>
            </div>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.name}
                  className="rounded-2xl border border-border bg-surface p-4"
                >
                  <p className="font-semibold">{lang.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {lang.level}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="card flex flex-col p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold">Soft Skill</h3>
            </div>

            <div className="mt-6">
              <ul className="flex flex-wrap gap-2">
                {SOFT_SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="mt-8 rounded-2xl bg-brand p-6 text-pretty font-medium leading-relaxed text-primary-foreground md:mt-auto">
              “Skill teknis membawa Anda masuk, soft skill membawa Anda jauh.
              Saya percaya keduanya sama pentingnya.”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
