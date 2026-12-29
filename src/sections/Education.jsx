import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION } from '../data/experience';

export default function Education() {
  return (
    <section id="education" className="relative z-10 py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-slate-900/5 dark:bg-white/[0.04]">
                    <GraduationCap className="h-5 w-5 text-violet-electric dark:text-cyan-neon" />
                  </span>
                  <div className="rounded-xl border border-cyan-neon/25 bg-cyan-neon/10 px-3.5 py-1.5 text-right">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-deep dark:text-cyan-neon">
                      {edu.scoreLabel}
                    </p>
                    <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {edu.score}
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {edu.period}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
              </div>

              <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                {edu.focus}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
