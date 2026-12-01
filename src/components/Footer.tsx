import { Heart, Lock, LogOut, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface FooterProps {
  isOwner: boolean;
  onOpenOwnerAuth: () => void;
  onLogoutOwner: () => void;
}

export function Footer({
  isOwner,
  onOpenOwnerAuth,
  onLogoutOwner,
}: FooterProps) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <a
            href="#beranda"
            className="font-heading text-2xl font-bold text-brand"
          >
            {PROFILE.brand}
          </a>
          <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
            {PROFILE.role} asal Semarang, Indonesia. Mengembangkan solusi
            digital yang fungsional dan bermakna.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="text-sm font-semibold">Navigasi</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold">Terhubung</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2 hover:text-primary"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {PROFILE.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-2 hover:text-primary"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                {PROFILE.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 {PROFILE.fullName}. Semua hak dilindungi.</p>
          <div className="flex flex-wrap items-center gap-4">
            <p className="flex items-center gap-1.5">
              Dibuat dengan{' '}
              <Heart
                className="size-4 fill-primary text-primary"
                aria-label="cinta"
              />{' '}
              di Semarang
            </p>
            {isOwner ? (
              <button
                type="button"
                onClick={onLogoutOwner}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                Keluar Mode Pemilik
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenOwnerAuth}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary cursor-pointer whitespace-nowrap shrink-0"
              >
                <Lock className="size-3.5" aria-hidden="true" />
                Mode Pemilik
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
