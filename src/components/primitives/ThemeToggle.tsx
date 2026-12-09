import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { ease } from '../../config/motion';
import { useReducedMotion } from '../../hooks';
import { useTheme } from '../../providers/ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  const label =
    theme === 'light' ? 'Switch to dark appearance' : 'Switch to light appearance';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={theme === 'dark'}
      title={label}
      className="touch-target inline-flex items-center justify-center rounded-[var(--radius-small)] text-secondary hover:text-ink hover:bg-surface/70 transition-micro"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'light' ? (
          <motion.span
            key="sun"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, rotate: -30, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 30, scale: 0.85 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: ease.standard }}
            className="inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <Sun className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, rotate: 30, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -30, scale: 0.85 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: ease.standard }}
            className="inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <Moon className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
