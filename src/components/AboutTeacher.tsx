import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { UserPlus, LogIn } from 'lucide-react';
import { teacherProfile } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';
import { TeacherVisualFrame } from './VisualFrames';

export function AboutTeacher() {
  const { lang, t } = useLanguage();
  const hasStats =
    teacherProfile.stats.yearsOfExperience !== null ||
    teacherProfile.stats.studentsTaught !== null;

  const bioList =
    lang === 'ar' ? teacherProfile.extendedBioAr : teacherProfile.extendedBioEn;

  return (
    <section
      id="about"
      className="bg-[#FFFFFF] py-16 sm:py-24 dark:bg-[#070F1C]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* On Mobile: Photo above bio (order-1). On Desktop: Text on start (order-1), Photo on end (order-2). */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="mx-auto max-w-md lg:max-w-none">
              <TeacherVisualFrame
                photoUrl={teacherProfile.aboutPhotoUrl}
                variant="about"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-7 text-start"
          >
            <p className="text-xs sm:text-sm font-bold text-[#1D4ED8] dark:text-[#FBBF24]">
              {t('نبذة عن المنصة', 'About the Platform')}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white">
              {t(teacherProfile.nameAr, teacherProfile.nameEn)}
            </h2>
            <p className="mt-1 text-base font-bold text-[#F59E0B]">
              {t(teacherProfile.titleAr, teacherProfile.titleEn)} ·{' '}
              <span className="font-en text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                {teacherProfile.titleEn}
              </span>
            </p>

            <div className="mt-5 space-y-3.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {bioList.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {hasStats && (
              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-6 dark:border-[#213756]">
                {teacherProfile.stats.yearsOfExperience !== null && (
                  <div>
                    <p className="tabular-nums text-2xl sm:text-3xl font-extrabold text-[#F59E0B]">
                      {teacherProfile.stats.yearsOfExperience}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                      {t('سنة خبرة في التدريس', 'Years of Teaching Experience')}
                    </p>
                  </div>
                )}
                {teacherProfile.stats.studentsTaught !== null && (
                  <div>
                    <p className="tabular-nums text-2xl sm:text-3xl font-extrabold text-[#1D4ED8] dark:text-[#FBBF24]">
                      {teacherProfile.stats.studentsTaught}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                      {t('طالب وطالبة', 'Students Taught')}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/register"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:bg-[#FBBF24] dark:text-[#0B172A] dark:hover:bg-[#fcd34d]"
              >
                <UserPlus className="h-4 w-4" />
                <span>{t('إنشاء حساب', 'Create Account')}</span>
              </Link>

              <Link
                to="/login"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-6 text-sm font-bold text-[#0F172A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-white dark:hover:border-[#FBBF24]"
              >
                <LogIn className="h-4 w-4 text-[#1D4ED8] dark:text-[#FBBF24]" />
                <span>{t('تسجيل الدخول', 'Login')}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
