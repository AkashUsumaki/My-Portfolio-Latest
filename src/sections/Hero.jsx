import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NeuralHero = lazy(() => import('../components/NeuralHero'));

export default function Hero({ isDark }) {
  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle ambient gradients beneath 3D scene */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 68% 58% at 72% 45%, rgba(139, 92, 246, 0.16), rgba(8, 8, 18, 0) 70%), radial-gradient(ellipse 46% 42% at 22% 24%, rgba(34, 211, 238, 0.09), rgba(8, 8, 18, 0) 70%)'
            : 'radial-gradient(ellipse 68% 58% at 72% 45%, rgba(109, 40, 217, 0.1), rgba(248, 250, 252, 0) 70%), radial-gradient(ellipse 46% 42% at 22% 24%, rgba(8, 145, 178, 0.08), rgba(248, 250, 252, 0) 70%)',
        }}
      />

      {/* Interactive 3D Neural Network Canvas */}
      <Suspense fallback={null}>
        <NeuralHero isDark={isDark} />
      </Suspense>

      {/* Soft left readability scrim so typography stays crisp over particles */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
        style={{
          background: isDark
            ? 'linear-gradient(95deg, rgba(8,8,18,0.82) 0%, rgba(8,8,18,0.48) 48%, rgba(8,8,18,0.08) 100%)'
            : 'linear-gradient(95deg, rgba(248,250,252,0.88) 0%, rgba(248,250,252,0.52) 48%, rgba(248,250,252,0.08) 100%)',
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Identity Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-neon opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-neon" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]">
                Open to AI Engineer / Developer Internships
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.75rem]">
                {PROFILE.name}
              </h1>
              <p className="mt-3 font-mono text-sm font-medium uppercase tracking-[0.22em] text-gradient-brand sm:text-base">
                {PROFILE.title}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl font-display text-xl font-medium leading-snug text-[var(--text-primary)] sm:text-2xl"
            >
              &ldquo;{PROFILE.headline}&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
            >
              {PROFILE.supportingIntro}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-4 font-mono text-[11px] leading-relaxed text-[var(--text-muted)] sm:text-xs"
            >
              {PROFILE.statusLine}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn-primary">
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="btn-secondary"
              >
                <Download className="h-4 w-4 text-violet-electric dark:text-cyan-neon" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                Let&apos;s Connect
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8 flex items-center gap-3"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Akash K on GitHub"
                className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Akash K on LinkedIn"
                className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Akash K"
                className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Portrait Integration — harmoniously layered with the 3D Neural Core behind it */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[350px]">
              {/* Subtle ambient halo behind portrait */}
              <div
                className="animate-subtle-pulse pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-violet-electric/25 via-indigo-core/15 to-cyan-neon/20 blur-2xl"
                aria-hidden="true"
              />

              <div className="glass-panel relative overflow-hidden rounded-3xl p-2 shadow-glass-light dark:shadow-glass">
                <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-b from-violet-electric/10 via-transparent to-obsidian/30 pt-4 dark:from-midnight/75 dark:via-midnight/35 dark:to-obsidian/90">
                  <img
                    src={PROFILE.profileImage}
                    alt={PROFILE.profileAlt}
                    width="434"
                    height="575"
                    className="relative z-10 mx-auto h-[320px] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(8,8,18,0.45)] sm:h-[360px]"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Bottom soft vignette so portrait settles cleanly into frame */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-white/80 to-transparent dark:from-obsidian/95"
                    aria-hidden="true"
                  />
                </div>

                {/* Minimal info strip */}
                <div className="flex items-center justify-between px-3 py-3">
                  <div>
                    <p className="font-display text-xs font-semibold tracking-wide text-[var(--text-primary)]">
                      {PROFILE.shortName}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">
                      HICET · B.Tech IT
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-neon/25 bg-cyan-neon/10 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-deep dark:text-cyan-neon">
                    <Sparkles className="h-2.5 w-2.5" />
                    CGPA {PROFILE.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)]">
          Scroll to explore
        </span>
        <span className="relative h-9 w-[1px] overflow-hidden bg-[var(--border-subtle)]">
          <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-cyan-neon to-violet-electric" />
        </span>
      </a>
    </section>
  );
}
