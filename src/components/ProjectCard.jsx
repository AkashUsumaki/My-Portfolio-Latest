import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Github, Sparkles } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

const ACCENT_STYLES = {
  violet: 'text-violet-deep dark:text-violet-electric border-violet-electric/25 bg-violet-electric/10',
  cyan: 'text-cyan-deep dark:text-cyan-neon border-cyan-neon/25 bg-cyan-neon/10',
  indigo: 'text-indigo-core dark:text-indigo-300 border-indigo-core/25 bg-indigo-core/10',
};

export default function ProjectCard({ project, index = 0 }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel glass-card-hover flex h-full flex-col rounded-2xl p-5 sm:p-6"
    >
      {/* Abstract Visual */}
      <ProjectVisual type={project.visualType} />

      {/* Meta Row */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium tracking-wider text-[var(--text-muted)]">
          {project.index} · {project.date}
        </span>
        {project.badge && (
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${
              ACCENT_STYLES[project.accent] || ACCENT_STYLES.violet
            }`}
          >
            <Sparkles className="h-2.5 w-2.5" />
            {project.badge}
          </span>
        )}
      </div>

      {/* Heading */}
      <div className="mt-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-violet-deep dark:text-cyan-neon">
          {project.category}
        </p>
        <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
          {project.title}
        </h3>
      </div>

      {/* Description */}
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        {project.description}
      </p>

      {/* Expandable Architecture Highlights */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-violet-electric dark:hover:text-cyan-neon"
        >
          <span>{expanded ? 'Hide highlights' : 'Key highlights'}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 space-y-2 overflow-hidden border-l border-violet-electric/30 pl-3.5 text-xs leading-relaxed text-[var(--text-secondary)]"
            >
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Tech Stack */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-[var(--border-subtle)] bg-slate-900/5 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] dark:bg-white/[0.04]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-auto flex items-center gap-3 pt-6">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-slate-900/5 px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-all hover:border-[var(--border-hover)] hover:bg-violet-electric/10 dark:bg-white/[0.04]"
          aria-label={`View ${project.title} source code on GitHub`}
        >
          <Github className="h-4 w-4" />
          View on GitHub
        </a>
      </div>
    </motion.article>
  );
}
