import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  BrainCircuit,
  Code2,
  Layout,
  Server,
  Database,
  BarChart3,
  Wrench,
};

const ACCENT_MAP = {
  'ai-engineering': 'from-violet-electric to-cyan-neon',
  languages: 'from-indigo-core to-violet-electric',
  frontend: 'from-cyan-neon to-indigo-core',
  backend: 'from-violet-electric to-indigo-core',
  databases: 'from-cyan-neon to-violet-electric',
  'data-science': 'from-indigo-core to-cyan-neon',
  tools: 'from-violet-electric to-cyan-neon',
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('ai-engineering');

  const currentTab = useMemo(
    () => SKILL_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'all') {
      const seen = new Set();
      return SKILL_CATEGORIES.flatMap((cat) =>
        cat.skills
          .filter((skill) => {
            if (seen.has(skill)) return false;
            seen.add(skill);
            return true;
          })
          .map((skill) => ({
            name: skill,
            categoryId: cat.id,
            categoryLabel: cat.shortLabel,
          }))
      );
    }
    return (currentTab?.skills || []).map((skill) => ({
      name: skill,
      categoryId: currentTab.id,
      categoryLabel: currentTab.shortLabel,
    }));
  }, [activeCategory, currentTab]);

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Tools & Technologies I Build With."
          description="Organized across AI engineering, full-stack systems, databases, and data workflows — focused on practical engineering capability."
        />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors ${
              activeCategory === 'all'
                ? 'text-white'
                : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {activeCategory === 'all' && (
              <motion.span
                layoutId="skill-tab-pill"
                className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-violet-electric to-indigo-core"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">All Skills</span>
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  isSelected
                    ? 'text-white'
                    : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-violet-electric to-indigo-core"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" />
                  {category.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Summary */}
        {currentTab && (
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              <span className="font-display font-semibold text-[var(--text-primary)]">
                {currentTab.label}:
              </span>{' '}
              {currentTab.description}
            </p>
            <span className="font-mono text-[11px] uppercase tracking-wider text-violet-deep dark:text-cyan-neon">
              {currentTab.skills.length} items
            </span>
          </motion.div>
        )}

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => (
              <SkillCard
                key={`${skill.categoryId}-${skill.name}`}
                name={skill.name}
                categoryLabel={activeCategory === 'all' ? skill.categoryLabel : undefined}
                accentClass={ACCENT_MAP[skill.categoryId]}
                index={idx}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
