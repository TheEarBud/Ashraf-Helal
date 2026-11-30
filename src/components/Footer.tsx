import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { socialLinks, teacherProfile } from '../data/siteContent';
import { useLanguage } from '../hooks/useLanguage';

function SocialIcon({ id }: { id: 'facebook' | 'instagram' | 'tiktok' | 'youtube' | 'whatsapp' }) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19.3 6.7a4.9 4.9 0 0 1-3.1-2.5V4h-3.1v11.1a2.6 2.6 0 1 1-2.6-2.6c.3 0 .6 0 .8.1V9.4a5.7 5.7 0 0 0-.8-.1A5.7 5.7 0 1 0 16.2 15V9.3a7.9 7.9 0 0 0 3.1 1.1V6.7z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.7-3-1.3-5-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3.1s.8-2.2 1.1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.2.6.8 2.1.9 2.2.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.5.6c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.1.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2.1 1 2.4 1.2.4.2.6.3.7.4.1.2.1.9-.1 1.5z" />
        </svg>
      );
  }
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-[#070F1C] text-white border-t border-[#F59E0B]/35">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* COLUMN 1: BRAND */}
          <div>
            <BrandLogo variant="footer" />
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              {t(teacherProfile.shortBioAr, teacherProfile.shortBioEn)}
            </p>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-[#FBBF24]">
              {t('روابط سريعة', 'Quick Links')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#FBBF24]">
                  {t('الرئيسية', 'Home')}
                </Link>
              </li>
              <li>
                <Link to="/courses" className="transition-colors hover:text-[#FBBF24]">
                  {t('الكورسات', 'Courses')}
                </Link>
              </li>
              <li>
                <Link to="/books" className="transition-colors hover:text-[#FBBF24]">
                  {t('الكتب', 'Books')}
                </Link>
              </li>
              <li>
                <Link to="/top-students" className="transition-colors hover:text-[#FBBF24]">
                  {t('أوائل الطلاب', 'Top Students')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#FBBF24]">
                  {t('نبذة عن الأستاذ', 'About Teacher')}
                </Link>
              </li>
              <li>
                <Link to="/outlets" className="transition-colors hover:text-[#FBBF24]">
                  {t('منافذ البيع', 'Sales Outlets')}
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Account */}
          <div>
            <h3 className="text-sm font-bold text-[#FBBF24]">
              {t('حسابي', 'My Account')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/login" className="transition-colors hover:text-[#FBBF24]">
                  {t('تسجيل الدخول', 'Login')}
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition-colors hover:text-[#FBBF24]">
                  {t('إنشاء حساب', 'Create Account')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition-colors hover:text-[#FBBF24]">
                  {t('ملفي الشخصي', 'My Profile')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition-colors hover:text-[#FBBF24]">
                  {t('كورساتي', 'My Courses')}
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: Social */}
          <div>
            <h3 className="text-sm font-bold text-[#FBBF24]">
              {t('تابعنا', 'Follow Us')}
            </h3>
            <p className="mt-4 text-sm text-[#CBD5E1]">
              {t(
                'تابع التحديثات والمحتوى التعليمي عبر القنوات الرسمية للأستاذ أشرف هلال.',
                'Follow official announcements and English study updates from Mr. Ashraf Helal.'
              )}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {socialLinks.map((social) =>
                social.url ? (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-[#FBBF24] hover:text-[#0B172A]"
                  >
                    <SocialIcon id={social.id} />
                  </a>
                ) : (
                  <span
                    key={social.id}
                    title={
                      t(
                        `${social.label} — سيتم إضافة الرابط الرسمي قريبًا`,
                        `${social.label} — Official link coming soon`
                      )
                    }
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/50 cursor-default"
                  >
                    <SocialIcon id={social.id} />
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs text-[#94A3B8] sm:flex-row">
          <p>
            {t(
              `جميع الحقوق محفوظة © ${currentYear} - منصة الأستاذ أشرف هلال`,
              `All rights reserved © ${currentYear} - Mr. Ashraf Helal Platform`
            )}
          </p>
          <p className="font-en tracking-wide text-[#FBBF24]">
            ASHRAF HELAL · ENGLISH LANGUAGE PLATFORM
          </p>
        </div>
      </div>
    </footer>
  );
}
