import {
  ExternalLink,
  FileText,
  FolderOpen,
  Link2,
  Pencil,
  Trash2,
  Upload,
  X,
  Youtube,
} from 'lucide-react';
import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import {
  isSafeHttpUrl,
  isSafeUploadUrl,
  uploadProofFile,
  type ProofAttachment,
} from '../utils/proofStorage';

export type ProofContextType =
  | 'experience'
  | 'certificate'
  | 'project'
  | 'project-image';

export interface ProofModalTarget {
  id: string;
  type: ProofContextType;
  title: string;
  subtitle: string;
  defaultUrl?: string;
  defaultYoutubeUrl?: string;
  defaultDriveUrl?: string;
}

interface ProofModalProps {
  isOwner: boolean;
  authToken: string | null;
  target: ProofModalTarget | null;
  attachment?: ProofAttachment;
  onClose: () => void;
  onSave: (attachment: Omit<ProofAttachment, 'updatedAt'>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function getYouTubeEmbedUrl(url: string): string | null {
  if (!isSafeHttpUrl(url)) return null;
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

export function ProofModal({
  isOwner,
  authToken,
  target,
  attachment,
  onClose,
  onSave,
  onDelete,
}: ProofModalProps) {
  const [editing, setEditing] = useState(false);
  const [inputMode, setInputMode] = useState<'link' | 'file'>('link');
  const [urlInput, setUrlInput] = useState('');
  const [youtubeInput, setYoutubeInput] = useState('');
  const [driveInput, setDriveInput] = useState('');
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const activeYoutube =
    (isSafeHttpUrl(attachment?.youtubeUrl) ? attachment?.youtubeUrl : undefined) ??
    (isSafeHttpUrl(target?.defaultYoutubeUrl)
      ? target?.defaultYoutubeUrl
      : undefined);
  const activeDrive =
    (isSafeHttpUrl(attachment?.driveUrl) ? attachment?.driveUrl : undefined) ??
    (isSafeHttpUrl(target?.defaultDriveUrl) ? target?.defaultDriveUrl : undefined);
  const activeUrl =
    (isSafeHttpUrl(attachment?.url) ? attachment?.url : undefined) ??
    (isSafeHttpUrl(target?.defaultUrl) ? target?.defaultUrl : undefined);
  const activeFileUrl = isSafeUploadUrl(attachment?.fileUrl)
    ? attachment?.fileUrl
    : undefined;

  const hasSavedContent = Boolean(
    activeUrl || activeYoutube || activeDrive || activeFileUrl
  );

  useEffect(() => {
    if (!target) return;
    setErrorMsg('');
    setPendingFile(null);

    if (attachment) {
      setInputMode(attachment.mode);
      setUrlInput(attachment.url ?? target.defaultUrl ?? '');
      setYoutubeInput(attachment.youtubeUrl ?? target.defaultYoutubeUrl ?? '');
      setDriveInput(attachment.driveUrl ?? target.defaultDriveUrl ?? '');
      setEditing(isOwner && !hasSavedContent);
    } else {
      setInputMode('link');
      setUrlInput(target.defaultUrl ?? '');
      setYoutubeInput(target.defaultYoutubeUrl ?? '');
      setDriveInput(target.defaultDriveUrl ?? '');
      setEditing(isOwner && !hasSavedContent);
    }
  }, [target, attachment, isOwner, hasSavedContent]);

  useEffect(() => {
    if (!target) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [target, onClose]);

  const [previewObjectUrl, setPreviewObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!pendingFile || !pendingFile.type.startsWith('image/')) {
      setPreviewObjectUrl(null);
      return;
    }
    const objUrl = URL.createObjectURL(pendingFile);
    setPreviewObjectUrl(objUrl);
    return () => URL.revokeObjectURL(objUrl);
  }, [pendingFile]);

  if (!target) return null;

  const modalHeading =
    target.type === 'experience'
      ? 'Bukti Pengalaman Kerja'
      : target.type === 'certificate'
        ? 'Sertifikat Pencapaian & Pelatihan'
        : target.type === 'project-image'
          ? 'Gambar Aplikasi / Proyek'
          : 'Tautan Karya Proyek (YouTube / Drive)';

  const emptyMessage =
    target.type === 'experience'
      ? 'Bukti pengalaman kerja belum tersedia.'
      : target.type === 'certificate'
        ? 'Sertifikat belum tersedia.'
        : target.type === 'project-image'
          ? 'Gambar aplikasi belum tersedia.'
          : 'Tautan karya belum tersedia.';

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Ukuran file maksimal 10 MB.');
      return;
    }
    setPendingFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isOwner || !authToken) return;
    setErrorMsg('');

    try {
      setSaving(true);

      let uploadedFileUrl = activeFileUrl;
      let uploadedFileName = attachment?.fileName;
      let uploadedMimeType = attachment?.mimeType;

      if (pendingFile) {
        const uploaded = await uploadProofFile(pendingFile, authToken);
        uploadedFileUrl = uploaded.fileUrl;
        uploadedFileName = uploaded.fileName;
        uploadedMimeType = uploaded.mimeType;
      }

      if (target.type === 'project') {
        const yt = youtubeInput.trim();
        const drv = driveInput.trim();
        if (yt && !isSafeHttpUrl(yt)) {
          setErrorMsg('Tautan YouTube harus diawali http:// atau https://.');
          setSaving(false);
          return;
        }
        if (drv && !isSafeHttpUrl(drv)) {
          setErrorMsg('Tautan Drive harus diawali http:// atau https://.');
          setSaving(false);
          return;
        }
        if (!yt && !drv && !uploadedFileUrl) {
          setErrorMsg(
            'Masukkan minimal satu tautan YouTube/Drive atau unggah file.'
          );
          setSaving(false);
          return;
        }

        await onSave({
          id: target.id,
          mode: uploadedFileUrl && !yt && !drv ? 'file' : 'link',
          youtubeUrl: yt || undefined,
          driveUrl: drv || undefined,
          fileUrl: uploadedFileUrl,
          fileName: uploadedFileName,
          mimeType: uploadedMimeType,
        });
        setPendingFile(null);
        setEditing(false);
        return;
      }

      if (target.type === 'project-image') {
        if (!uploadedFileUrl || !uploadedMimeType?.startsWith('image/')) {
          setErrorMsg('Pilih file gambar aplikasi (JPG, PNG, atau WebP) terlebih dahulu.');
          setSaving(false);
          return;
        }
        await onSave({
          id: target.id,
          mode: 'file',
          fileUrl: uploadedFileUrl,
          fileName: uploadedFileName,
          mimeType: uploadedMimeType,
        });
        setPendingFile(null);
        setEditing(false);
        return;
      }

      if (inputMode === 'link') {
        const cleanUrl = urlInput.trim();
        if (!isSafeHttpUrl(cleanUrl)) {
          setErrorMsg('Tautan harus valid dan diawali http:// atau https://.');
          setSaving(false);
          return;
        }
        await onSave({
          id: target.id,
          mode: 'link',
          url: cleanUrl,
        });
        setEditing(false);
      } else {
        if (!uploadedFileUrl) {
          setErrorMsg('Pilih file gambar atau PDF terlebih dahulu.');
          setSaving(false);
          return;
        }
        await onSave({
          id: target.id,
          mode: 'file',
          fileUrl: uploadedFileUrl,
          fileName: uploadedFileName,
          mimeType: uploadedMimeType,
        });
        setPendingFile(null);
        setEditing(false);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal menyimpan perubahan.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!isOwner) return;
    setErrorMsg('');
    setSaving(true);
    try {
      await onDelete(target.id);
      setPendingFile(null);
      setUrlInput('');
      setYoutubeInput('');
      setDriveInput('');
      setEditing(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menghapus.');
    } finally {
      setSaving(false);
    }
  };

  const youtubeEmbed = activeYoutube ? getYouTubeEmbedUrl(activeYoutube) : null;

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

        {!isOwner && !hasSavedContent ? (
          <div className="mt-6 rounded-2xl border border-border bg-background p-6 text-center">
            <p className="text-sm text-muted-foreground">{emptyMessage}</p>
          </div>
        ) : !editing && hasSavedContent ? (
          <div className="mt-6 space-y-5">
            {activeFileUrl && (
              <div className="overflow-hidden rounded-2xl border border-border bg-background">
                {attachment?.mimeType?.startsWith('image/') ? (
                  <img
                    src={activeFileUrl}
                    alt={attachment.fileName || target.title}
                    className="max-h-[55vh] w-full object-contain"
                  />
                ) : attachment?.mimeType === 'application/pdf' ? (
                  <iframe
                    src={activeFileUrl}
                    title={attachment.fileName || target.title}
                    className="h-[55vh] w-full"
                  />
                ) : (
                  <div className="flex items-center gap-3 p-4">
                    <FileText
                      className="size-5 text-primary"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium">
                      {attachment?.fileName || 'Dokumen'}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
                  <span className="truncate">
                    {attachment?.fileName || 'Dokumen bukti'}
                  </span>
                  <a
                    href={activeFileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
                  >
                    Buka File
                  </a>
                </div>
              </div>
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

            <div className="flex flex-wrap gap-3">
              {activeYoutube && (
                <a
                  href={activeYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Youtube className="size-4" aria-hidden="true" />
                  Buka di YouTube
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}

              {activeDrive && (
                <a
                  href={activeDrive}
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

              {activeUrl && (
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Buka Tautan Bukti
                </a>
              )}
            </div>

            {isOwner && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Pencil className="size-4" aria-hidden="true" />
                  Ubah Bukti / Tautan
                </button>

                {attachment && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-red-500/40 hover:text-red-500 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                    Hapus
                  </button>
                )}
              </div>
            )}
          </div>
        ) : isOwner ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {target.type === 'project' ? (
              <>
                <div className="space-y-2">
                  <label
                    htmlFor="youtube-url"
                    className="block text-sm font-medium"
                  >
                    Tautan YouTube (Video Demo)
                  </label>
                  <div className="relative">
                    <Youtube
                      className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      id="youtube-url"
                      type="url"
                      value={youtubeInput}
                      onChange={(e) => setYoutubeInput(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="drive-url"
                    className="block text-sm font-medium"
                  >
                    Tautan Google Drive / Repository / Dokumentasi
                  </label>
                  <div className="relative">
                    <FolderOpen
                      className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      id="drive-url"
                      type="url"
                      value={driveInput}
                      onChange={(e) => setDriveInput(e.target.value)}
                      placeholder="https://drive.google.com/drive/folders/..."
                      className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="project-file"
                    className="block text-sm font-medium"
                  >
                    Atau Unggah File Pendukung (Gambar / PDF, Opsional)
                  </label>
                  <label
                    htmlFor="project-file"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-4 py-4 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    <Upload className="size-4 text-primary" aria-hidden="true" />
                    <span>
                      {pendingFile
                        ? pendingFile.name
                        : attachment?.fileName || 'Pilih file gambar atau PDF'}
                    </span>
                    <input
                      id="project-file"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,.pdf"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>
              </>
            ) : target.type === 'project-image' ? (
              <div className="space-y-3">
                <label
                  htmlFor="project-image-file"
                  className="block text-sm font-medium"
                >
                  Unggah Gambar / Screenshot Aplikasi (JPG, PNG, atau WebP — Maks. 10 MB)
                </label>
                {(previewObjectUrl || activeFileUrl) && (
                  <div className="overflow-hidden rounded-2xl border border-border bg-background">
                    <img
                      src={previewObjectUrl || activeFileUrl}
                      alt={target.title}
                      className="max-h-56 w-full object-contain"
                    />
                  </div>
                )}
                <label
                  htmlFor="project-image-file"
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-4 py-6 text-center text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <Upload className="size-5 text-primary" aria-hidden="true" />
                  <span>
                    {pendingFile
                      ? pendingFile.name
                      : attachment?.fileName ||
                        'Klik untuk memilih gambar tampilan aplikasi atau proyek'}
                  </span>
                  <input
                    id="project-image-file"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-1 rounded-xl bg-muted p-1">
                  <button
                    type="button"
                    onClick={() => setInputMode('link')}
                    className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      inputMode === 'link'
                        ? 'bg-surface text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Tautan (Drive / URL)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode('file')}
                    className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      inputMode === 'file'
                        ? 'bg-surface text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Unggah File (Gambar / PDF)
                  </button>
                </div>

                {inputMode === 'link' ? (
                  <div className="space-y-2">
                    <label
                      htmlFor="proof-url"
                      className="block text-sm font-medium"
                    >
                      Tautan Dokumen / Sertifikat
                    </label>
                    <div className="relative">
                      <Link2
                        className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <input
                        id="proof-url"
                        type="url"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="https://drive.google.com/file/d/..."
                        className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <label
                      htmlFor="proof-file"
                      className="block text-sm font-medium"
                    >
                      Unggah File (JPG, PNG, WebP, atau PDF — Maks. 10 MB)
                    </label>
                    <label
                      htmlFor="proof-file"
                      className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-4 py-6 text-center text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                    >
                      <Upload
                        className="size-5 text-primary"
                        aria-hidden="true"
                      />
                      <span>
                        {pendingFile
                          ? pendingFile.name
                          : attachment?.fileName ||
                            'Klik untuk memilih file sertifikat atau bukti kerja'}
                      </span>
                      <input
                        id="proof-file"
                        type="file"
                        accept="image/jpeg,image/png,image/webp,.pdf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>
                )}
              </>
            )}

            {errorMsg && (
              <p className="text-sm font-medium text-red-500" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              {hasSavedContent && (
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted cursor-pointer whitespace-nowrap shrink-0"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}
