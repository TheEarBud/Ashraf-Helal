import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';
import { AchievementsSection } from '../components/AchievementsSection';

export function TopStudents() {
  const { t } = useLanguage();

  usePageMeta(
    t('أوائل الطلاب والإنجازات | الأستاذ أشرف هلال', 'Top Students | Mr. Ashraf Helal'),
    t(
      'معرض إنجازات أوائل طلاب الأستاذ أشرف هلال في اللغة الإنجليزية للمرحلة الثانوية.',
      'Verified honor roll and top student achievements in English with Mr. Ashraf Helal.'
    )
  );

  return (
    <main className="min-h-screen bg-[#FFFFFF] dark:bg-[#0B172A]">
      <section className="bg-gradient-to-l from-[#081221] via-[#132B4F] to-[#1D4ED8] py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <p className="font-en text-xs font-bold tracking-[0.2em] text-[#FBBF24]">
            HONOR ROLL · STUDENT ACHIEVEMENTS
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold">
            {t('لوحة', 'Honor Roll ·')}{' '}
            <span className="text-[#FBBF24]">{t('أوائل الطلاب', 'Top Students')}</span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#CBD5E1]">
            {t(
              'توثيق حقيقي لتفوق طلابنا ونتائجهم المعتمدة في مادة اللغة الإنجليزية.',
              'Authentic recognition of verified student excellence in English.'
            )}
          </p>
        </div>
      </section>

      <AchievementsSection showViewAllLink={false} />
    </main>
  );
}
