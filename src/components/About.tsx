import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function About() {
  return (
    <section id="tentang" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Tentang Saya
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Mengenal Lebih Dekat
          </h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-pretty leading-relaxed text-muted-foreground">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            <li className="card p-5">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-primary-foreground">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs text-muted-foreground">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block break-words font-semibold hover:text-primary"
              >
                {PROFILE.email}
              </a>
            </li>

            <li className="card p-5">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-primary-foreground">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs text-muted-foreground">Telepon</p>
              <a
                href={`tel:${PROFILE.phone}`}
                className="mt-1 block break-words font-semibold hover:text-primary"
              >
                {PROFILE.phone}
              </a>
            </li>

            <li className="card p-5">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-primary-foreground">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs text-muted-foreground">Lokasi</p>
              <p className="mt-1 font-semibold">{PROFILE.location}</p>
            </li>

            <li className="card p-5">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-primary-foreground">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs text-muted-foreground">Pendidikan</p>
              <p className="mt-1 font-semibold">{PROFILE.educationShort}</p>
            </li>
          </ul>
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="card flex flex-col-reverse items-center gap-2 p-6 text-center"
            >
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="font-heading text-3xl font-bold text-primary tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
