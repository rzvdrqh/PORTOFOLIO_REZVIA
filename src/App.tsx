import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ProofModal, type ProofModalTarget } from './components/ProofModal';
import { Skills } from './components/Skills';
import { TimelineSection } from './components/TimelineSection';
import { EDUCATIONS, EXPERIENCES } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
    }
    return 'light';
  });

  const [modalTarget, setModalTarget] = useState<ProofModalTarget | null>(null);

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
          onSelectProof={(item) =>
            setModalTarget({
              id: item.id,
              type: 'experience',
              title: item.title,
              subtitle: `${item.organization} · ${item.period}`,
              description: item.description,
              items: item.highlights,
              url: item.proofUrl,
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
          onSelectCertificate={(item) =>
            setModalTarget({
              id: item.id,
              type: 'certificate',
              title: item.title,
              subtitle: `${'organization' in item ? item.organization : item.issuer} · ${item.period}`,
              description: item.description,
              url: item.certificateUrl,
            })
          }
        />
        <Skills />
        <Projects
          onSelectProject={(project) =>
            setModalTarget({
              id: project.id,
              type: 'project',
              title: project.title,
              subtitle: project.subtitle,
              description: project.description,
              stack: project.stack,
              items: project.features,
              previewImage: project.previewImage,
              youtubeUrl: project.youtubeUrl,
              driveUrl: project.driveUrl,
            })
          }
        />
        <Contact />
      </main>
      <Footer />

      <ProofModal
        target={modalTarget}
        onClose={() => setModalTarget(null)}
      />
    </div>
  );
}
