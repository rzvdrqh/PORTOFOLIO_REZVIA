import {
  ArrowRight,
  CodeXml,
  ExternalLink,
  Figma,
  Film,
  FolderOpen,
  Layers,
  LayoutGrid,
  Play,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectVisual({
  project,
  onSelectProject,
}: {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [imageError, setImageError] = useState(false);

  if (project.previewImage && !imageError) {
    const stageBg =
      project.visualType === 'studio'
        ? 'bg-[#eefaf3] dark:bg-[#0d241b]'
        : project.visualType === 'video'
          ? 'bg-[#fbf8ef] dark:bg-[#1e1a10]'
          : 'bg-[#f1f6fd] dark:bg-[#101c33]';

    return (
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        aria-label={`Lihat pratinjau ${project.title}`}
        className={`group relative h-56 w-full overflow-hidden ${stageBg} p-3 text-left cursor-pointer`}
      >
        <div className="h-full w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <img
            src={project.previewImage}
            alt={`Pratinjau ${project.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </button>
    );
  }

  if (project.visualType === 'dashboard') {
    return (
      <div className="flex h-56 items-center justify-center bg-[#f1f6fd] p-6 dark:bg-[#101c33]">
        <div className="w-full max-w-[270px] rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
            SISTEM TIKET IT
          </p>
          <p className="mt-1.5 text-sm font-bold text-foreground">
            Ringkasan Gangguan
          </p>
          <div className="my-3 h-px bg-border" aria-hidden="true" />
          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-medium">
            <span className="rounded-lg bg-primary-soft px-2 py-1.5 text-primary">
              Tiket
            </span>
            <span className="rounded-lg bg-muted px-2 py-1.5 text-muted-foreground">
              Teknisi
            </span>
            <span className="rounded-lg bg-muted px-2 py-1.5 text-muted-foreground">
              Laporan
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === 'studio') {
    return (
      <div className="flex h-56 items-center justify-center bg-[#eefaf3] p-6 dark:bg-[#0d241b]">
        <div className="w-full max-w-[235px] rounded-2xl border border-emerald-500/20 bg-surface px-5 py-4 text-center shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            UI/UX · GHIBLI STREAM
          </p>
          <div className="mt-3.5 grid grid-cols-3 place-items-center gap-3 text-emerald-600 dark:text-emerald-400">
            <Figma className="size-4" aria-hidden="true" />
            <Film className="size-4" aria-hidden="true" />
            <Play className="size-4" aria-hidden="true" />
            <LayoutGrid className="size-4" aria-hidden="true" />
            <Layers className="size-4" aria-hidden="true" />
            <Sparkles className="size-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-56 items-center justify-center bg-[#fbf8ef] p-6 dark:bg-[#1e1a10]">
      <div className="flex aspect-[16/10] w-full max-w-[255px] flex-col justify-between rounded-2xl bg-[#0e1525] p-3.5 shadow-md">
        <span aria-hidden="true" />
        <span className="mx-auto grid size-10 place-items-center rounded-full bg-amber-400 text-[#0e1525] shadow-sm">
          <Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
        </span>
        <div className="flex items-center justify-between font-mono text-[11px] text-white/75 tabular-nums">
          <span>02:15</span>
          <span>HD 1080p</span>
        </div>
      </div>
    </div>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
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

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <li
              key={project.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-transform duration-200 hover:-translate-y-1"
            >
              <ProjectVisual
                project={project}
                onSelectProject={onSelectProject}
              />

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold text-primary">
                  {project.category}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
                  {project.actionUrl ? (
                    <a
                      href={project.actionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:underline whitespace-nowrap shrink-0"
                    >
                      {project.actionLabel}
                      {project.actionVariant === 'collection' ? (
                        <ArrowRight className="size-4" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      )}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {project.actionLabel}
                      {project.actionVariant === 'collection' ? (
                        <ArrowRight className="size-4" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}

                  {project.youtubeUrl &&
                    project.youtubeUrl !== project.actionUrl && (
                      <a
                        href={project.youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary whitespace-nowrap shrink-0"
                      >
                        <Youtube className="size-3.5" aria-hidden="true" />
                        YouTube
                      </a>
                    )}

                  {project.driveUrl &&
                    project.driveUrl !== project.actionUrl && (
                      <a
                        href={project.driveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary whitespace-nowrap shrink-0"
                      >
                        <FolderOpen className="size-3.5" aria-hidden="true" />
                        Drive
                      </a>
                    )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
