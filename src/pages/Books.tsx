import { useState } from 'react';
import { Search } from 'lucide-react';
import type { GradeId } from '../data/grades';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';
import { BooksSection } from '../components/BooksSection';

export function Books() {
  const { t, isRtl } = useLanguage();

  usePageMeta(
    t('الكتب والمذكرات التعليمية | الأستاذ أشرف هلال', 'Books & Study Notes | Mr. Ashraf Helal'),
    t(
      'تصفح كتب ومذكرات اللغة الإنجليزية للأستاذ أشرف هلال لجميع صفوف المرحلة الثانوية والتأسيس.',
      'Explore English study guides and workbooks by Mr. Ashraf Helal.'
    )
  );

  const [selectedGrade, setSelectedGrade] = useState<GradeId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <main className="min-h-screen bg-[#F1F5F9] dark:bg-[#091426]">
      <section className="bg-gradient-to-l from-[#081221] via-[#132B4F] to-[#1D4ED8] py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-en text-xs font-bold tracking-[0.2em] text-[#FBBF24]">
              BOOKS & STUDY NOTES
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold">
              {t('الكتب', 'Books &')}{' '}
              <span className="text-[#FBBF24]">{t('والمذكرات', 'Study Notes')}</span>
            </h1>
            <p className="mt-2.5 max-w-xl text-sm sm:text-base text-[#CBD5E1]">
              {t(
                'مكتبة المذكرات والكتب التدريبية المصممة لمساعدتك على فهم وتطبيق منهج اللغة الإنجليزية.',
                'Curated study guides and workbooks designed to reinforce your English curriculum.'
              )}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className={`pointer-events-none absolute ${
                isRtl ? 'right-3.5' : 'left-3.5'
              } top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]`}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('ابحث باسم الكتاب أو الصف...', 'Search books or grades...')}
              aria-label={t('ابحث في الكتب', 'Search books')}
              className={`h-11 w-full rounded-xl border border-white/25 bg-white/10 ${
                isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
              } text-sm text-white placeholder:text-[#CBD5E1] focus:border-[#FBBF24] focus:outline-none`}
            />
          </div>
        </div>
      </section>

      <BooksSection
        selectedGradeId={selectedGrade}
        onSelectGrade={setSelectedGrade}
        showAllTab
        searchQuery={searchQuery}
      />
    </main>
  );
}
