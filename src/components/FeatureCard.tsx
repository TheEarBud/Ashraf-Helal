import { motion } from 'motion/react';
import { BookOpen, Lightbulb, PenTool, Smartphone, Layers } from 'lucide-react';
import type { PlatformFeature } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';

interface FeatureCardProps {
  feature: PlatformFeature;
  index: number;
}

function FeatureIcon({ iconName }: { iconName: PlatformFeature['iconName'] }) {
  const cls = 'h-4 w-4 text-[#1D4ED8] dark:text-[#FBBF24]';
  switch (iconName) {
    case 'bookOpen':
      return <BookOpen className={cls} />;
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'penTool':
      return <PenTool className={cls} />;
    case 'smartphone':
      return <Smartphone className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
  }
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const { t } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-md dark:border-[#213756] dark:bg-[#0E1B2E] dark:hover:border-[#FBBF24]/70"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="tabular-nums inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B172A] text-sm font-extrabold text-[#FBBF24] dark:bg-[#152842]">
            {feature.number}
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] dark:border-[#213756] dark:bg-[#152842]">
            <FeatureIcon iconName={feature.iconName} />
          </span>
        </div>

        <h3 className="mt-5 text-lg font-extrabold text-[#0F172A] dark:text-white">
          {t(feature.titleAr, feature.titleEn)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          {t(feature.descriptionAr, feature.descriptionEn)}
        </p>
      </div>
    </motion.article>
  );
}
