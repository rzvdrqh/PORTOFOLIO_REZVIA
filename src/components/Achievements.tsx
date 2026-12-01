import { Award, BadgeCheck, FileText } from 'lucide-react';
import {
  CERTIFICATES,
  FEATURED_ACHIEVEMENTS,
  type CertificateItem,
  type FeaturedAchievement,
} from '../data/portfolio';
import type { ProofAttachment } from '../utils/proofStorage';

interface AchievementsProps {
  isOwner: boolean;
  attachments: Record<string, ProofAttachment>;
  onSelectCertificate: (item: FeaturedAchievement | CertificateItem) => void;
}

export function Achievements({
  isOwner,
  attachments,
  onSelectCertificate,
}: AchievementsProps) {
  return (
    <section id="sertifikat" className="bg-muted/40 pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Pencapaian &amp; Pelatihan
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Terus Belajar, Terus Berkarya
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Karya ilmiah, kekayaan intelektual, serta pelatihan dan sertifikasi
            yang telah saya ikuti.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {FEATURED_ACHIEVEMENTS.map((item) => {
            const hasCert = Boolean(attachments[item.id] || item.certificateUrl);
            return (
              <li key={item.id} className="card flex gap-4 p-6 sm:p-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand text-primary-foreground">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-1 flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  <div className="mt-5 pt-2 md:mt-auto">
                    <button
                      type="button"
                      onClick={() => onSelectCertificate(item)}
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <FileText className="size-4 text-primary" aria-hidden="true" />
                      {isOwner && !hasCert
                        ? 'Unggah Sertifikat'
                        : 'Lihat Sertifikat'}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert) => {
            const hasCert = Boolean(attachments[cert.id] || cert.certificateUrl);
            return (
              <li key={cert.id} className="card flex flex-col p-5">
                <div className="flex items-center gap-2 text-primary">
                  <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    {cert.period}
                  </p>
                </div>
                <h3 className="mt-2 font-bold leading-snug">{cert.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cert.issuer}
                </p>
                {cert.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {cert.description}
                  </p>
                )}

                <div className="mt-4 pt-2 sm:mt-auto">
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <FileText className="size-3.5 text-primary" aria-hidden="true" />
                    {isOwner && !hasCert
                      ? 'Unggah Sertifikat'
                      : 'Lihat Sertifikat'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
