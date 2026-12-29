import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EXPERIENCE } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          description="Hands-on engineering experience applying full-stack fundamentals and AI-assisted development workflows."
        />

        <div className="relative ml-2 border-l border-violet-electric/30 pl-6 sm:ml-4 sm:pl-10">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-card-hover relative rounded-2xl p-6 sm:p-8"
            >
              {/* Timeline node */}
              <span
                className="absolute -left-[33px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-neon bg-white dark:bg-obsidian sm:-left-[49px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-electric" />
              </span>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-violet-deep dark:text-cyan-neon">
                    <Briefcase className="h-3.5 w-3.5" />
                    {item.company}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-slate-900/5 px-3 py-1 font-mono text-xs text-[var(--text-secondary)] dark:bg-white/[0.04]">
                    <Calendar className="h-3 w-3 text-violet-electric dark:text-cyan-neon" />
                    {item.duration}
                  </span>
                  <span className="rounded-full border border-violet-electric/25 bg-violet-electric/10 px-3 py-1 font-mono text-xs font-medium text-violet-deep dark:text-violet-electric">
                    {item.length}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {item.highlights.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-deep dark:text-cyan-neon" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border-subtle)] bg-slate-900/5 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] dark:bg-white/[0.04]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
