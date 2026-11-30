import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { t, isRtl } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          aria-label={t('العودة إلى الأعلى', 'Back to top')}
          className={`fixed bottom-6 ${
            isRtl ? 'left-6' : 'right-6'
          } z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#FBBF24]/60 bg-[#0B172A] text-[#FBBF24] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#152842] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]`}
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
