import { motion } from 'framer-motion';
import { LUXURY_EASE } from '../utils/motion';

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  className = '',
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: LUXURY_EASE }}
      className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] ${
            isDark ? 'text-red-400' : 'text-brand-red'
          }`}
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1, ease: LUXURY_EASE }}
            className="h-0.5 w-6 origin-left bg-brand-red"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-charcoal-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-charcoal-300' : 'text-charcoal-600'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
