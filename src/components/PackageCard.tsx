import { motion } from 'motion/react';
import { Check, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import type { CoursePackage } from '../data/packages';
import { getGradeById } from '../data/grades';
import { useLanguage } from '../hooks/useLanguage';
import { PackageCoverArt } from './VisualFrames';

interface PackageCardProps {
  pkg: CoursePackage;
  index: number;
  onSelect: (pkg: CoursePackage) => void;
}

export function PackageCard({ pkg, index, onSelect }: PackageCardProps) {
  const { lang, t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const grade = getGradeById(pkg.gradeId);

  const lessons = lang === 'ar' ? pkg.includedLessonsAr : pkg.includedLessonsEn;
  const materials = lang === 'ar' ? pkg.includedMaterialsAr : pkg.includedMaterialsEn;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-[#FBBF24] dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-[#F8FAFC]"
    >
      <div className="h-40 w-full overflow-hidden">
        <PackageCoverArt
          coverUrl={pkg.coverUrl}
          title={t(pkg.titleAr, pkg.titleEn)}
          englishSubtitle={pkg.englishSubtitle}
          gradeLabel={t(grade.titleAr, grade.titleEn)}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FBBF24]">
            {t(grade.titleAr, grade.titleEn)} ·{' '}
            <span className="font-en">{grade.shortTitleEn}</span>
          </p>
          <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#0F172A] dark:text-white">
            {t(pkg.titleAr, pkg.titleEn)}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
            {t(pkg.descriptionAr, pkg.descriptionEn)}
          </p>

          <div className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4 dark:border-[#213756]">
            <p className="text-xs font-bold text-[#0F172A] dark:text-[#FBBF24]">
              {t('محتوى الباقة:', 'Package Includes:')}
            </p>
            <ul className="space-y-1.5">
              {lessons.map((lesson) => (
                <li
                  key={lesson}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#0F172A] dark:text-[#E2E8F0]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                  <span>{lesson}</span>
                </li>
              ))}
              {materials.map((mat) => (
                <li
                  key={mat}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-[#213756]">
          {(pkg.priceEgp !== null || pkg.accessDuration !== null) && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              {pkg.priceEgp !== null && (
                <span className="tabular-nums text-lg font-extrabold text-[#0B172A] dark:text-[#FBBF24]">
                  {pkg.priceEgp} {t('ج.م', 'EGP')}
                </span>
              )}
              {pkg.accessDuration !== null && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-[#CBD5E1]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{pkg.accessDuration}</span>
                </span>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => onSelect(pkg)}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:bg-[#FBBF24] dark:text-[#0B172A] dark:hover:bg-[#fcd34d]"
          >
            <span>{t('تفاصيل الباقة والاشتراك', 'Package Details & Enroll')}</span>
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
