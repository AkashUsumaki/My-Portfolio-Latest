import { motion } from 'framer-motion';
import { Rocket, Trophy } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ACHIEVEMENTS } from '../data/experience';

export default function Achievements() {
  return (
    <section id="achievements" className="relative z-10 py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Hackathons & Achievements"
          title="Building Under Real-World Constraints."
          description="National hackathons, campus ideathons, and technical competitions focused on rapid prototyping and collaborative innovation."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.featured ? Trophy : Rocket;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: Math.min(idx * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
                className={`glass-panel glass-card-hover flex h-full flex-col rounded-2xl p-6 ${
                  item.featured
                    ? 'border-violet-electric/30 bg-gradient-to-br from-violet-electric/[0.06] to-cyan-neon/[0.04]'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] ${
                      item.featured
                        ? 'bg-gradient-to-br from-violet-electric/20 to-cyan-neon/20 text-violet-deep dark:text-cyan-neon'
                        : 'bg-slate-900/5 text-[var(--text-secondary)] dark:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.type}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-violet-deep dark:text-cyan-neon">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
