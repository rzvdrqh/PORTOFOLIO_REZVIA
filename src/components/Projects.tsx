import {
  CodeXml,
  ExternalLink,
  FolderOpen,
  ImagePlus,
  Link2,
  Youtube,
} from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import {
  isSafeHttpUrl,
  isSafeUploadUrl,
  type ProofAttachment,
} from '../utils/proofStorage';

interface ProjectsProps {
  isOwner: boolean;
  attachments: Record<string, ProofAttachment>;
  onSelectProjectLinks: (project: ProjectItem) => void;
  onSelectProjectImage: (project: ProjectItem) => void;
}

export function Projects({
  isOwner,
  attachments,
  onSelectProjectLinks,
  onSelectProjectImage,
}: ProjectsProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="portofolio" className="bg-muted/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Portofolio
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Karya Terbaru
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Proyek pilihan yang merepresentasikan perjalanan kreatif dan teknis
            saya.
          </p>
        </div>

        <ul className="mx-auto grid max-w-4xl gap-6">
          {PROJECTS.map((project) => {
            const saved = attachments[project.id];
            const savedImage = attachments[`${project.id}-image`];
            const rawYoutube = saved?.youtubeUrl ?? project.youtubeUrl;
            const rawDrive = saved?.driveUrl ?? project.driveUrl;
            const youtubeUrl = isSafeHttpUrl(rawYoutube) ? rawYoutube : undefined;
            const driveUrl = isSafeHttpUrl(rawDrive) ? rawDrive : undefined;
            const hasMedia = Boolean(
              youtubeUrl || driveUrl || saved?.fileUrl
            );

            const projectImageUrl =
              savedImage &&
              isSafeUploadUrl(savedImage.fileUrl) &&
              savedImage.mimeType?.startsWith('image/') &&
              !failedImages[project.id]
                ? savedImage.fileUrl
                : undefined;

            return (
              <li
                key={project.id}
                className="card flex flex-col overflow-hidden lg:grid lg:grid-cols-[1fr_1.1fr]"
              >
                {projectImageUrl ? (
                  <button
                    type="button"
                    onClick={() => onSelectProjectImage(project)}
                    aria-label={`Lihat gambar ${project.title}`}
                    className="group relative flex min-h-64 w-full items-stretch overflow-hidden bg-muted text-left cursor-pointer"
                  >
                    <img
                      src={projectImageUrl}
                      alt={`Tampilan aplikasi ${project.title}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full min-h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
                      aria-hidden="true"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-primary shadow-sm">
                      {project.category}
                    </span>
                  </button>
                ) : (
                  <div className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden bg-brand px-6 py-14 text-center text-primary-foreground">
                    <span
                      className="absolute -right-16 -top-16 size-56 rounded-full bg-white/15"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute -bottom-20 -left-12 size-48 rounded-full bg-white/10"
                      aria-hidden="true"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-primary">
                      {project.category}
                    </span>
                    <span className="relative grid size-12 place-items-center rounded-2xl bg-white/20 backdrop-blur">
                      <CodeXml className="size-6" aria-hidden="true" />
                    </span>
                    <p className="relative mt-4 text-balance font-heading text-lg font-bold leading-snug">
                      {project.title}
                    </p>
                    <p className="relative mt-2 text-sm text-white/85">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-balance text-xl font-bold leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-primary">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <ul
                    className="mt-4 flex flex-wrap gap-2"
                    aria-label="Teknologi"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border pt-5">
                    {youtubeUrl && (
                      <a
                        href={youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                      >
                        <Youtube className="size-4" aria-hidden="true" />
                        Video YouTube
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {driveUrl && (
                      <a
                        href={driveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary whitespace-nowrap shrink-0"
                      >
                        <FolderOpen
                          className="size-4 text-primary"
                          aria-hidden="true"
                        />
                        Google Drive
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {(!hasMedia || isOwner || saved?.fileUrl) && (
                      <button
                        type="button"
                        onClick={() => onSelectProjectLinks(project)}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Link2 className="size-4 text-primary" aria-hidden="true" />
                        {isOwner
                          ? hasMedia
                            ? 'Kelola Tautan Karya'
                            : 'Tambah Tautan YouTube / Drive'
                          : 'Lihat Tautan Karya'}
                      </button>
                    )}

                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => onSelectProjectImage(project)}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <ImagePlus
                          className="size-4 text-primary"
                          aria-hidden="true"
                        />
                        {projectImageUrl
                          ? 'Ubah Gambar Aplikasi'
                          : 'Gambar Aplikasi'}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
