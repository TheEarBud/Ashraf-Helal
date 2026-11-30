import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Info, ArrowLeft, ArrowRight } from 'lucide-react';
import { filterGradeOrder, getGradeById, type GradeId } from '../data/grades';
import { booksCatalogue, type EducationalBook } from '../data/books';
import { platformConfig } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';
import { BookCard, BookCardSkeleton } from './BookCard';
import { Modal } from './Modal';

interface BooksSectionProps {
  selectedGradeId: GradeId | 'all';
  onSelectGrade: (gradeId: GradeId | 'all') => void;
  showAllTab?: boolean;
  searchQuery?: string;
}

interface OrderFormState {
  customerName: string;
  mobile: string;
  quantity: string;
  deliveryInfo: string;
  notes: string;
}

interface OrderFormErrors {
  customerName?: string;
  mobile?: string;
  quantity?: string;
  deliveryInfo?: string;
}

export function BooksSection({
  selectedGradeId,
  onSelectGrade,
  showAllTab = false,
  searchQuery = ''
}: BooksSectionProps) {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [selectedBook, setSelectedBook] = useState<EducationalBook | null>(null);
  const [isFiltering, setIsFiltering] = useState(false);
  const [formState, setFormState] = useState<OrderFormState>({
    customerName: '',
    mobile: '',
    quantity: '1',
    deliveryInfo: '',
    notes: ''
  });
  const [formErrors, setFormErrors] = useState<OrderFormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleFilterClick = (gradeId: GradeId | 'all') => {
    setIsFiltering(true);
    onSelectGrade(gradeId);
    window.setTimeout(() => setIsFiltering(false), 160);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredBooks = booksCatalogue.filter((book) => {
    const matchesGrade = selectedGradeId === 'all' || book.gradeId === selectedGradeId;
    const matchesQuery =
      !normalizedQuery ||
      book.titleAr.toLowerCase().includes(normalizedQuery) ||
      book.titleEn.toLowerCase().includes(normalizedQuery) ||
      book.englishTitle.toLowerCase().includes(normalizedQuery) ||
      book.descriptionAr.toLowerCase().includes(normalizedQuery) ||
      book.descriptionEn.toLowerCase().includes(normalizedQuery);
    return matchesGrade && matchesQuery;
  });

  const openBookModal = (book: EducationalBook) => {
    setSelectedBook(book);
    setFormErrors({});
    setSubmittedNotice(false);
  };

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: OrderFormErrors = {};

    if (!formState.customerName.trim() || formState.customerName.trim().length < 3) {
      errors.customerName = t(
        'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).',
        'Please enter your full name (at least 3 characters).'
      );
    }
    if (!/^01[0125][0-9]{8}$/.test(formState.mobile.trim())) {
      errors.mobile = t(
        'يرجى إدخال رقم موبايل مصري صحيح مكوّن من 11 رقمًا.',
        'Please enter a valid 11-digit Egyptian mobile number.'
      );
    }
    const qty = Number(formState.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
      errors.quantity = t(
        'يرجى تحديد كمية صحيحة (من 1 إلى 50).',
        'Please enter a valid quantity (1 to 50).'
      );
    }
    if (!formState.deliveryInfo.trim() || formState.deliveryInfo.trim().length < 8) {
      errors.deliveryInfo = t(
        'يرجى كتابة المحافظة والعنوان التفصيلي للاستلام.',
        'Please enter your governorate and delivery address.'
      );
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmittedNotice(true);
  };

  return (
    <section
      id="books"
      className="bg-[#F1F5F9] py-16 sm:py-20 dark:bg-[#091426]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
            {t('الكتب', 'Available')}{' '}
            <span className="text-[#1D4ED8] dark:text-[#FBBF24]">
              {t('المتاحة', 'Books')}
            </span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8]">
            {t(
              'المذكرات والكتب التعليمية لمساعدتك في رحلتك مع الإنجليزي',
              'Study notes and workbooks crafted to support your English mastery'
            )}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t('تصفية الكتب حسب الصف الدراسي', 'Filter books by grade')}
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {showAllTab && (
            <button
              type="button"
              role="tab"
              aria-selected={selectedGradeId === 'all'}
              onClick={() => handleFilterClick('all')}
              className={`h-10 rounded-xl px-4 sm:px-5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                selectedGradeId === 'all'
                  ? 'bg-[#1D4ED8] text-white shadow-sm dark:bg-[#FBBF24] dark:text-[#0B172A]'
                  : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#1D4ED8] dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-white'
              }`}
            >
              {t('جميع الصفوف', 'All Grades')}
            </button>
          )}

          {filterGradeOrder.map((gradeId) => {
            const grade = getGradeById(gradeId);
            const active = selectedGradeId === gradeId;
            return (
              <button
                key={gradeId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterClick(gradeId)}
                className={`h-10 rounded-xl px-4 sm:px-5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  active
                    ? 'bg-[#1D4ED8] text-white shadow-sm dark:bg-[#FBBF24] dark:text-[#0B172A]'
                    : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#1D4ED8] dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-white'
                }`}
              >
                {t(grade.titleAr, grade.shortTitleEn)}
              </button>
            );
          })}
        </div>

        {isFiltering ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <BookCardSkeleton />
            <BookCardSkeleton />
            <BookCardSkeleton />
          </div>
        ) : filteredBooks.length > 0 ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBooks.map((book, idx) => (
                <BookCard
                  key={book.id}
                  book={book}
                  index={idx}
                  onOrderClick={openBookModal}
                />
              ))}
            </div>

            {!showAllTab && (
              <div className="mt-10 text-center">
                <Link
                  to="/books"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-6 text-sm font-bold text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-white"
                >
                  <span>{t('عرض مكتبة الكتب الكاملة', 'View Full Books Catalogue')}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            )}
          </>
        ) : (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 sm:p-10 text-center dark:border-[#213756] dark:bg-[#0E1B2E]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#213756] dark:bg-[#152842] dark:text-[#FBBF24]">
              <BookOpen className="h-6 w-6" />
            </div>
            <p className="mt-4 text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
              {t(
                'لا توجد كتب مطابقة للبحث أو الصف المحدد حاليًا.',
                'No books match the selected grade or search query.'
              )}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
              {t(
                'جرب اختيار صف دراسي آخر أو مسح نص البحث لعرض المذكرات المتوفرة.',
                'Try choosing another grade or clearing your search.'
              )}
            </p>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedBook)}
        onClose={() => setSelectedBook(null)}
        title={selectedBook ? t(selectedBook.titleAr, selectedBook.titleEn) : ''}
        subtitle={
          selectedBook
            ? `${t(selectedBook.gradeLabelAr, selectedBook.gradeLabelEn)} · ${
                selectedBook.englishTitle
              }`
            : undefined
        }
      >
        {selectedBook && (
          <form onSubmit={handleOrderSubmit} noValidate className="space-y-4">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm dark:border-[#213756] dark:bg-[#152842]">
              <p className="leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {t(selectedBook.descriptionAr, selectedBook.descriptionEn)}
              </p>
              {(selectedBook.priceEgp !== null ||
                selectedBook.availabilityStatusAr ||
                selectedBook.availabilityStatusEn) && (
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                  {selectedBook.priceEgp !== null && (
                    <span className="tabular-nums text-[#1D4ED8] dark:text-[#FBBF24]">
                      {t('السعر:', 'Price:')} {selectedBook.priceEgp} {t('ج.م', 'EGP')}
                    </span>
                  )}
                  {(selectedBook.availabilityStatusAr ||
                    selectedBook.availabilityStatusEn) && (
                    <span className="text-[#0F172A] dark:text-white">
                      {t('الحالة:', 'Status:')}{' '}
                      {t(
                        selectedBook.availabilityStatusAr ?? '',
                        selectedBook.availabilityStatusEn ?? ''
                      )}
                    </span>
                  )}
                </div>
              )}
            </div>

            {!platformConfig.bookOrderingEnabled && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/60 bg-[#FEF3C7]/40 p-3.5 text-xs text-[#0F172A] dark:bg-[#152842] dark:text-[#F8FAFC]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                <p className="leading-relaxed">
                  {t(platformConfig.orderingNoticeAr, platformConfig.orderingNoticeEn)}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] dark:text-white">
                  {t('اسم الكتاب', 'Book Title')}
                </label>
                <input
                  type="text"
                  readOnly
                  value={t(selectedBook.titleAr, selectedBook.titleEn)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] px-3 text-sm text-[#64748B] dark:border-[#213756] dark:bg-[#070F1C] dark:text-[#CBD5E1]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-qty"
                  className="block text-xs font-bold text-[#0F172A] dark:text-white"
                >
                  {t('الكمية المطلوبة', 'Quantity')}
                </label>
                <input
                  id="order-qty"
                  type="number"
                  min={1}
                  max={50}
                  value={formState.quantity}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, quantity: e.target.value }))
                  }
                  className="tabular-nums mt-1.5 h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white"
                />
                {formErrors.quantity && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {formErrors.quantity}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-xs font-bold text-[#0F172A] dark:text-white"
                >
                  {t('اسم الطالب / ولي الأمر', 'Student / Guardian Name')}
                </label>
                <input
                  id="order-name"
                  type="text"
                  placeholder={t('الاسم الثلاثي', 'Full Name')}
                  value={formState.customerName}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, customerName: e.target.value }))
                  }
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white"
                />
                {formErrors.customerName && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {formErrors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-mobile"
                  className="block text-xs font-bold text-[#0F172A] dark:text-white"
                >
                  {t('رقم الموبايل', 'Mobile Number')}
                </label>
                <input
                  id="order-mobile"
                  type="tel"
                  dir="ltr"
                  placeholder="01XXXXXXXXX"
                  value={formState.mobile}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, mobile: e.target.value }))
                  }
                  className="tabular-nums mt-1.5 h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-left text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white"
                />
                {formErrors.mobile && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {formErrors.mobile}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="order-delivery"
                className="block text-xs font-bold text-[#0F172A] dark:text-white"
              >
                {t(
                  'بيانات التوصيل (المحافظة والمنطقة والعنوان)',
                  'Delivery Details (Governorate, Area & Address)'
                )}
              </label>
              <input
                id="order-delivery"
                type="text"
                placeholder={t(
                  'مثال: القاهرة - مدينة نصر - ...',
                  'e.g., Cairo - Nasr City - ...'
                )}
                value={formState.deliveryInfo}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, deliveryInfo: e.target.value }))
                }
                className="mt-1.5 h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white"
              />
              {formErrors.deliveryInfo && (
                <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                  {formErrors.deliveryInfo}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="order-notes"
                className="block text-xs font-bold text-[#0F172A] dark:text-white"
              >
                {t('ملاحظات إضافية (اختياري)', 'Optional Notes')}
              </label>
              <textarea
                id="order-notes"
                rows={2}
                placeholder={t(
                  'أي ملاحظات تخص موعد الاستلام أو العنوان',
                  'Any delivery instructions or timing notes'
                )}
                value={formState.notes}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, notes: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white"
              />
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="rounded-xl border border-[#1D4ED8]/40 bg-[#EFF6FF] p-3.5 text-xs sm:text-sm font-medium text-[#0B172A] dark:border-[#FBBF24]/50 dark:bg-[#152842] dark:text-[#FBBF24]"
              >
                {t(
                  'تم التحقق من صحة البيانات المدخلة. نظرًا لأن نظام استقبال طلبات الكتب أونلاين لم يُربط بعد بخادم الإرسال، لم يتم تسجيل طلب فعلي بعد.',
                  'Your form inputs are valid. Because the online ordering backend is not yet connected, no live order was submitted.'
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E2E8F0] px-5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:border-[#213756] dark:text-white dark:hover:bg-[#152842]"
              >
                {t('إغلاق', 'Close')}
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1D4ED8] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#FBBF24] dark:text-[#0B172A]"
              >
                {t('التحقق من الطلب', 'Validate Order')}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </section>
  );
}
