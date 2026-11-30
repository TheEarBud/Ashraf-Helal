import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { GradeCategory } from '../data/grades';
import { useLanguage } from '../hooks/useLanguage';

interface GradeCardProps {
  grade: GradeCategory;
  isSelected: boolean;
  index: number;
  onSelect: (grade: GradeCategory) => void;
}

export function GradeCard({ grade, isSelected, index, onSelect }: GradeCardProps) {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(grade)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-start transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
        isSelected
          ? 'border-[#1D4ED8] bg-[#FFFFFF] shadow-lg ring-1 ring-[#1D4ED8]/20 dark:border-[#FBBF24] dark:bg-[#152842] dark:ring-[#FBBF24]/20'
          : 'border-[#E2E8F0] bg-[#FFFFFF] shadow-xs hover:border-[#1D4ED8] hover:shadow-md dark:border-[#213756] dark:bg-[#0E1B2E] dark:hover:border-[#FBBF24]/70'
      }`}
    >
      {/* Top subtle accent hairline */}
      <div
        className={`absolute inset-x-0 top-0 h-1 transition-colors ${
          isSelected
            ? 'bg-gradient-to-r from-[#1D4ED8] to-[#F59E0B]'
            : 'bg-transparent group-hover:bg-[#1D4ED8] dark:group-hover:bg-[#FBBF24]'
        }`}
      />

      <div className="flex w-full items-center justify-between gap-3">
        <div
          className={`tabular-nums flex h-12 w-12 items-center justify-center rounded-full border text-base font-extrabold transition-all duration-200 ${
            isSelected
              ? 'border-[#F59E0B] bg-[#FBBF24]/20 text-[#0B172A] dark:text-[#FBBF24]'
              : 'border-[#E2E8F0] bg-[#EFF6FF] text-[#1D4ED8] group-hover:border-[#1D4ED8]/40 group-hover:bg-[#1D4ED8] group-hover:text-white dark:border-[#213756] dark:bg-[#152842] dark:text-[#FBBF24]'
          }`}
        >
          {grade.number}
        </div>

        <span className="font-en text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
          {grade.shortTitleEn}
        </span>
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
          {t(grade.titleAr, grade.titleEn)}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8] line-clamp-2">
          {t(grade.subtitleAr, grade.subtitleEn)}
        </p>
      </div>

      <div className="mt-5 flex w-full items-center justify-between border-t border-[#E2E8F0] pt-3.5 text-xs font-bold text-[#1D4ED8] dark:border-[#213756] dark:text-[#FBBF24]">
        <span>{t('عرض الباقات والكتب', 'View Packages & Books')}</span>
        <ArrowIcon
          className={`h-4 w-4 transition-transform duration-200 ${
            isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
          }`}
        />
      </div>
    </motion.button>
  );
}
