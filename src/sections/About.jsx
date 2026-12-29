import { motion } from 'framer-motion';
import { BrainCircuit, Code2, GraduationCap, Layers, MapPin, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../data/profile';

const INFO_CARDS = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.Tech Information Technology',
    detail: 'HICET, Coimbatore',
    accent: 'text-violet-electric',
  },
  {
    icon: Sparkles,
    label: 'Academic Standing',
    value: 'CGPA: 9.1',
    detail: 'Consistent academic excellence',
    accent: 'text-cyan-neon',
  },
  {
    icon: BrainCircuit,
    label: 'Core Focus',
    value: 'AI Engineering & ML',
    detail: 'Generative AI, NLP & PyTorch',
    accent: 'text-violet-electric',
  },
  {
    icon: Layers,
    label: 'Product Engineering',
    value: 'Full Stack Development',
    detail: 'React, Node.js, FastAPI & PostgreSQL',
    accent: 'text-cyan-neon',
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Beyond Code, Building Intelligence."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-6"
          >
            <p className="text-lg font-medium leading-relaxed text-[var(--text-primary)]">
              I&apos;m Akash K, a B.Tech Information Technology student at Hindusthan College of Engineering and Technology, Coimbatore. I&apos;m passionate about Artificial Intelligence, Machine Learning, Generative AI and Full Stack Development.
            </p>
            <p>
              I enjoy developing intelligent applications that solve real-world challenges, combining AI capabilities with scalable backend systems and intuitive user interfaces.
            </p>
            <p>
              My journey involves continuous learning, experimentation and transforming technical ideas into practical digital products.
            </p>

            <div className="flex items-center gap-2 pt-2 font-mono text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-cyan-neon" />
              <span>{PROFILE.location}</span>
            </div>

            {/* Areas of Interest */}
            <div className="pt-4">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Areas of Interest
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <Code2 className="h-3 w-3 text-violet-electric dark:text-cyan-neon" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Architectural Info Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {INFO_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-panel glass-card-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-slate-900/5 dark:bg-white/[0.04]">
                    <Icon className={`h-5 w-5 ${card.accent}`} />
                  </div>
                  <div className="mt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {card.label}
                    </p>
                    <p className="mt-1.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                      {card.value}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {card.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
