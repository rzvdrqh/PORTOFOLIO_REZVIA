import { KeyRound, Lock, ShieldCheck, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import {
  claimOwnerPassword,
  loginOwner,
  type AuthStatus,
} from '../utils/proofStorage';

interface OwnerAuthModalProps {
  open: boolean;
  authStatus: AuthStatus;
  onClose: () => void;
  onAuthenticated: (token: string) => void;
}

export function OwnerAuthModal({
  open,
  authStatus,
  onClose,
  onAuthenticated,
}: OwnerAuthModalProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const isFirstRunClaim = !authStatus.claimed && !authStatus.envConfigured;

  useEffect(() => {
    if (!open) return;
    setPassword('');
    setConfirmPassword('');
    setErrorMsg('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (isFirstRunClaim) {
      if (password.length < 6) {
        setErrorMsg('Kata sandi minimal 6 karakter.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Konfirmasi kata sandi tidak cocok.');
        return;
      }
      setLoading(true);
      try {
        const token = await claimOwnerPassword(password);
        onAuthenticated(token);
        onClose();
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Gagal membuat kata sandi.'
        );
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      const token = await loginOwner(password);
      onAuthenticated(token);
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Kata sandi salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-auth-title"
    >
      <div
        className="card relative w-full max-w-md bg-surface p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
              {isFirstRunClaim ? (
                <ShieldCheck className="size-5" aria-hidden="true" />
              ) : (
                <Lock className="size-5" aria-hidden="true" />
              )}
            </span>
            <div>
              <h3 id="owner-auth-title" className="text-lg font-bold">
                {isFirstRunClaim ? 'Atur Kata Sandi Pemilik' : 'Masuk Mode Pemilik'}
              </h3>
              <p className="text-xs text-muted-foreground">
                {isFirstRunClaim
                  ? 'Pengaturan pertama kali untuk mengunci akses edit hanya bagi Anda.'
                  : 'Hanya pemilik portofolio yang dapat mengisi atau mengubah bukti dan tautan.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted cursor-pointer"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-2">
            <label htmlFor="owner-password" className="block text-sm font-medium">
              {isFirstRunClaim ? 'Buat Kata Sandi Pemilik' : 'Kata Sandi Pemilik'}
            </label>
            <div className="relative">
              <KeyRound
                className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="owner-password"
                type="password"
                required
                autoFocus
                autoComplete={isFirstRunClaim ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  isFirstRunClaim
                    ? 'Minimal 6 karakter'
                    : 'Masukkan kata sandi pemilik'
                }
                className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {isFirstRunClaim && (
            <div className="space-y-2">
              <label
                htmlFor="owner-password-confirm"
                className="block text-sm font-medium"
              >
                Ulangi Kata Sandi
              </label>
              <input
                id="owner-password-confirm"
                type="password"
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ketik ulang kata sandi"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          )}

          {errorMsg && (
            <p className="text-sm font-medium text-red-500" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted cursor-pointer whitespace-nowrap shrink-0"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              {loading
                ? 'Memproses...'
                : isFirstRunClaim
                  ? 'Simpan & Aktifkan'
                  : 'Masuk'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
