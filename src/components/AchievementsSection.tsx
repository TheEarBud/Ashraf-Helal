import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Award, ArrowLeft, ArrowRight } from 'lucide-react';
import { studentAchievements } from '../data/students';
import { useLanguage } from '../hooks/useLanguage';
import { StudentCard } from './StudentCard';

interface AchievementsSectionProps {
  limit?: number;
  showViewAllLink?: boolean;
}

export function AchievementsSection({
  limit,
  showViewAllLink = true
}: AchievementsSectionProps) {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const items = limit ? studentAchievements.slice(0, limit) : studentAchievements;

  return (
    <section
      id="achievements"
      className="bg-[#FFFFFF] py-16 sm:py-20 dark:bg-[#0B172A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-en text-xs font-bold tracking-[0.2em] text-[#1D4ED8] dark:text-[#FBBF24]">
            STUDENT ACHIEVEMENTS
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
            {t('أوائل', 'Top')}{' '}
            <span className="text-[#F59E0B]">{t('الطلاب', 'Students')}</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8]">
            {t(
              'نفخر بإنجازات طلابنا ونسعى معًا لتحقيق المزيد',
              'Celebrating verified student excellence and remarkable achievements'
            )}
          </p>
        </div>

        {items.length > 0 ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((student, idx) => (
                <StudentCard key={student.id} student={student} index={idx} />
              ))}
            </div>

            {showViewAllLink && (
              <div className="mt-10 text-center">
                <Link
                  to="/top-students"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 text-sm font-bold text-[#0F172A] transition-all duration-200 hover:border-[#1D4ED8] hover:bg-[#EFF6FF] dark:border-[#213756] dark:bg-[#152842] dark:text-white dark:hover:border-[#FBBF24]"
                >
                  <span>{t('عرض لوحة أوائل الطلاب', 'View Top Students Gallery')}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 sm:p-10 text-center shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F59E0B]/50 bg-[#0B172A] text-[#FBBF24] shadow-sm">
              <Award className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white">
              {t(
                'لوحة أوائل الطلاب قيد التحديث بالنتائج الموثقة',
                'Honor Roll Awaiting Verified Student Results'
              )}
            </h3>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {t(
                'نحرص على نشر أسماء وصور ودرجات الطلاب المتفوقين الحقيقية فقط بعد اعتمادها رسميًا من الأستاذ أشرف هلال.',
                'Only genuine, officially verified student names, photographs, and scores approved by Mr. Ashraf Helal are published here.'
              )}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {showViewAllLink && (
                <Link
                  to="/top-students"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-5 text-sm font-bold text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] dark:border-[#213756] dark:bg-[#152842] dark:text-white"
                >
                  <span>{t('صفحة أوائل الطلاب', 'Top Students Page')}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              )}
              <Link
                to="/register"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#FBBF24] dark:text-[#0B172A]"
              >
                <span>{t('انضم لطلاب المنصة', 'Join the Platform')}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
