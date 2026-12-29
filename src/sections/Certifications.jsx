import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { CERTIFICATIONS } from '../data/certifications';

export default function Certifications() {
  return (
    <section id="certifications" className="relative z-10 py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous Learning & Credentials"
          description="Foundational and specialized coursework completed across AI, machine learning, programming, cloud, and cybersecurity."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={`${cert.title}-${cert.issuer}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.28), ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-card-hover flex h-full flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-electric/20 to-cyan-neon/20 font-display text-xs font-bold tracking-wider text-violet-deep dark:text-cyan-neon">
                    {cert.monogram}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {cert.domain}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
                <Award className="h-3.5 w-3.5 text-violet-electric dark:text-cyan-neon" />
                <span>{cert.issuer}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
