import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { UserPlus, LogIn } from 'lucide-react';
import { promoCtaContent } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t('دعوة للانضمام', 'Join the Platform')}
      className="relative overflow-hidden bg-gradient-to-l from-[#081221] via-[#132B4F] to-[#1D4ED8] py-14 sm:py-16 text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-[#FBBF24]/20" />
        <div className="absolute -left-12 -bottom-12 h-56 w-56 rounded-full border border-white/15" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #FBBF24 1px, transparent 0)',
            backgroundSize: '26px 26px'
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-[1200px] px-4 sm:px-6 text-center"
      >
        <h2 className="mx-auto max-w-2xl text-2xl sm:text-3xl font-extrabold text-white">
          {t(promoCtaContent.headlineAr, promoCtaContent.headlineEn)}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#E2E8F0]">
          {t(promoCtaContent.subtitleAr, promoCtaContent.subtitleEn)}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/register"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#FBBF24] px-6 text-sm font-extrabold text-[#0B172A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fcd34d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <UserPlus className="h-4 w-4" />
            <span>{t(promoCtaContent.primaryCtaAr, promoCtaContent.primaryCtaEn)}</span>
          </Link>

          <Link
            to="/login"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
          >
            <LogIn className="h-4 w-4 text-[#FBBF24]" />
            <span>{t(promoCtaContent.secondaryCtaAr, promoCtaContent.secondaryCtaEn)}</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
