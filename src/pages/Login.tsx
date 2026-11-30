import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Info, Lock, User } from 'lucide-react';
import { platformConfig } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';
import { AuthEducationalArtwork } from '../components/VisualFrames';
import { Modal } from '../components/Modal';

export function Login() {
  const { t, isRtl } = useLanguage();

  usePageMeta(
    t('تسجيل الدخول | منصة الأستاذ أشرف هلال', 'Login | Mr. Ashraf Helal Platform'),
    t(
      'سجل الدخول إلى منصة الأستاذ أشرف هلال لمتابعة دروس اللغة الإنجليزية.',
      'Sign in to Mr. Ashraf Helal platform to follow your English courses.'
    )
  );

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [authNotice, setAuthNotice] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { identifier?: string; password?: string } = {};

    const cleanId = identifier.trim();
    const isPhone = /^01[0125][0-9]{8}$/.test(cleanId);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanId);

    if (!cleanId || (!isPhone && !isEmail)) {
      nextErrors.identifier = t(
        'يرجى إدخال رقم موبايل مصري صحيح أو بريد إلكتروني سليم.',
        'Please enter a valid Egyptian mobile number or email address.'
      );
    }
    if (!password || password.length < 6) {
      nextErrors.password = t(
        'يرجى إدخال كلمة المرور (6 أحرف على الأقل).',
        'Password must be at least 6 characters.'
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
                {t('بوابة الطالب', 'Student Portal')}
              </p>
              <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
                {t('تسجيل الدخول', 'Sign In')}
              </h1>
              <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                {t(
                  'أدخل رقم الموبايل أو البريد الإلكتروني وكلمة المرور للمتابعة.',
                  'Enter your mobile number or email and password to continue.'
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-xs font-bold text-[#0F172A] dark:text-white"
                >
                  {t('رقم الموبايل أو البريد الإلكتروني', 'Mobile Number or Email')}
                </label>
                <div className="relative mt-1.5">
                  <User
                    className={`pointer-events-none absolute ${
                      isRtl ? 'right-3.5' : 'left-3.5'
                    } top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]`}
                  />
                  <input
                    id="login-identifier"
                    type="text"
                    dir="ltr"
                    placeholder="01XXXXXXXXX / email@example.com"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className={`h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] ${
                      isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
                    } text-left text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#213756] dark:bg-[#070F1C] dark:text-white`}
                  />
                </div>
                {errors.identifier && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.identifier}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="login-password"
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
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] ${
                      isRtl ? 'pr-10 pl-11' : 'pl-10 pr-11'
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
                    } top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] dark:hover:text-white`}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.password}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 text-xs sm:text-sm">
                <label className="inline-flex cursor-pointer items-center gap-2 text-[#475569] dark:text-[#CBD5E1]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-[#CBD5E1] accent-[#1D4ED8] dark:accent-[#FBBF24]"
                  />
                  <span>{t('تذكرني', 'Remember me')}</span>
                </label>

                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="font-bold text-[#1D4ED8] hover:underline dark:text-[#FBBF24]"
                >
                  {t('نسيت كلمة المرور؟', 'Forgot password?')}
                </button>
              </div>

              {authNotice && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/60 bg-[#FEF3C7]/40 p-4 text-xs sm:text-sm text-[#0F172A] dark:bg-[#152842] dark:text-[#F8FAFC]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#FBBF24]" />
                  <div>
                    <p className="font-bold">
                      {t('خدمة المصادقة غير مفعّلة بعد', 'Authentication Not Enabled Yet')}
                    </p>
                    <p className="mt-1 leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {t(
                        'تم التحقق من البيانات المدخلة بنجاح، ولكن لم يتم ربط خادم المصادقة الفعلي بعد. يمكنك استعراض',
                        'Your inputs are valid, though live authentication is not connected yet. You can preview the'
                      )}{' '}
                      <Link
                        to="/dashboard"
                        className="font-bold text-[#1D4ED8] underline dark:text-[#FBBF24]"
                      >
                        {t('معاينة لوحة الطالب', 'Student Dashboard Preview')}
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
                {t('تسجيل الدخول', 'Sign In')}
              </button>
            </form>

            <div className="mt-6 border-t border-[#E2E8F0] pt-5 text-center text-sm text-[#64748B] dark:border-[#213756] dark:text-[#CBD5E1]">
              {t('ليس لديك حساب على المنصة؟', 'Don’t have an account yet?')}{' '}
              <Link
                to="/register"
                className="font-bold text-[#1D4ED8] hover:underline dark:text-[#FBBF24]"
              >
                {t('إنشاء حساب جديد', 'Create New Account')}
              </Link>
            </div>
          </div>

          <div className="order-2 lg:col-span-6">
            <AuthEducationalArtwork />
          </div>
        </div>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title={t('استعادة كلمة المرور', 'Reset Password')}
      >
        <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
          {t(
            'ستتوفر خدمة استعادة كلمة المرور عبر رمز التحقق فور ربط نظام الحسابات والمصادقة الفعلي بالمنصة.',
            'Password recovery will be available once live account authentication is connected.'
          )}
        </p>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => setForgotOpen(false)}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1D4ED8] px-5 text-sm font-bold text-white dark:bg-[#FBBF24] dark:text-[#0B172A]"
          >
            {t('حسنًا', 'OK')}
          </button>
        </div>
      </Modal>
    </main>
  );
}
