import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Info } from 'lucide-react';
import { filterGradeOrder, getGradeById, type GradeId } from '../data/grades';
import { coursePackages, type CoursePackage } from '../data/packages';
import { platformConfig } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';
import { PackageCard } from './PackageCard';
import { Modal } from './Modal';

interface PackagesSectionProps {
  selectedGradeId: GradeId;
  onSelectGrade: (gradeId: GradeId) => void;
}

export function PackagesSection({
  selectedGradeId,
  onSelectGrade
}: PackagesSectionProps) {
  const [activePackage, setActivePackage] = useState<CoursePackage | null>(null);
  const { lang, t } = useLanguage();

  const visiblePackages = coursePackages.filter(
    (pkg) => pkg.gradeId === selectedGradeId
  );

  return (
    <section
      id="packages"
      className="bg-gradient-to-b from-[#0B172A] to-[#070F1C] py-16 sm:py-20 text-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('الباقات', 'Available')}{' '}
            <span className="text-[#FBBF24]">{t('المتاحة', 'Packages')}</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#CBD5E1]">
            {t(
              'اختار صفك وشوف الباقات المناسبة ليك',
              'Select your grade level to explore tailored packages'
            )}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t('تصفية الباقات حسب الصف الدراسي', 'Filter packages by grade')}
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {filterGradeOrder.map((gradeId) => {
            const grade = getGradeById(gradeId);
            const active = selectedGradeId === gradeId;
            return (
              <button
                key={gradeId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectGrade(gradeId)}
                className={`h-10 rounded-xl px-4 sm:px-5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                  active
                    ? 'bg-[#FBBF24] text-[#0B172A] shadow-md'
                    : 'border border-white/25 bg-transparent text-white hover:border-[#FBBF24]/70 hover:bg-white/10'
                }`}
              >
                {t(grade.titleAr, grade.shortTitleEn)}
              </button>
            );
          })}
        </div>

        {visiblePackages.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePackages.map((pkg, idx) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                index={idx}
                onSelect={(item) => setActivePackage(item)}
              />
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-white/15 bg-white/5 p-8 sm:p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#FBBF24]/40 bg-[#152842] text-[#FBBF24]">
              <Layers className="h-6 w-6" />
            </div>
            <p className="mt-4 text-base sm:text-lg font-bold text-white">
              {t(
                'لا توجد باقات متاحة لهذا الصف حاليًا.',
                'No packages are currently available for this grade.'
              )}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#CBD5E1]">
              {t(
                'يمكنك تصفح صفحة الكورسات الكاملة أو اختيار صف دراسي آخر للاطلاع على الباقات المتوفرة.',
                'Browse the full courses page or select another grade to view available packages.'
              )}
            </p>
            <Link
              to="/courses"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl border border-[#FBBF24]/60 px-5 text-xs sm:text-sm font-bold text-[#FBBF24] transition-colors hover:bg-[#FBBF24] hover:text-[#0B172A]"
            >
              {t('تصفح جميع الكورسات', 'Browse All Courses')}
            </Link>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(activePackage)}
        onClose={() => setActivePackage(null)}
        title={activePackage ? t(activePackage.titleAr, activePackage.titleEn) : ''}
        subtitle={
          activePackage
            ? `${t(
                getGradeById(activePackage.gradeId).titleAr,
                getGradeById(activePackage.gradeId).titleEn
              )} · ${activePackage.englishSubtitle}`
            : undefined
        }
      >
        {activePackage && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
              {t(activePackage.descriptionAr, activePackage.descriptionEn)}
            </p>

            <div>
              <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">
                {t('ما تتضمنه الباقة:', 'Included in This Package:')}
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#0F172A] dark:text-[#E2E8F0]">
                {(lang === 'ar'
                  ? activePackage.includedLessonsAr
                  : activePackage.includedLessonsEn
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#FBBF24]" />
                    <span>{item}</span>
                  </li>
                ))}
                {(lang === 'ar'
                  ? activePackage.includedMaterialsAr
                  : activePackage.includedMaterialsEn
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {!platformConfig.packageEnrollmentEnabled && (
              <div className="flex items-start gap-3 rounded-xl border border-[#F59E0B]/50 bg-[#FEF3C7]/40 p-4 text-xs sm:text-sm text-[#0F172A] dark:bg-[#152842] dark:text-[#F8FAFC]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                <p className="leading-relaxed">
                  {t(platformConfig.enrollmentNoticeAr, platformConfig.enrollmentNoticeEn)}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActivePackage(null)}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E2E8F0] px-5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:border-[#213756] dark:text-white dark:hover:bg-[#152842]"
              >
                {t('إغلاق', 'Close')}
              </button>
              <Link
                to="/register"
                onClick={() => setActivePackage(null)}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1D4ED8] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#FBBF24] dark:text-[#0B172A]"
              >
                {t('إنشاء حساب للمتابعة', 'Create Account to Continue')}
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
