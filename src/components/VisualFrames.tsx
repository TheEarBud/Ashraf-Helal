import { useState } from 'react';
import { BookOpen, Feather, GraduationCap } from 'lucide-react';
import { teacherProfile } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';

interface TeacherFrameProps {
  photoUrl: string | null;
  variant?: 'hero' | 'about';
}

export function TeacherVisualFrame({ photoUrl, variant = 'hero' }: TeacherFrameProps) {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  if (photoUrl && !imgError) {
    if (variant === 'hero') {
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#FBBF24]/45 bg-gradient-to-b from-[#132B4F] to-[#081221] shadow-2xl">
          <div className="pointer-events-none absolute -top-12 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#F59E0B]/20 blur-2xl" />
          <img
            src={photoUrl}
            alt={t('الأستاذ أشرف هلال - مدرس اللغة الإنجليزية', 'Mr. Ashraf Helal - English Teacher')}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="relative z-10 h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#081221]/85 via-[#081221]/30 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 px-4 text-center">
            <p className="text-xs font-bold text-[#FBBF24] drop-shadow">
              {t('الأستاذ أشرف هلال', 'Mr. Ashraf Helal')}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-gradient-to-b from-[#132B4F] to-[#0B172A] shadow-xl dark:border-[#213756]">
        <div className="pointer-events-none absolute inset-3 z-20 rounded-2xl border border-[#FBBF24]/25" />
        <img
          src={photoUrl}
          alt={t('الأستاذ أشرف هلال - مدرس اللغة الإنجليزية', 'Mr. Ashraf Helal - English Teacher')}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-[400px] sm:h-[440px] w-full object-cover object-top"
        />
        <div className="relative z-30 flex items-center justify-between border-t border-white/10 bg-[#0B172A] px-6 py-4 text-white">
          <div>
            <p className="text-sm font-extrabold text-white">
              {t(teacherProfile.nameAr, teacherProfile.nameEn)}
            </p>
            <p className="text-xs text-[#FBBF24]">
              {t(teacherProfile.titleAr, teacherProfile.titleEn)}
            </p>
          </div>
          <span className="font-en text-sm font-bold tracking-widest text-[#FBBF24]">AH</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#FBBF24]/40 bg-gradient-to-br from-[#0B172A] to-[#1D4ED8] p-8 text-center text-white">
      <GraduationCap className="h-12 w-12 text-[#FBBF24]" />
      <p className="mt-4 text-lg font-bold">{t(teacherProfile.nameAr, teacherProfile.nameEn)}</p>
      <p className="mt-1 text-xs text-[#FBBF24]">{t(teacherProfile.titleAr, teacherProfile.titleEn)}</p>
    </div>
  );
}

interface BookCoverArtProps {
  coverUrl: string | null;
  title: string;
  englishTitle: string;
  gradeLabel: string;
  editionLabel: string;
}

export function BookCoverArt({
  coverUrl,
  title,
  englishTitle,
  gradeLabel,
  editionLabel
}: BookCoverArtProps) {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  if (coverUrl && !imgError) {
    return (
      <img
        src={coverUrl}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B172A] via-[#132B4F] to-[#1D4ED8] p-5 text-white transition-transform duration-500 group-hover:scale-[1.03]">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/40 to-transparent" />
      <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#FBBF24]/30" />

      <div className="relative z-10 flex items-center justify-between text-[10px] font-semibold text-[#FBBF24]">
        <span className="font-en tracking-wider uppercase">{editionLabel}</span>
        <span className="font-en font-bold">AH</span>
      </div>

      <div className="relative z-10 my-auto py-3 text-center">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#FBBF24]/50 bg-[#0B172A]/80 text-[#FBBF24] shadow">
          <BookOpen className="h-5 w-5" />
        </div>
        <p className="font-en text-xs font-semibold leading-snug text-white line-clamp-2">
          {englishTitle}
        </p>
        <p className="mt-1.5 text-xs font-bold text-[#FBBF24] line-clamp-1">{gradeLabel}</p>
      </div>

      <div className="relative z-10 border-t border-white/15 pt-2 text-center text-[10px] text-white/80">
        {t('الأستاذ أشرف هلال', 'Mr. Ashraf Helal')}
      </div>
    </div>
  );
}

interface PackageCoverArtProps {
  coverUrl: string | null;
  title: string;
  englishSubtitle: string;
  gradeLabel: string;
}

export function PackageCoverArt({
  coverUrl,
  title,
  englishSubtitle,
  gradeLabel
}: PackageCoverArtProps) {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  if (coverUrl && !imgError) {
    return (
      <img
        src={coverUrl}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F2242] via-[#173668] to-[#1D4ED8] p-5 text-white">
      <div className="pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full border border-[#FBBF24]/25" />
      <div className="flex items-center justify-between text-xs font-semibold text-[#FBBF24]">
        <span>{gradeLabel}</span>
        <Feather className="h-4 w-4" />
      </div>
      <div className="mt-4">
        <p className="font-en text-sm font-bold text-white">{englishSubtitle}</p>
        <p className="mt-1 text-xs text-white/80">
          {t('منصة الأستاذ أشرف هلال', 'Mr. Ashraf Helal Platform')}
        </p>
      </div>
    </div>
  );
}

export function AuthEducationalArtwork() {
  const { t } = useLanguage();

  return (
    <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#081221] via-[#132B4F] to-[#1D4ED8] p-8 sm:p-10 text-white shadow-xl">
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #FBBF24 1px, transparent 0)',
          backgroundSize: '22px 22px'
        }}
      />
      <div className="relative z-10 flex items-center gap-4">
        <img
          src={teacherProfile.heroPhotoUrl ?? ''}
          alt={t('الأستاذ أشرف هلال', 'Mr. Ashraf Helal')}
          referrerPolicy="no-referrer"
          className="h-16 w-16 rounded-2xl border-2 border-[#FBBF24]/70 object-cover object-top shadow-lg"
        />
        <div>
          <p className="font-en text-xs font-bold tracking-widest text-[#FBBF24]">
            ASHRAF HELAL
          </p>
          <p className="text-sm font-bold text-white">
            {t('منصة الأستاذ أشرف هلال', 'Mr. Ashraf Helal Platform')}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug text-white">
          {t(
            'طريقك المنظم لإتقان اللغة الإنجليزية بثقة',
            'Your Structured Path to English Mastery'
          )}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          {t(
            'ادرس القواعد والمفردات ومهارات الامتحان خطوة بخطوة مع شرح مبسط وتدريبات متدرجة للمرحلة الثانوية.',
            'Study grammar, vocabulary, and exam skills step by step with clear explanations and progressive practice.'
          )}
        </p>
      </div>

      <div className="relative z-10 my-6 rounded-2xl border border-white/15 bg-[#0B172A]/80 p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#FBBF24]">
          <span className="font-en font-semibold">English Learning Pillars</span>
          <span className="font-en">EGYPT · SEC 1–3</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-en">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-[#FBBF24]">01. Grammar</p>
            <p className="mt-1 text-white/75">Structured rules & practice</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-[#FBBF24]">02. Vocabulary</p>
            <p className="mt-1 text-white/75">Collocations & context</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-[#FBBF24]">03. Comprehension</p>
            <p className="mt-1 text-white/75">Reading & critical thinking</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-[#FBBF24]">04. Translation</p>
            <p className="mt-1 text-white/75">Essay & accurate phrasing</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-[#CBD5E1]">
        <span>{t('الأستاذ أشرف هلال — مدرس اللغة الإنجليزية', 'Mr. Ashraf Helal — English Instructor')}</span>
        <span className="font-en font-bold text-[#FBBF24]">AH</span>
      </div>
    </div>
  );
}
