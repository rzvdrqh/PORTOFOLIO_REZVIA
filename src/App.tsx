import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OwnerAuthModal } from './components/OwnerAuthModal';
import { Projects } from './components/Projects';
import { ProofModal, type ProofModalTarget } from './components/ProofModal';
import { Skills } from './components/Skills';
import { TimelineSection } from './components/TimelineSection';
import { EDUCATIONS, EXPERIENCES } from './data/portfolio';
import {
  deleteAttachment,
  getAllAttachments,
  getAuthStatus,
  saveAttachment,
  type AuthStatus,
  type ProofAttachment,
} from './utils/proofStorage';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
    }
    return 'light';
  });

  const [attachments, setAttachments] = useState<
    Record<string, ProofAttachment>
  >({});
  const [modalTarget, setModalTarget] = useState<ProofModalTarget | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatus>({
    envConfigured: false,
    claimed: false,
    authenticated: false,
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const isOwner = Boolean(authToken && authStatus.authenticated);

  useEffect(() => {
    getAllAttachments().then(setAttachments);
    getAuthStatus(null).then(setAuthStatus);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAuthenticated = async (token: string) => {
    setAuthToken(token);
    const status = await getAuthStatus(token);
    setAuthStatus(status);
  };

  const handleLogoutOwner = () => {
    setAuthToken(null);
    setAuthStatus((prev) => ({ ...prev, authenticated: false }));
  };

  const handleOpenOwnerAuth = async () => {
    const status = await getAuthStatus(authToken);
    setAuthStatus(status);
    setAuthModalOpen(true);
  };

  const handleSaveAttachment = async (
    attachment: Omit<ProofAttachment, 'updatedAt'>
  ) => {
    if (!authToken) {
      throw new Error('Silakan masuk Mode Pemilik terlebih dahulu.');
    }
    const saved = await saveAttachment(attachment, authToken);
    setAttachments((prev) => ({
      ...prev,
      [saved.id]: saved,
    }));
  };

  const handleDeleteAttachment = async (id: string) => {
    if (!authToken) {
      throw new Error('Silakan masuk Mode Pemilik terlebih dahulu.');
    }
    await deleteAttachment(id, authToken);
    setAttachments((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <TimelineSection
          id="pengalaman"
          eyebrow="Pengalaman Kerja"
          title="Perjalanan Profesional"
          description="Jejak karier dan kontribusi saya dalam pelayanan serta pengembangan web."
          items={EXPERIENCES}
          icon="briefcase"
          isOwner={isOwner}
          attachments={attachments}
          onSelectProof={(item) =>
            setModalTarget({
              id: item.id,
              type: 'experience',
              title: item.title,
              subtitle: `${item.organization} · ${item.period}`,
              defaultUrl: item.proofUrl,
            })
          }
        />
        <TimelineSection
          id="pendidikan"
          eyebrow="Pendidikan"
          title="Riwayat Akademik"
          description="Latar belakang pendidikan formal yang membentuk fondasi keahlian saya."
          items={EDUCATIONS}
          icon="graduation"
          tintedBackground
        />
        <Achievements
          isOwner={isOwner}
          attachments={attachments}
          onSelectCertificate={(item) =>
            setModalTarget({
              id: item.id,
              type: 'certificate',
              title: item.title,
              subtitle: `${'organization' in item ? item.organization : item.issuer} · ${item.period}`,
              defaultUrl: item.certificateUrl,
            })
          }
        />
        <Skills />
        <Projects
          isOwner={isOwner}
          attachments={attachments}
          onSelectProjectLinks={(project) =>
            setModalTarget({
              id: project.id,
              type: 'project',
              title: project.title,
              subtitle: project.subtitle,
              defaultYoutubeUrl: project.youtubeUrl,
              defaultDriveUrl: project.driveUrl,
            })
          }
          onSelectProjectImage={(project) =>
            setModalTarget({
              id: `${project.id}-image`,
              type: 'project-image',
              title: project.title,
              subtitle: project.subtitle,
            })
          }
        />
        <Contact />
      </main>
      <Footer
        isOwner={isOwner}
        onOpenOwnerAuth={handleOpenOwnerAuth}
        onLogoutOwner={handleLogoutOwner}
      />

      <ProofModal
        isOwner={isOwner}
        authToken={authToken}
        target={modalTarget}
        attachment={modalTarget ? attachments[modalTarget.id] : undefined}
        onClose={() => setModalTarget(null)}
        onSave={handleSaveAttachment}
        onDelete={handleDeleteAttachment}
      />

      <OwnerAuthModal
        open={authModalOpen}
        authStatus={authStatus}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />
    </div>
  );
}
