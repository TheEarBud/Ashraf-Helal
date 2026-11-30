import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, Search, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { filterGradeOrder, getGradeById, type GradeId } from '../data/grades';
import { coursesList, type CourseItem } from '../data/courses';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';
import { PackageCoverArt } from '../components/VisualFrames';
import { Modal } from '../components/Modal';

export function Courses() {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  usePageMeta(
    t('الكورسات التعليمية | الأستاذ أشرف هلال', 'Courses | Mr. Ashraf Helal'),
    t(
      'تصفح كورسات اللغة الإنجليزية للمرحلة الثانوية والتأسيس مع الأستاذ أشرف هلال.',
      'Explore secondary school and foundation English courses with Mr. Ashraf Helal.'
    )
  );

  const [selectedGrade, setSelectedGrade] = useState<GradeId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  const q = searchQuery.trim().toLowerCase();
  const filteredCourses = coursesList.filter((course) => {
    const matchesGrade = selectedGrade === 'all' || course.gradeId === selectedGrade;
    const matchesQuery =
      !q ||
      course.titleAr.toLowerCase().includes(q) ||
      course.titleEn.toLowerCase().includes(q) ||
      course.englishTopic.toLowerCase().includes(q) ||
      course.descriptionAr.toLowerCase().includes(q) ||
      course.descriptionEn.toLowerCase().includes(q);
    return matchesGrade && matchesQuery;
  });

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-20 dark:bg-[#070F1C]">
      <section className="bg-gradient-to-l from-[#081221] via-[#132B4F] to-[#1D4ED8] py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <p className="font-en text-xs font-bold tracking-[0.2em] text-[#FBBF24]">
            ENGLISH COURSES
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold">
            {t('الكورسات', 'English')}{' '}
            <span className="text-[#FBBF24]">{t('التعليمية', 'Courses')}</span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#CBD5E1]">
            {t(
              'اختر صفك الدراسي أو ابحث في المناهج المتاحة لاستعراض تفاصيل الشرح والموضوعات الدراسية.',
              'Filter by grade or search curriculum tracks to view detailed lesson topics.'
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedGrade('all')}
              className={`h-10 rounded-xl px-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                selectedGrade === 'all'
                  ? 'bg-[#1D4ED8] text-white dark:bg-[#FBBF24] dark:text-[#0B172A]'
                  : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#1D4ED8] dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-white'
              }`}
            >
              {t('جميع الصفوف', 'All Grades')}
            </button>
            {filterGradeOrder.map((id) => {
              const grade = getGradeById(id);
              const active = selectedGrade === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedGrade(id)}
                  className={`h-10 rounded-xl px-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1D4ED8] text-white dark:bg-[#FBBF24] dark:text-[#0B172A]'
                      : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#1D4ED8] dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-white'
                  }`}
                >
                  {t(grade.shortTitleAr, grade.shortTitleEn)}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className={`pointer-events-none absolute ${
                isRtl ? 'right-3.5' : 'left-3.5'
              } top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]`}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('ابحث باسم الكورس أو القاعدة...', 'Search courses or topics...')}
              aria-label={t('ابحث في الكورسات', 'Search courses')}
              className={`h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] ${
                isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
              } text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none dark:border-[#213756] dark:bg-[#0E1B2E] dark:text-white`}
            />
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course, idx) => {
              const grade = getGradeById(course.gradeId);
              return (
                <motion.article
                  key={course.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-md dark:border-[#213756] dark:bg-[#0E1B2E] dark:hover:border-[#FBBF24]/70"
                >
                  <div className="h-40 w-full overflow-hidden">
                    <PackageCoverArt
                      coverUrl={course.coverUrl}
                      title={t(course.titleAr, course.titleEn)}
                      englishSubtitle={course.englishTopic}
                      gradeLabel={t(grade.titleAr, grade.titleEn)}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FBBF24]">
                        {t(grade.titleAr, grade.titleEn)}
                        {course.lessonCount !== null
                          ? ` · ${course.lessonCount} ${t('درس', 'Lessons')}`
                          : ''}
                      </p>
                      <h2 className="mt-1.5 text-lg font-extrabold text-[#0F172A] dark:text-white">
                        {t(course.titleAr, course.titleEn)}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                        {t(course.descriptionAr, course.descriptionEn)}
                      </p>

                      <div className="font-en mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {course.grammarFocus.map((item, i) => (
                          <span key={item}>
                            {item}
                            {i < course.grammarFocus.length - 1 ? ' ·' : ''}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-[#213756]">
                      <button
                        type="button"
                        onClick={() => setActiveCourse(course)}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#FBBF24] dark:text-[#0B172A]"
                      >
                        <span>{t('تفاصيل الكورس والمحتوى', 'Course Details & Syllabus')}</span>
                        <ArrowIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center dark:border-[#213756] dark:bg-[#0E1B2E]">
            <BookOpen className="mx-auto h-10 w-10 text-[#1D4ED8] dark:text-[#FBBF24]" />
            <p className="mt-4 text-base font-bold text-[#0F172A] dark:text-white">
              {t('لا توجد كورسات مطابقة لبحثك حاليًا.', 'No courses match your search.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedGrade('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-xl border border-[#E2E8F0] px-5 text-sm font-bold text-[#0F172A] hover:bg-[#EFF6FF] dark:border-[#213756] dark:text-white"
            >
              {t('إعادة ضبط التصفية', 'Reset Filters')}
            </button>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(activeCourse)}
        onClose={() => setActiveCourse(null)}
        title={activeCourse ? t(activeCourse.titleAr, activeCourse.titleEn) : ''}
        subtitle={
          activeCourse
            ? `${t(
                getGradeById(activeCourse.gradeId).titleAr,
                getGradeById(activeCourse.gradeId).titleEn
              )} · ${activeCourse.englishTopic}`
            : undefined
        }
      >
        {activeCourse && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
              {t(activeCourse.descriptionAr, activeCourse.descriptionEn)}
            </p>

            <div>
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#FBBF24]">
                {t('المحاور العلمية في الكورس:', 'Course Syllabus Topics:')}
              </h3>
              <ul className="mt-3 space-y-2">
                {activeCourse.syllabusTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 text-sm text-[#0F172A] dark:text-[#E2E8F0]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                    <span className="font-en">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4 dark:border-[#213756]">
              <button
                type="button"
                onClick={() => setActiveCourse(null)}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E2E8F0] px-5 text-sm font-bold text-[#0F172A] dark:border-[#213756] dark:text-white"
              >
                {t('إغلاق', 'Close')}
              </button>
              <Link
                to="/register"
                onClick={() => setActiveCourse(null)}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1D4ED8] px-5 text-sm font-bold text-white hover:bg-[#1E40AF] dark:bg-[#FBBF24] dark:text-[#0B172A]"
              >
                {t('إنشاء حساب للالتحاق', 'Register to Enroll')}
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
