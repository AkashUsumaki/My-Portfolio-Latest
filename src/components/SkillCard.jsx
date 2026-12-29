import { motion } from 'framer-motion';

export default function SkillCard({ name, categoryLabel, accentClass = 'from-violet-electric to-cyan-neon', index = 0 }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.018, 0.22), ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel glass-card-hover group relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3"
    >
      <span
        className={`h-2 w-2 shrink-0 rounded-full bg-gradient-to-br ${accentClass} opacity-80 transition-transform duration-300 group-hover:scale-125`}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-sm font-medium text-[var(--text-primary)]">
          {name}
        </p>
        {categoryLabel && (
          <p className="truncate font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {categoryLabel}
          </p>
        )}
      </div>
      <span
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-violet-electric/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
    </motion.div>
  );
}
