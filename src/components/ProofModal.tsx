import {
  CheckCircle2,
  ExternalLink,
  FolderOpen,
  X,
  Youtube,
} from 'lucide-react';
import { useEffect } from 'react';

export type ProofContextType = 'experience' | 'certificate' | 'project';

export interface ProofModalTarget {
  id: string;
  type: ProofContextType;
  title: string;
  subtitle: string;
  description?: string;
  items?: string[];
  stack?: string[];
  previewImage?: string;
  url?: string;
  youtubeUrl?: string;
  driveUrl?: string;
}

interface ProofModalProps {
  target: ProofModalTarget | null;
  onClose: () => void;
}

function isSafeUrl(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function getYouTubeEmbedUrl(url: string): string | null {
  if (!isSafeUrl(url)) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const videoId = parsed.pathname.slice(1);
      return /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)
        ? `https://www.youtube.com/embed/${videoId}`
        : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
        return `https://www.youtube.com/embed/${v}`;
      }
      if (parsed.pathname.startsWith('/embed/')) return url;
    }
  } catch {
    return null;
  }
  return null;
}

export function ProofModal({ target, onClose }: ProofModalProps) {
  useEffect(() => {
    if (!target) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const modalHeading =
    target.type === 'experience'
      ? 'Bukti Pengalaman Kerja'
      : target.type === 'certificate'
        ? 'Sertifikat Pencapaian & Pelatihan'
        : 'Detail Proyek & Dokumentasi';

  const validUrl = isSafeUrl(target.url) ? target.url : undefined;
  const validYoutube = isSafeUrl(target.youtubeUrl)
    ? target.youtubeUrl
    : undefined;
  const validDrive = isSafeUrl(target.driveUrl) ? target.driveUrl : undefined;
  const youtubeEmbed = validYoutube ? getYouTubeEmbedUrl(validYoutube) : null;
  const hasLinks = Boolean(validUrl || validYoutube || validDrive);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="proof-modal-title"
    >
      <div
        className="card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-surface p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {modalHeading}
            </p>
            <h3 id="proof-modal-title" className="mt-1 text-xl font-bold">
              {target.title}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {target.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted cursor-pointer"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {target.previewImage && isSafeUrl(target.previewImage) && (
            <div className="overflow-hidden rounded-2xl border border-border bg-background">
              <img
                src={target.previewImage}
                alt={`Tampilan ${target.title}`}
                referrerPolicy="no-referrer"
                className="max-h-[50vh] w-full object-contain"
              />
            </div>
          )}

          {target.description && (
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {target.description}
            </p>
          )}

          {target.stack && target.stack.length > 0 && (
            <p className="text-xs font-semibold text-primary">
              {target.stack.join(' · ')}
            </p>
          )}

          {target.items && target.items.length > 0 && (
            <ul className="space-y-2 rounded-2xl border border-border bg-background p-4">
              {target.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {youtubeEmbed && (
            <div className="overflow-hidden rounded-2xl border border-border bg-black">
              <iframe
                src={youtubeEmbed}
                title={`Video demo ${target.title}`}
                className="aspect-video w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {hasLinks ? (
            <div className="flex flex-wrap gap-3 border-t border-border pt-4">
              {validYoutube && (
                <a
                  href={validYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Youtube className="size-4" aria-hidden="true" />
                  Buka di YouTube
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}

              {validDrive && (
                <a
                  href={validDrive}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 whitespace-nowrap shrink-0"
                >
                  <FolderOpen
                    className="size-4 text-primary"
                    aria-hidden="true"
                  />
                  Buka Google Drive
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}

              {validUrl && (
                <a
                  href={validUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Buka Dokumen
                </a>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-background px-4 py-3 text-xs text-muted-foreground">
              Tautan dokumen atau video dapat ditambahkan langsung pada konfigurasi
              portofolio sebelum deploy.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
