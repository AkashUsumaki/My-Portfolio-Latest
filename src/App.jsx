import { MotionConfig } from 'framer-motion';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import { useTheme } from './hooks/useTheme';
import About from './sections/About';
import Achievements from './sections/Achievements';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Architectural subtle backdrop textures */}
        <div
          className="architectural-grid pointer-events-none fixed inset-0 z-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="neural-dots pointer-events-none fixed inset-0 z-0 opacity-45"
          aria-hidden="true"
        />
        <ParticleBackground isDark={isDark} />

        <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10">
          <Hero isDark={isDark} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
