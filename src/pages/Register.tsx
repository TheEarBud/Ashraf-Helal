import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Info, Lock, Mail, Phone, User } from 'lucide-react';
import { gradeCategories } from '../data/grades';
import { platformConfig } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';
import { AuthEducationalArtwork } from '../components/VisualFrames';

interface RegisterErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  gradeId?: string;
  password?: string;
  confirmPassword?: string;
}

export function Register() {
  const { t, isRtl } = useLanguage();

  usePageMeta(
    t('إنشاء حساب جديد | منصة الأستاذ أشرف هلال', 'Register | Mr. Ashraf Helal Platform'),
    t(
      'أنشئ حسابك على منصة الأستاذ أشرف هلال للغة الإنجليزية واختر صفك الدراسي.',
      'Create your student account on Mr. Ashraf Helal English platform.'
    )
  );

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [gradeId, setGradeId] = useState(gradeCategories[2].id);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [authNotice, setAuthNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: RegisterErrors = {};

    if (!fullName.trim() || fullName.trim().length < 3) {
      nextErrors.fullName = t(
        'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).',
        'Please enter your full name (at least 3 characters).'
      );
    }
    if (!/^01[0125][0-9]{8}$/.test(mobile.trim())) {
      nextErrors.mobile = t(
        'يرجى إدخال رقم موبايل مصري صحيح (11 رقمًا).',
        'Please enter a valid 11-digit Egyptian mobile number.'
      );
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t(
        'يرجى إدخال بريد إلكتروني صحيح أو ترك الحقل فارغًا.',
        'Please enter a valid email address or leave blank.'
      );
    }
    if (!gradeId) {
      nextErrors.gradeId = t('يرجى اختيار الصف الدراسي.', 'Please select your grade.');
    }
    if (!password || password.length < 6) {
      nextErrors.password = t(
        'كلمة المرور يجب أن تكون 6 أحرف على الأقل.',
        'Password must be at least 6 characters.'
      );
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = t(
        'كلمتا المرور غير متطابقتين.',
        'Passwords do not match.'
      );
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!platformConfig.authProviderEnabled) {
      setAuthNotice(true);
    }
  };

  return (
    <main className="min-h-[calc(100vh-74px)] bg-[#F8FAFC] py-10 sm:py-14 dark:bg-[#070F1C]">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="order-1 lg:col-span-6 flex flex-col justify-center rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-7 sm:p-10 shadow-sm dark:border-[#213756] dark:bg-[#0E1B2E]">
            <div>
              <p className="text-xs font-bold text-[#1D4ED8] dark:text-[#FBBF24]">
                {t('انضم للمنصة', 'Join the Platform')}
              </p>
              <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
                {t('إنشاء حساب طالب جديد', 'Create Student Account')}
              </h1>
              <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                {t(
                  'املأ بياناتك واختر صفك الدراسي لبدء رحلتك التعليمية.',
                  'Fill in your details and choose your grade level to get started.'
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-xs font-bold text-[#0F172A] dark:text-white"
                >
                  {t('الاسم بالكامل', 'Full Name')}
                </label>
                <div className="relative mt-1.5">
                  <User
                    className={`pointer-events-none absolute ${
                      isRtl ? 'right-3.5' : 'left-3.5'
                    } top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]`}
                  />
                  <input
                    id="reg-name"
                    type="text"
                    placeholder={t('اكتب اسمك الثلاثي', 'Enter your full name')}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] ${
                      isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
                    } text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-mobile"
                    className="block text-xs font-bold text-[#0F172A] dark:text-white"
                  >
                    {t('رقم الموبايل', 'Mobile Number')}
                  </label>
                  <div className="relative mt-1.5">
                    <Phone
                      className={`pointer-events-none absolute ${
                        isRtl ? 'right-3.5' : 'left-3.5'
                      } top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]`}
                    />
                    <input
                      id="reg-mobile"
                      type="tel"
                      dir="ltr"
                      placeholder="01XXXXXXXXX"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className={`tabular-nums h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] ${
                        isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'
                      } text-left text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white`}
                    />
                  </div>
                  {errors.mobile && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-bold text-[#0F172A] dark:text-white"
                  >
                    {t('البريد الإلكتروني (اختياري)', 'Email (Optional)')}
                  </label>
                  <div className="relative mt-1.5">
                    <Mail
                      className={`pointer-events-none absolute ${
                        isRtl ? 'right-3.5' : 'left-3.5'
                      } top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]`}
                    />
                    <input
                      id="reg-email"
                      type="email"
                      dir="ltr"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] ${
                        isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'
                      } text-left text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-grade"
                  className="block text-xs font-bold text-[#0F172A] dark:text-white"
                >
                  {t('الصف الدراسي', 'Grade Level')}
                </label>
                <select
                  id="reg-grade"
                  value={gradeId}
                  onChange={(e) => setGradeId(e.target.value as typeof gradeId)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white"
                >
                  {gradeCategories.map((g) => (
                    <option key={g.id} value={g.id}>
                      {t(g.titleAr, g.titleEn)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-xs font-bold text-[#0F172A] dark:text-white"
                  >
                    {t('كلمة المرور', 'Password')}
                  </label>
                  <div className="relative mt-1.5">
                    <Lock
                      className={`pointer-events-none absolute ${
                        isRtl ? 'right-3.5' : 'left-3.5'
                      } top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]`}
                    />
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      dir="ltr"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] ${
                        isRtl ? 'pr-10 pl-10' : 'pl-10 pr-10'
                      } text-left text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={
                        showPassword
                          ? t('إخفاء كلمة المرور', 'Hide password')
                          : t('إظهار كلمة المرور', 'Show password')
                      }
                      className={`absolute ${
                        isRtl ? 'left-3' : 'right-3'
                      } top-1/2 -translate-y-1/2 text-[#64748B]`}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-confirm"
                    className="block text-xs font-bold text-[#0F172A] dark:text-white"
                  >
                    {t('تأكيد كلمة المرور', 'Confirm Password')}
                  </label>
                  <div className="relative mt-1.5">
                    <Lock
                      className={`pointer-events-none absolute ${
                        isRtl ? 'right-3.5' : 'left-3.5'
                      } top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]`}
                    />
                    <input
                      id="reg-confirm"
                      type={showPassword ? 'text' : 'password'}
                      dir="ltr"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] ${
                        isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'
                      } text-left text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white`}
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              {authNotice && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/60 bg-[#FEF3C7]/40 p-4 text-xs sm:text-sm text-[#0F172A] dark:bg-[#152842] dark:text-[#F8FAFC]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                  <div>
                    <p className="font-bold">
                      {t('لم يتم تفعيل التسجيل الفعلي بعد', 'Registration Backend Not Connected')}
                    </p>
                    <p className="mt-1 leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {t(
                        'تم التحقق من صحة البيانات بنجاح، ولكن خادم إنشاء الحسابات غير متصل حاليًا لذا لم يتم حفظ أو إنشاء حساب فعلي. يمكنك معاينة',
                        'Your information passed validation, though no account was created because the auth server is not connected yet. You can view the'
                      )}{' '}
                      <Link
                        to="/dashboard"
                        className="font-bold text-[#1D4ED8] underline dark:text-[#FBBF24]"
                      >
                        {t('نموذج لوحة الطالب', 'Student Dashboard Preview')}
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#1D4ED8] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:bg-[#FBBF24] dark:text-[#0B172A] dark:hover:bg-[#fcd34d]"
              >
                {t('إنشاء الحساب', 'Create Account')}
              </button>
            </form>

            <div className="mt-6 border-t border-[#E2E8F0] pt-5 text-center text-sm text-[#64748B] dark:border-[#213756] dark:text-[#CBD5E1]">
              {t('لديك حساب بالفعل؟', 'Already have an account?')}{' '}
              <Link
                to="/login"
                className="font-bold text-[#1D4ED8] hover:underline dark:text-[#FBBF24]"
              >
                {t('تسجيل الدخول', 'Sign In')}
              </Link>
            </div>
          </div>

          <div className="order-2 lg:col-span-6">
            <AuthEducationalArtwork />
          </div>
        </div>
      </div>
    </main>
  );
}
