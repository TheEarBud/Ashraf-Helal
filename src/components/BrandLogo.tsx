import { useLanguage } from '../hooks/useLanguage';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'dark';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const { t } = useLanguage();
  const isDarkSurface = variant === 'footer' || variant === 'dark';

  return (
    <div className="flex items-center gap-3 shrink-0">
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
          isDarkSurface
            ? 'border-[#FBBF24]/60 bg-[#132B4F] text-[#FBBF24]'
            : 'border-[#F59E0B]/70 bg-[#0B172A] text-[#FBBF24] dark:border-[#FBBF24]/50 dark:bg-[#152842]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
          <rect
            x="3"
            y="3"
            width="34"
            height="34"
            rx="7"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <text
            x="20"
            y="25"
            textAnchor="middle"
            fill="currentColor"
            className="font-en"
            style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.04em' }}
          >
            AH
          </text>
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <span
          className={`text-sm sm:text-base font-extrabold whitespace-nowrap ${
            isDarkSurface
              ? 'text-white'
              : 'text-[#0B172A] dark:text-[#F8FAFC]'
          }`}
        >
          {t('الأستاذ أشرف هلال', 'Mr. Ashraf Helal')}
        </span>
        <span
          className={`text-[11px] font-semibold whitespace-nowrap ${
            isDarkSurface
              ? 'text-[#FBBF24]'
              : 'text-[#1D4ED8] dark:text-[#FBBF24]'
          }`}
        >
          {t('مدرس اللغة الإنجليزية', 'English Instructor')}
        </span>
      </div>
    </div>
  );
}
