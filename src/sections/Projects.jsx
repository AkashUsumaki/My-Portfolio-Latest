import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.filterGroup === filter);
  }, [filter]);

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected Works — Engineering Ideas into Reality."
            description="Practical AI, machine learning, full-stack, and interactive 3D web projects built from end to end."
          />

          <div
            role="tablist"
            aria-label="Filter projects"
            className="mb-12 flex flex-wrap gap-2 md:mb-16"
          >
            {PROJECT_FILTERS.map((item) => {
              const isSelected = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(item)}
                  className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-white'
                      : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-violet-electric to-indigo-core"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
