import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const { t } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        isDark
          ? t('التبديل إلى الوضع النهاري', 'Switch to light mode')
          : t('التبديل إلى الوضع الليلي', 'Switch to dark mode')
      }
      title={isDark ? t('الوضع النهاري', 'Light mode') : t('الوضع الليلي', 'Dark mode')}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0B172A] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:border-[#213756] dark:bg-[#152842] dark:text-[#FBBF24] dark:hover:border-[#FBBF24]"
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}
