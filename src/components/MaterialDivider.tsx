import React from 'react';
import { motion } from 'motion/react';

export type DividerVariant = 'scallop' | 'diamond' | 'squircle' | 'trio';

interface MaterialDividerProps {
  variant?: DividerVariant;
}

export const MaterialDivider: React.FC<MaterialDividerProps> = ({ variant = 'scallop' }) => {
  return (
    <div
      aria-hidden="true"
      className="py-2 flex items-center justify-center gap-4 select-none overflow-hidden"
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'right center' }}
        className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--md-outline)] to-[var(--md-outline)] opacity-75"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.72, rotate: -18 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="w-9 h-9 rounded-[13px] bg-[var(--md-surface-container)] flex items-center justify-center text-[var(--md-primary)] shrink-0"
      >
        {variant === 'scallop' && (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
            <path d="M12 2.5C13.6 2.5 14.5 4.2 16 4.8C17.5 5.4 19.3 4.8 20.3 6C21.3 7.2 20.6 9 21.1 10.5C21.6 12 22.8 13.3 22.4 14.8C22 16.3 20.3 17 19.4 18.3C18.5 19.6 18.8 21.5 17.4 22.2C16 22.9 14.4 21.8 12.8 21.9C11.2 22 9.7 23.1 8.2 22.5C6.7 21.9 6.7 20 5.7 18.8C4.7 17.6 2.9 17.1 2.4 15.6C1.9 14.1 3 12.6 3.3 11C3.6 9.4 2.7 7.7 3.6 6.4C4.5 5.1 6.4 5.5 7.8 4.8C9.2 4.1 10.4 2.5 12 2.5Z" />
          </svg>
        )}
        {variant === 'diamond' && (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
            <rect
              x="12"
              y="3.5"
              width="12"
              height="12"
              rx="3.5"
              transform="rotate(45 12 3.5)"
              fill="currentColor"
            />
          </svg>
        )}
        {variant === 'squircle' && (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
            <rect
              x="4"
              y="4"
              width="16"
              height="16"
              rx="5.5"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <rect x="9" y="9" width="6" height="6" rx="2" fill="currentColor" />
          </svg>
        )}
        {variant === 'trio' && (
          <svg viewBox="0 0 24 24" className="w-5 h-4" fill="currentColor">
            <rect x="2" y="9.5" width="5" height="5" rx="2.5" opacity="0.55" />
            <rect x="9" y="8" width="6" height="8" rx="3" />
            <rect x="17" y="9.5" width="5" height="5" rx="2.5" opacity="0.55" />
          </svg>
        )}
      </motion.div>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--md-outline)] to-[var(--md-outline)] opacity-75"
      />
    </div>
  );
};
