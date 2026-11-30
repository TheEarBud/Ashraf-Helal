import { Link } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  GraduationCap,
  Info,
  Layers,
  User,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { platformConfig } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';

export function Dashboard() {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  usePageMeta(
    t('لوحة الطالب (معاينة) | منصة الأستاذ أشرف هلال', 'Student Dashboard Preview | Mr. Ashraf Helal'),
    t(
      'معاينة واجهة لوحة الطالب لمتابعة الكورسات والدروس على منصة الأستاذ أشرف هلال.',
      'Front-end preview of the student learning dashboard.'
    )
  );

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-20 dark:bg-[#070F1C]">
      <section className="bg-gradient-to-l from-[#081221] via-[#132B4F] to-[#1D4ED8] py-10 sm:py-12 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold text-[#FBBF24]">
              {t('واجهة معاينة أمامية · Front-End Preview', 'Front-End Preview Mode')}
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold">
              {t('مرحبًا بك في لوحة الطالب', 'Welcome to the Student Dashboard')}
            </h1>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">
              {t(
                'هنا ستظهر كورساتك المشترك بها، الدروس الأخيرة، ومتابعة التقدم فور تفعيل نظام الحسابات.',
                'Your enrolled courses, recent lessons, and progress will appear here once accounts are connected.'
              )}
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#FBBF24] px-5 text-sm font-extrabold text-[#0B172A] transition-colors hover:bg-[#fcd34d]"
          >
            <span>{t('استعراض الكورسات', 'Browse Courses')}</span>
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-8 space-y-6">
        {!platformConfig.authProviderEnabled && (
          <div className="flex items-start gap-3 rounded-2xl border border-[#F59E0B]/60 bg-[#FEF3C7]/40 p-4 sm:p-5 text-sm text-[#0F172A] dark:border-[#FBBF24]/40 dark:bg-[#0E1B2E] dark:text-[#F8FAFC]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
            <div>
              <p className="font-bold">{t('تنبيه معاينة النظام', 'Preview Mode Notice')}</p>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(
                  'هذه الصفحة تمثل هيكل لوحة الطالب (Front-End Preview) ولا تعرض بيانات حساب فعلي أو اشتراكات مسجلة حتى يتم ربط مزود المصادقة وقاعدة البيانات.',
                  'This page is a front-end layout preview and does not display live student records until authentication and database services are connected.'
                )}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]">
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#213756]">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-5 w-5 text-[#1D4ED8] dark:text-[#FBBF24]" />
                  <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                    {t('كورساتي المسجلة', 'Enrolled Courses')}
                  </h2>
                </div>
                <Link
                  to="/courses"
                  className="text-xs font-bold text-[#1D4ED8] hover:underline dark:text-[#FBBF24]"
                >
                  {t('تصفح الكورسات', 'Explore Courses')}
                </Link>
              </div>

              <div className="mt-6 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center dark:border-[#213756] dark:bg-[#070F1C]">
                <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                  {t('لا توجد كورسات مسجلة في وضع المعاينة', 'No enrolled courses in preview mode')}
                </p>
                <p className="mt-1.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {t(
                    'بعد تسجيل الدخول الفعلي والاشتراك في إحدى الباقات، ستظهر دروسك هنا مباشرة.',
                    'After signing in and enrolling in a package, your lessons will appear here.'
                  )}
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]">
              <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-4 dark:border-[#213756]">
                <Clock className="h-5 w-5 text-[#1D4ED8] dark:text-[#FBBF24]" />
                <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                  {t('آخر الدروس التي تمت زيارتها', 'Recently Accessed Lessons')}
                </h2>
              </div>

              <div className="mt-6 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center dark:border-[#213756] dark:bg-[#070F1C]">
                <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                  {t('لم يتم تسجيل نشاط مشاهدة حتى الآن', 'No lesson history recorded yet')}
                </p>
                <p className="mt-1.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {t(
                    'سيتم حفظ آخر درس توقفت عنده لتستأنف المذاكرة بضغطة واحدة.',
                    'Your most recent lesson progress will be saved here to resume seamlessly.'
                  )}
                </p>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]">
              <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-4 dark:border-[#213756]">
                <Layers className="h-5 w-5 text-[#1D4ED8] dark:text-[#FBBF24]" />
                <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                  {t('مستوى التقدم الدراسي', 'Learning Progress')}
                </h2>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between text-xs font-bold text-[#475569] dark:text-[#CBD5E1]">
                  <span>{t('نسبة الإنجاز', 'Completion')}</span>
                  <span className="tabular-nums text-[#0F172A] dark:text-[#FBBF24]">
                    {t('بانتظار البيانات', 'Pending Data')}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9] dark:bg-[#070F1C]">
                  <div className="h-full w-0 rounded-full bg-[#FBBF24]" />
                </div>
                <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {t(
                    'سيتم احتساب تقدمك تلقائيًا بناءً على الدروس والتدريبات المكتملة عند تفعيل الحساب.',
                    'Progress will be calculated automatically from completed lessons and drills.'
                  )}
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#213756] dark:bg-[#0E1B2E]">
              <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-4 dark:border-[#213756]">
                <User className="h-5 w-5 text-[#1D4ED8] dark:text-[#FBBF24]" />
                <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                  {t('بيانات الحساب', 'Account Information')}
                </h2>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {t('الحالة', 'Status')}
                  </dt>
                  <dd className="text-xs font-bold text-[#1D4ED8] dark:text-[#FBBF24]">
                    {t('وضع المعاينة', 'Preview Mode')}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {t('الصف الدراسي', 'Grade Level')}
                  </dt>
                  <dd className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-white">
                    <GraduationCap className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>{t('غير محدد بعد', 'Not Set Yet')}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1D4ED8] px-3 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#FBBF24] dark:text-[#0B172A]"
                >
                  {t('تسجيل الدخول', 'Sign In')}
                </Link>
                <Link
                  to="/register"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E2E8F0] px-3 text-xs font-bold text-[#0F172A] hover:bg-[#EFF6FF] dark:border-[#213756] dark:text-white"
                >
                  {t('حساب جديد', 'Sign Up')}
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
