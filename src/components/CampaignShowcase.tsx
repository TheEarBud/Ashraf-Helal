import { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2, ArrowLeft, ArrowRight } from 'lucide-react';
import { heroContent, teacherProfile } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';
import { Modal } from './Modal';

export function CampaignShowcase() {
  const [zoomOpen, setZoomOpen] = useState(false);
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label={t('إعلان المراجعات النهائية', 'Final Revision Campaign')}
      className="bg-[#FFFFFF] py-10 sm:py-12 border-b border-[#E2E8F0] dark:bg-[#0B172A] dark:border-[#213756]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#091322] shadow-xl dark:border-[#213756]"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#091322]">
            <img
              src={teacherProfile.campaignBannerUrl}
              alt={t(heroContent.campaignTitleAr, heroContent.campaignTitleEn)}
              className="h-full w-full object-contain"
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={t('تكبير البانر', 'Enlarge banner')}
              className={`absolute bottom-3 ${
                isRtl ? 'left-3' : 'right-3'
              } inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 bg-[#0B172A]/85 px-3 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{t('عرض بالحجم الكامل', 'View Full Size')}</span>
            </button>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 bg-[#0B172A] px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#FBBF24]">
                {t(heroContent.campaignTitleAr, heroContent.campaignTitleEn)}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#CBD5E1]">
                {t(heroContent.campaignDescAr, heroContent.campaignDescEn)}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToPackages}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-5 text-xs sm:text-sm font-extrabold text-[#0B172A] transition-colors hover:bg-[#fcd34d]"
            >
              <span>{t('استعرض باقات 2026', 'Explore 2026 Packages')}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      <Modal
        isOpen={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title={t(heroContent.campaignTitleAr, heroContent.campaignTitleEn)}
        maxWidthClass="max-w-5xl"
      >
        <div className="overflow-hidden rounded-xl bg-[#091322]">
          <img
            src={teacherProfile.campaignBannerUrl}
            alt={t(heroContent.campaignTitleAr, heroContent.campaignTitleEn)}
            className="w-full h-auto object-contain"
          />
        </div>
      </Modal>
    </section>
  );
}
