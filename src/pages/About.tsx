import { motion } from 'motion/react';
import { teacherProfile } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';
import { AboutTeacher } from '../components/AboutTeacher';

export function About() {
  const { t } = useLanguage();

  usePageMeta(
    t('نبذة عن الأستاذ أشرف هلال | مدرس اللغة الإنجليزية', 'About Mr. Ashraf Helal | English Teacher'),
    t(
      'تعرف على منهجية الأستاذ أشرف هلال في تدريس اللغة الإنجليزية لطلاب المرحلة الثانوية.',
      'Learn about Mr. Ashraf Helal’s teaching methodology for Egyptian secondary English.'
    )
  );

  return (
    <main className="min-h-screen bg-[#FFFFFF] dark:bg-[#070F1C]">
      <section className="bg-gradient-to-l from-[#081221] via-[#132B4F] to-[#1D4ED8] py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <p className="font-en text-xs font-bold tracking-[0.2em] text-[#FBBF24]">
            ABOUT THE INSTRUCTOR
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold">
            {t('نبذة عن', 'About')}{' '}
            <span className="text-[#FBBF24]">
              {t('الأستاذ أشرف هلال', 'Mr. Ashraf Helal')}
            </span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#CBD5E1]">
            {t(
              'تعرف على فلسفة التدريس ومنهجية الشرح وبناء المهارات اللغوية على المنصة.',
              'Discover the teaching philosophy and structured learning pillars behind the platform.'
            )}
          </p>
        </div>
      </section>

      <AboutTeacher />

      <section className="border-t border-[#E2E8F0] bg-[#F1F5F9] py-16 sm:py-20 dark:border-[#213756] dark:bg-[#091426]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
              {t('ركائز', 'Core')}{' '}
              <span className="text-[#1D4ED8] dark:text-[#FBBF24]">
                {t('منهجية الشرح', 'Teaching Pillars')}
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8]">
              {t(
                'كيف نحوّل اللغة الإنجليزية إلى مادة واضحة وسهلة الاستيعاب',
                'How we turn English into a clear, confident subject'
              )}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {teacherProfile.teachingPillars.map((pillar, idx) => (
              <motion.article
                key={pillar.englishLabel}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]"
              >
                <p className="font-en text-xs font-bold text-[#1D4ED8] dark:text-[#FBBF24]">
                  0{idx + 1}. {pillar.englishLabel}
                </p>
                <h3 className="mt-2 text-lg font-extrabold text-[#0F172A] dark:text-white">
                  {t(pillar.titleAr, pillar.titleEn)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {t(pillar.descriptionAr, pillar.descriptionEn)}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
