import { gradeCategories, type GradeCategory, type GradeId } from '../data/grades';
import { useLanguage } from '../hooks/useLanguage';
import { GradeCard } from './GradeCard';

interface GradeSectionProps {
  selectedGradeId: GradeId;
  onSelectGrade: (grade: GradeCategory) => void;
}

export function GradeSection({ selectedGradeId, onSelectGrade }: GradeSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="grades"
      className="bg-[#F8FAFC] py-16 sm:py-20 dark:bg-[#070F1C]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
            {t('الصفوف', 'Academic')}{' '}
            <span className="text-[#1D4ED8] dark:text-[#FBBF24]">
              {t('الدراسية', 'Grades')}
            </span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8]">
            {t(
              'اختار صفك وابدأ رحلتك في تعلم اللغة الإنجليزية',
              'Choose your grade level and start your English learning journey'
            )}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gradeCategories.map((grade, idx) => (
            <GradeCard
              key={grade.id}
              grade={grade}
              index={idx}
              isSelected={selectedGradeId === grade.id}
              onSelect={onSelectGrade}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
