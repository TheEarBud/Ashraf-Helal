import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { heroContent, teacherProfile } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';
import { TeacherVisualFrame } from './VisualFrames';

export function Hero() {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-label={t('الترحيب', 'Hero')}
      className="relative overflow-hidden bg-gradient-to-br from-[#071121] via-[#0F2242] to-[#1B4278] text-white"
    >
      {/* Subtle animated studio accents */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1.03, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #FBBF24 1px, transparent 0)',
            backgroundSize: '26px 26px'
          }}
        />
        <div className="absolute -left-20 -top-24 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#F59E0B]/15 blur-3xl" />
      </motion.div>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 py-10 lg:py-8 lg:min-h-[360px] flex items-center">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Separated Teacher Portrait: placed first in RTL (Right) and second in LTR (Right) so his pointing hand always points toward the headline */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-4 flex justify-center ${
              isRtl ? 'lg:order-1 lg:justify-start' : 'lg:order-2 lg:justify-end'
            }`}
          >
            <div className="h-[290px] w-full max-w-[270px] sm:h-[310px] lg:h-[325px] lg:w-[275px]">
              <TeacherVisualFrame photoUrl={teacherProfile.heroPhotoUrl} variant="hero" />
            </div>
          </motion.div>

          {/* Expressive Typography & CTAs */}
          <div
            className={`lg:col-span-8 flex flex-col items-start ${
              isRtl ? 'lg:order-2 text-right' : 'lg:order-1 text-left'
            }`}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-xs sm:text-sm font-bold text-[#FBBF24]"
            >
              {t(heroContent.signatureAr, heroContent.signatureEn)}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.3] text-white"
            >
              {t(heroContent.headlineArPrefix, heroContent.headlineEnPrefix)}{' '}
              <span className="text-[#FBBF24]">
                {t(heroContent.headlineArHighlight, heroContent.headlineEnHighlight)}
              </span>
              {t(heroContent.headlineArSuffix, heroContent.headlineEnSuffix)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-3 max-w-2xl text-base sm:text-lg text-[#E2E8F0]"
            >
              {t(heroContent.supportingLineAr, heroContent.supportingLineEn)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="font-en mt-4 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#CBD5E1]"
            >
              <span>Grammar</span>
              <span aria-hidden="true" className="text-[#FBBF24]">·</span>
              <span>Vocabulary</span>
              <span aria-hidden="true" className="text-[#FBBF24]">·</span>
              <span>Reading</span>
              <span aria-hidden="true" className="text-[#FBBF24]">·</span>
              <span>Writing & Translation</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/register"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#FBBF24] px-6 text-sm font-extrabold text-[#0B172A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fcd34d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t(heroContent.primaryCtaAr, heroContent.primaryCtaEn)}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>

              <Link
                to="/courses"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <BookOpen className="h-4 w-4 text-[#FBBF24]" />
                <span>{t(heroContent.secondaryCtaAr, heroContent.secondaryCtaEn)}</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
