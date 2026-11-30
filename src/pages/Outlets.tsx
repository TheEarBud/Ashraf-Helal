import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Search, BookOpen } from 'lucide-react';
import { salesOutlets } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';

export function Outlets() {
  const { t, isRtl } = useLanguage();

  usePageMeta(
    t('منافذ البيع والتوزيع | الأستاذ أشرف هلال', 'Sales Outlets | Mr. Ashraf Helal'),
    t(
      'أماكن توزيع ومنافذ بيع كتب ومذكرات الأستاذ أشرف هلال في اللغة الإنجليزية.',
      'Authorized bookstores and distribution outlets for Mr. Ashraf Helal books.'
    )
  );

  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filtered = salesOutlets.filter(
    (outlet) =>
      !q ||
      outlet.name.toLowerCase().includes(q) ||
      outlet.governorate.toLowerCase().includes(q) ||
      outlet.city.toLowerCase().includes(q) ||
      outlet.address.toLowerCase().includes(q)
  );

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-20 dark:bg-[#070F1C]">
      <section className="bg-gradient-to-l from-[#081221] via-[#132B4F] to-[#1D4ED8] py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-en text-xs font-bold tracking-[0.2em] text-[#FBBF24]">
              DISTRIBUTION OUTLETS
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold">
              {t('منافذ', 'Authorized')}{' '}
              <span className="text-[#FBBF24]">{t('البيع والتوزيع', 'Sales Outlets')}</span>
            </h1>
            <p className="mt-2.5 max-w-xl text-sm sm:text-base text-[#CBD5E1]">
              {t(
                'دليل المكتبات ونقاط التوزيع المعتمدة للحصول على كتب ومذكرات الأستاذ أشرف هلال.',
                'Directory of authorized bookstores and distribution centers for study materials.'
              )}
            </p>
          </div>

          {salesOutlets.length > 0 && (
            <div className="relative w-full md:w-80">
              <Search
                className={`pointer-events-none absolute ${
                  isRtl ? 'right-3.5' : 'left-3.5'
                } top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]`}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('ابحث بالمحافظة أو المكتبة...', 'Search by city or bookstore...')}
                aria-label={t('ابحث في منافذ البيع', 'Search sales outlets')}
                className={`h-11 w-full rounded-xl border border-white/25 bg-white/10 ${
                  isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
                } text-sm text-white placeholder:text-[#CBD5E1] focus:border-[#FBBF24] focus:outline-none`}
              />
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-12">
        {salesOutlets.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 sm:p-10 text-center shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F59E0B]/50 bg-[#0B172A] text-[#FBBF24]">
              <MapPin className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white">
              {t('لم يتم إضافة منافذ بيع معتمدة بعد', 'No Sales Outlets Listed Yet')}
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
              {t(
                'سيتم تحديث هذه الصفحة بعناوين المكتبات ونقاط التوزيع الرسمية فور اعتمادها وتوفير بياناتها من الأستاذ أشرف هلال.',
                'This directory will be updated with official bookstore addresses once confirmed by Mr. Ashraf Helal.'
              )}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/books"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#FBBF24] dark:text-[#0B172A]"
              >
                <BookOpen className="h-4 w-4" />
                <span>{t('تصفح الكتب المتاحة', 'Browse Available Books')}</span>
              </Link>
              <Link
                to="/"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E2E8F0] px-5 text-sm font-bold text-[#0F172A] hover:bg-[#EFF6FF] dark:border-[#213756] dark:text-white"
              >
                {t('العودة للرئيسية', 'Back to Home')}
              </Link>
            </div>
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((outlet) => (
              <article
                key={outlet.id}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]"
              >
                <p className="text-xs font-bold text-[#1D4ED8] dark:text-[#FBBF24]">
                  {outlet.governorate} · {outlet.city}
                </p>
                <h2 className="mt-1.5 text-lg font-extrabold text-[#0F172A] dark:text-white">
                  {outlet.name}
                </h2>
                <div className="mt-4 space-y-2.5 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                    <span>{outlet.address}</span>
                  </p>
                  {outlet.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                      <span dir="ltr" className="tabular-nums">
                        {outlet.phone}
                      </span>
                    </p>
                  )}
                  {outlet.workingHours && (
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                      <span>{outlet.workingHours}</span>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center dark:border-[#213756] dark:bg-[#0E1B2E]">
            <p className="text-base font-bold text-[#0F172A] dark:text-white">
              {t('لا توجد منافذ بيع مطابقة لبحثك.', 'No matching sales outlets found.')}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
