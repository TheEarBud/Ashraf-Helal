import { Languages } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
      title={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-bold text-[#0F172A] whitespace-nowrap transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:border-[#213756] dark:bg-[#152842] dark:text-[#F8FAFC] dark:hover:border-[#FBBF24]"
    >
      <Languages className="h-4 w-4 text-[#2563EB] dark:text-[#FBBF24]" />
      <span className="font-en">{lang === 'ar' ? 'EN' : 'عربي'}</span>
    </button>
  );
}
