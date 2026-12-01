import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="kontak" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Hubungi Saya
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Mari berkolaborasi
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Punya proyek menarik atau ingin sekadar ngobrol? Kirim pesan kapan
            saja.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="card p-6 sm:p-8">
            <h3 className="text-xl font-bold">Info Kontak</h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              Saya selalu terbuka untuk diskusi proyek baru atau peluang
              kolaborasi kreatif.
            </p>

            <ul className="mt-6 space-y-4">
              <li className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    rel="noreferrer"
                    className="block break-words font-semibold hover:text-primary"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    Telepon / WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${PROFILE.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block break-words font-semibold hover:text-primary"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Lokasi</p>
                  <p className="font-semibold">{PROFILE.location}</p>
                </div>
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium block">
                  Nama
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama lengkap"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium block">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium block">
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritakan proyek atau pertanyaan Anda..."
                className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5 sm:w-auto cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="size-4" aria-hidden="true" />
              Kirim via Email
            </button>

            <p className="text-sm text-muted-foreground" role="status">
              {submitted
                ? 'Aplikasi email Anda telah dibuka dengan pesan yang sudah terisi.'
                : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
