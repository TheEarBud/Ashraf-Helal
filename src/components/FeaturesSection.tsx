import { platformFeatures } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';
import { FeatureCard } from './FeatureCard';

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="features"
      className="bg-[#F1F5F9] py-16 sm:py-20 border-y border-[#E2E8F0] dark:bg-[#091426] dark:border-[#213756]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
            {t('مميزات', 'Platform')}{' '}
            <span className="text-[#1D4ED8] dark:text-[#FBBF24]">
              {t('المنصة', 'Features')}
            </span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8]">
            {t(
              'كل اللي تحتاجه علشان تتعلم الإنجليزي بأسلوب حديث ومنظم',
              'Everything you need to master English in a modern, organized way'
            )}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {platformFeatures.map((feature, idx) => (
            <FeatureCard key={feature.number} feature={feature} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
