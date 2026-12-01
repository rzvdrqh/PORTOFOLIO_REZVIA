import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const PROOFS_FILE = path.resolve(DATA_DIR, 'proofs.json');
const ADMIN_FILE = path.resolve(DATA_DIR, 'admin.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

interface StoredAdmin {
  salt: string;
  hash: string;
  createdAt: number;
}

interface StoredProof {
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

function ensureDirs(): void {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(PROOFS_FILE)) {
    fs.writeFileSync(PROOFS_FILE, JSON.stringify({}, null, 2), 'utf8');
  }
}

function readProofs(): Record<string, StoredProof> {
  ensureDirs();
  try {
    const raw = fs.readFileSync(PROOFS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeProofs(proofs: Record<string, StoredProof>): void {
  ensureDirs();
  const tmpFile = `${PROOFS_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(proofs, null, 2), 'utf8');
  fs.renameSync(tmpFile, PROOFS_FILE);
}

function readAdmin(): StoredAdmin | null {
  try {
    if (!fs.existsSync(ADMIN_FILE)) return null;
    const raw = fs.readFileSync(ADMIN_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredAdmin;
    if (parsed?.salt && parsed?.hash) return parsed;
    return null;
  } catch {
    return null;
  }
}

function isValidHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isValidLocalUploadUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  return /^\/api\/uploads\/[a-f0-9-]+\.(jpg|jpeg|png|webp|pdf)$/i.test(
    value.trim()
  );
}

function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ role: 'owner', exp: Date.now() + TOKEN_TTL_MS })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return (
      decoded.role === 'owner' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function extractBearer(req: Request): string | undefined {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return undefined;
  return header.slice(7).trim();
}

function requireOwner(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearer(req);
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Akses ditolak. Hanya pemilik portofolio yang dapat mengubah data.' });
    return;
  }
  next();
}

const ALLOWED_MIME_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

function hasValidMagicBytes(buf: Buffer, mimeType: string): boolean {
  if (buf.length < 4) return false;
  if (mimeType === 'image/png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  }
  if (mimeType === 'image/jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mimeType === 'image/webp') {
    return (
      buf.length >= 12 &&
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (mimeType === 'application/pdf') {
    return buf.subarray(0, 4).toString('ascii') === '%PDF';
  }
  return false;
}

const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function checkLoginRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 15) return false;
  entry.count += 1;
  return true;
}

async function startServer(): Promise<void> {
  ensureDirs();
  const app = express();
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/auth/status', (req: Request, res: Response) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const admin = readAdmin();
    const authenticated = verifySessionToken(extractBearer(req));
    res.json({
      envConfigured: Boolean(envPass),
      claimed: Boolean(envPass || admin),
      authenticated,
    });
  });

  app.post('/api/auth/claim', (req: Request, res: Response) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      res.status(403).json({
        error: 'Passcode pemilik sudah dikonfigurasi melalui environment server.',
      });
      return;
    }
    if (readAdmin()) {
      res.status(409).json({
        error: 'Kata sandi pemilik sudah pernah dibuat. Silakan masuk menggunakan kata sandi tersebut.',
      });
      return;
    }

    const password =
      typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({
        error: 'Kata sandi harus terdiri dari 6 sampai 128 karakter.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    const record: StoredAdmin = { salt, hash, createdAt: Date.now() };

    try {
      fs.writeFileSync(ADMIN_FILE, JSON.stringify(record, null, 2), {
        encoding: 'utf8',
        flag: 'wx',
      });
    } catch {
      res.status(409).json({
        error: 'Kata sandi pemilik sudah pernah dibuat.',
      });
      return;
    }

    res.json({ token: createSessionToken() });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkLoginRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Terlalu banyak percobaan masuk. Coba lagi beberapa menit lagi.',
      });
      return;
    }

    const password =
      typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Kata sandi wajib diisi.' });
      return;
    }

    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      const a = crypto.createHash('sha256').update(password).digest();
      const b = crypto.createHash('sha256').update(envPass).digest();
      if (!crypto.timingSafeEqual(a, b)) {
        res.status(401).json({ error: 'Kata sandi salah.' });
        return;
      }
      res.json({ token: createSessionToken() });
      return;
    }

    const admin = readAdmin();
    if (!admin) {
      res.status(400).json({
        error: 'Kata sandi pemilik belum dibuat. Silakan buat kata sandi terlebih dahulu.',
      });
      return;
    }

    const derived = crypto.scryptSync(password, admin.salt, 64);
    const storedHash = Buffer.from(admin.hash, 'hex');
    if (
      derived.length !== storedHash.length ||
      !crypto.timingSafeEqual(derived, storedHash)
    ) {
      res.status(401).json({ error: 'Kata sandi salah.' });
      return;
    }

    res.json({ token: createSessionToken() });
  });

  app.get('/api/proofs', (_req: Request, res: Response) => {
    res.json(readProofs());
  });

  app.get('/api/uploads/:filename', (req: Request, res: Response) => {
    const rawParam = Array.isArray(req.params.filename)
      ? req.params.filename[0]
      : req.params.filename;
    if (!/^[a-f0-9-]+\.(jpg|jpeg|png|webp|pdf)$/i.test(rawParam || '')) {
      res.status(400).json({ error: 'Nama file tidak valid.' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, rawParam);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'File tidak ditemukan.' });
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(resolved);
  });

  app.post('/api/upload', requireOwner, (req: Request, res: Response) => {
    const fileName =
      typeof req.body?.fileName === 'string'
        ? req.body.fileName.replace(/[^\w.\- ()]/g, '_').slice(0, 120)
        : 'dokumen';
    const mimeType =
      typeof req.body?.mimeType === 'string' ? req.body.mimeType : '';
    const dataBase64 =
      typeof req.body?.dataBase64 === 'string' ? req.body.dataBase64 : '';

    const ext = ALLOWED_MIME_EXT[mimeType];
    if (!ext) {
      res.status(400).json({
        error: 'Format file harus JPG, PNG, WebP, atau PDF.',
      });
      return;
    }

    const cleanBase64 = dataBase64.includes(',')
      ? dataBase64.split(',')[1]
      : dataBase64;
    const buffer = Buffer.from(cleanBase64, 'base64');

    if (buffer.length === 0 || buffer.length > 10 * 1024 * 1024) {
      res.status(400).json({ error: 'Ukuran file maksimal 10 MB.' });
      return;
    }

    if (!hasValidMagicBytes(buffer, mimeType)) {
      res.status(400).json({
        error: 'Isi file tidak cocok dengan format gambar atau PDF yang diizinkan.',
      });
      return;
    }

    const storedName = `${crypto.randomUUID()}.${ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, storedName);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Jalur file tidak valid.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.json({
      fileUrl: `/api/uploads/${storedName}`,
      fileName,
      mimeType,
    });
  });

  app.put('/api/proofs/:id', requireOwner, (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!/^[a-z0-9-]+$/i.test(id || '') || (id?.length ?? 0) > 64) {
      res.status(400).json({ error: 'ID item tidak valid.' });
      return;
    }

    const mode = req.body?.mode === 'file' ? 'file' : 'link';
    const url = req.body?.url ? String(req.body.url).trim() : undefined;
    const youtubeUrl = req.body?.youtubeUrl
      ? String(req.body.youtubeUrl).trim()
      : undefined;
    const driveUrl = req.body?.driveUrl
      ? String(req.body.driveUrl).trim()
      : undefined;
    const fileUrl = req.body?.fileUrl
      ? String(req.body.fileUrl).trim()
      : undefined;
    const fileName = req.body?.fileName
      ? String(req.body.fileName).slice(0, 120)
      : undefined;
    const mimeType = req.body?.mimeType
      ? String(req.body.mimeType).slice(0, 64)
      : undefined;

    if (url && !isValidHttpUrl(url)) {
      res.status(400).json({ error: 'Tautan harus menggunakan http:// atau https://.' });
      return;
    }
    if (youtubeUrl && !isValidHttpUrl(youtubeUrl)) {
      res.status(400).json({ error: 'Tautan YouTube harus menggunakan http:// atau https://.' });
      return;
    }
    if (driveUrl && !isValidHttpUrl(driveUrl)) {
      res.status(400).json({ error: 'Tautan Drive harus menggunakan http:// atau https://.' });
      return;
    }
    if (fileUrl && !isValidLocalUploadUrl(fileUrl)) {
      res.status(400).json({ error: 'Tautan file unggahan tidak valid.' });
      return;
    }

    if (!url && !youtubeUrl && !driveUrl && !fileUrl) {
      res.status(400).json({ error: 'Minimal satu tautan atau file wajib diisi.' });
      return;
    }

    const proofs = readProofs();
    const prev = proofs[id];
    if (
      prev?.fileUrl &&
      prev.fileUrl !== fileUrl &&
      isValidLocalUploadUrl(prev.fileUrl)
    ) {
      const oldName = path.basename(prev.fileUrl);
      const oldPath = path.resolve(UPLOADS_DIR, oldName);
      if (oldPath.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    const attachment: StoredProof = {
      id,
      mode,
      url,
      youtubeUrl,
      driveUrl,
      fileUrl,
      fileName,
      mimeType,
      updatedAt: Date.now(),
    };

    proofs[id] = attachment;
    writeProofs(proofs);
    res.json({ ok: true, attachment });
  });

  app.delete('/api/proofs/:id', requireOwner, (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!/^[a-z0-9-]+$/i.test(id || '')) {
      res.status(400).json({ error: 'ID item tidak valid.' });
      return;
    }

    const proofs = readProofs();
    const existing = proofs[id];
    if (existing?.fileUrl && isValidLocalUploadUrl(existing.fileUrl)) {
      const fileName = path.basename(existing.fileUrl);
      const filePath = path.resolve(UPLOADS_DIR, fileName);
      if (filePath.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    delete proofs[id];
    writeProofs(proofs);
    res.json({ ok: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
