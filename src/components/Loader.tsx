import { motion } from 'framer-motion';
import { profile } from '../data/content';

export function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111315]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Loading"
      role="status"
    >
      <div className="flex flex-col items-center gap-8 px-6">
        <div className="overflow-hidden">
          <motion.p
            className="font-display text-[2.2rem] sm:text-[3rem] font-bold tracking-[-0.03em] text-[#F1F1EF]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {profile.initials}
            <span className="text-[#9AA8A3]">.</span>
          </motion.p>
        </div>
        <div className="h-px w-36 sm:w-48 overflow-hidden bg-[#F1F1EF]/10">
          <motion.div
            className="h-full w-full origin-left bg-[#9AA8A3]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />
        </div>
        <motion.p
          className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A7AAA8]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          Portfolio
        </motion.p>
      </div>
    </motion.div>
  );
}
