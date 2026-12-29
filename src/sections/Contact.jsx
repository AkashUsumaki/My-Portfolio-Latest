import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Have an Idea? Let's Build Something Intelligent."
          description="I'm always interested in exploring innovative ideas, collaborating on meaningful projects and connecting with people passionate about technology."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-electric/12 text-violet-deep dark:text-cyan-neon">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate font-display text-sm font-semibold text-[var(--text-primary)] hover:text-violet-electric dark:hover:text-cyan-neon"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-neon/12 text-cyan-deep dark:text-cyan-neon">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </p>
                  <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                    in/akashkasiit
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-core/12 text-indigo-core dark:text-violet-electric">
                  <Github className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub
                  </p>
                  <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                    github.com/AkashUsumaki
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            </a>

            {/* Resume CTA */}
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Curriculum Vitae
              </p>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Download my latest resume covering AI/ML projects, full-stack internship experience, education, and certifications.
              </p>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="btn-secondary mt-4 w-full justify-center"
              >
                <Download className="h-4 w-4 text-violet-electric dark:text-cyan-neon" />
                Download Resume (PDF)
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
