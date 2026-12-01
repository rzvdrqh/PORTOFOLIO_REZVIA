import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="beranda" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_40%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent),radial-gradient(40%_40%_at_10%_10%,color-mix(in_oklab,var(--accent)_14%,transparent),transparent)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 md:grid-cols-2 md:pb-28 md:pt-20">
        <div className="order-2 md:order-1">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-medium text-foreground sm:text-sm">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            {PROFILE.badge}
          </p>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl text-balance">
            Halo, Saya <span className="text-brand">{PROFILE.firstName}</span>
            <br />
            {PROFILE.lastName}
          </h1>

          <p className="mt-6 text-lg font-medium text-muted-foreground sm:text-xl">
            Full Stack Web Developer | Data Analyst | UIUX
          </p>

          <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            {PROFILE.tagline}
          </p>

          <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {PROFILE.location}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={PROFILE.cvUrl}
              download="CV-Rezvia-Dwi-Rofiqoh.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <Download className="size-5" aria-hidden="true" />
              Download CV
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-6 py-3.5 font-semibold text-foreground shadow-sm transition-colors hover:border-primary/40 whitespace-nowrap shrink-0"
            >
              Hubungi Saya
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-sm md:order-2 md:ml-auto md:mr-0">
          <div
            className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="overflow-hidden rounded-[2rem] border border-border bg-gradient-to-b from-surface to-primary-soft shadow-xl">
            {!imageError ? (
              <img
                src={PROFILE.profileImage}
                alt={`Foto profil ${PROFILE.fullName}`}
                width={1024}
                height={1024}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-square h-auto w-full object-cover object-top"
              />
            ) : (
              <div className="grid aspect-square w-full place-items-center bg-gradient-to-b from-surface to-primary-soft p-8 text-center">
                <span className="font-heading text-5xl font-extrabold text-brand">
                  RD
                </span>
              </div>
            )}
          </div>

          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-surface px-4 py-3 shadow-lg sm:-left-8">
            <p className="text-xs text-muted-foreground">Pengalaman</p>
            <p className="font-heading font-bold text-primary">
              <span className="text-xl tabular-nums">{PROFILE.experienceCount}</span>{' '}
              Pengalaman kerja
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
