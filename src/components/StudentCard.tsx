import { useState } from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import type { StudentAchievement } from '../data/students';
import { useLanguage } from '../hooks/useLanguage';

interface StudentCardProps {
  student: StudentAchievement;
  index: number;
}

export function StudentCard({ student, index }: StudentCardProps) {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B] hover:shadow-md dark:border-[#213756] dark:bg-[#0E1B2E]"
    >
      <div className="relative h-64 w-full overflow-hidden bg-[#0B172A]">
        {student.photoUrl && !imgError ? (
          <img
            src={student.photoUrl}
            alt={student.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B172A] to-[#1D4ED8] p-6 text-center text-white">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FBBF24]/50 bg-[#0B172A]/70 text-[#FBBF24]">
              <Award className="h-8 w-8" />
            </div>
            <p className="mt-3 text-sm font-bold text-[#FBBF24]">
              {t('تكريم المتفوقين', 'Student Honor Roll')}
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B172A]/90 via-[#0B172A]/35 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-xs font-medium text-[#FBBF24]">
            {student.gradeLabel}
            {student.academicYear ? ` · ${student.academicYear}` : ''}
          </p>
          <h3 className="mt-1 text-lg font-extrabold text-white">{student.name}</h3>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] dark:text-[#FBBF24]">
          <Award className="h-4 w-4 shrink-0 text-[#F59E0B]" />
          <span>{student.verifiedAchievement}</span>
        </div>
        {student.description && (
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            {student.description}
          </p>
        )}
      </div>
    </motion.article>
  );
}
