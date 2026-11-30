import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import type { EducationalBook } from '../data/books';
import { useLanguage } from '../hooks/useLanguage';
import { BookCoverArt } from './VisualFrames';

interface BookCardProps {
  book: EducationalBook;
  index: number;
  onOrderClick: (book: EducationalBook) => void;
}

export function BookCard({ book, index, onOrderClick }: BookCardProps) {
  const { t } = useLanguage();
  const title = t(book.titleAr, book.titleEn);
  const gradeLabel = t(book.gradeLabelAr, book.gradeLabelEn);
  const availability =
    book.availabilityStatusAr || book.availabilityStatusEn
      ? t(book.availabilityStatusAr ?? '', book.availabilityStatusEn ?? '')
      : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-md dark:border-[#213756] dark:bg-[#0E1B2E] dark:hover:border-[#FBBF24]/70"
    >
      <div>
        <div className="relative h-60 w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0B172A] dark:border-[#213756]">
          <BookCoverArt
            coverUrl={book.coverUrl}
            title={title}
            englishTitle={book.englishTitle}
            gradeLabel={gradeLabel}
            editionLabel={book.editionLabel}
          />
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FBBF24]">
            {gradeLabel}
            {availability ? ` · ${availability}` : ''}
          </p>
          <h3 className="mt-1 text-base font-extrabold leading-snug text-[#0F172A] dark:text-white line-clamp-2">
            {title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8] line-clamp-2">
            {t(book.descriptionAr, book.descriptionEn)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3.5 dark:border-[#213756]">
        <div>
          {book.priceEgp !== null ? (
            <span className="tabular-nums text-base font-extrabold text-[#1D4ED8] dark:text-[#FBBF24]">
              {book.priceEgp} {t('ج.م', 'EGP')}
            </span>
          ) : (
            <span className="text-xs font-bold text-[#1D4ED8] dark:text-[#FBBF24]">
              {t('تفاصيل الكتاب والطلب', 'Book Details & Order')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOrderClick(book)}
          aria-label={t(`طلب أو معاينة ${title}`, `Order or preview ${title}`)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:border-[#213756] dark:bg-[#152842] dark:text-[#FBBF24] dark:hover:bg-[#FBBF24] dark:hover:text-[#0B172A]"
        >
          <ShoppingBag className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

export function BookCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 dark:border-[#213756] dark:bg-[#0E1B2E]">
      <div className="h-60 w-full rounded-xl bg-[#E2E8F0]/70 dark:bg-[#152842]" />
      <div className="mt-4 space-y-2.5">
        <div className="h-3 w-24 rounded bg-[#E2E8F0] dark:bg-[#152842]" />
        <div className="h-5 w-4/5 rounded bg-[#E2E8F0] dark:bg-[#152842]" />
        <div className="h-3.5 w-full rounded bg-[#E2E8F0]/70 dark:bg-[#152842]" />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5 dark:border-[#213756]">
        <div className="h-4 w-24 rounded bg-[#E2E8F0] dark:bg-[#152842]" />
        <div className="h-10 w-10 rounded-xl bg-[#E2E8F0] dark:bg-[#152842]" />
      </div>
    </div>
  );
}
