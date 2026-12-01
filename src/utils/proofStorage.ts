export interface ProofAttachment {
  id: string;
  mode: 'link' | 'file';
  url?: string;
  youtubeUrl?: string;
  driveUrl?: string;
  fileUrl?: string;
  fileName?: string;
  mimeType?: string;
  updatedAt: number;
}

export interface AuthStatus {
  envConfigured: boolean;
  claimed: boolean;
  authenticated: boolean;
}

export function isSafeHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeUploadUrl(url?: string): boolean {
  if (!url) return false;
  return /^\/api\/uploads\/[a-f0-9-]+\.(jpg|jpeg|png|webp|pdf)$/i.test(url);
}

async function parseJsonSafe<T>(res: Response): Promise<T | null> {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getAuthStatus(token: string | null): Promise<AuthStatus> {
  try {
    const res = await fetch('/api/auth/status', {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!res.ok) {
      return { envConfigured: false, claimed: false, authenticated: false };
    }
    const data = await parseJsonSafe<AuthStatus>(res);
    return (
      data ?? { envConfigured: false, claimed: false, authenticated: false }
    );
  } catch {
    return { envConfigured: false, claimed: false, authenticated: false };
  }
}

export async function claimOwnerPassword(password: string): Promise<string> {
  const res = await fetch('/api/auth/claim', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = await parseJsonSafe<{ token?: string; error?: string }>(res);
  if (!res.ok || !data?.token) {
    throw new Error(
      data?.error ||
        'Server backend tidak tersedia pada hosting statis. Jalankan dengan server Node (npm start) untuk Mode Pemilik.'
    );
  }
  return data.token;
}

export async function loginOwner(password: string): Promise<string> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = await parseJsonSafe<{ token?: string; error?: string }>(res);
  if (!res.ok || !data?.token) {
    throw new Error(
      data?.error ||
        (res.status === 404
          ? 'Server backend tidak tersedia pada hosting statis. Jalankan dengan server Node (npm start) untuk Mode Pemilik.'
          : 'Kata sandi tidak valid.')
    );
  }
  return data.token;
}

export async function getAllAttachments(): Promise<
  Record<string, ProofAttachment>
> {
  try {
    const res = await fetch('/api/proofs');
    if (!res.ok) return {};
    return (await parseJsonSafe<Record<string, ProofAttachment>>(res)) ?? {};
  } catch {
    return {};
  }
}

export async function uploadProofFile(
  file: File,
  token: string
): Promise<{ fileUrl: string; fileName: string; mimeType: string }> {
  const dataBase64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      fileName: file.name,
      mimeType: file.type,
      dataBase64,
    }),
  });
  const data = await parseJsonSafe<{
    fileUrl?: string;
    fileName?: string;
    mimeType?: string;
    error?: string;
  }>(res);
  if (!res.ok || !data?.fileUrl) {
    throw new Error(data?.error || 'Gagal mengunggah file.');
  }
  return {
    fileUrl: data.fileUrl,
    fileName: data.fileName || file.name,
    mimeType: data.mimeType || file.type,
  };
}

export async function saveAttachment(
  attachment: Omit<ProofAttachment, 'updatedAt'>,
  token: string
): Promise<ProofAttachment> {
  const res = await fetch(`/api/proofs/${encodeURIComponent(attachment.id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(attachment),
  });
  const data = await parseJsonSafe<{
    attachment?: ProofAttachment;
    error?: string;
  }>(res);
  if (!res.ok || !data?.attachment) {
    throw new Error(data?.error || 'Gagal menyimpan bukti.');
  }
  return data.attachment;
}

export async function deleteAttachment(
  id: string,
  token: string
): Promise<void> {
  const res = await fetch(`/api/proofs/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    const data = await parseJsonSafe<{ error?: string }>(res);
    throw new Error(data?.error || 'Gagal menghapus bukti.');
  }
}
