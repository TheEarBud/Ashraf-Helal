import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import type { ThemeMode } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

interface NavItem {
  labelAr: string;
  labelEn: string;
  to: string;
  anchorId?: string;
}

const navItems: NavItem[] = [
  { labelAr: 'الرئيسية', labelEn: 'Home', to: '/' },
  { labelAr: 'الصفوف الدراسية', labelEn: 'Grades', to: '/#grades', anchorId: 'grades' },
  { labelAr: 'الكورسات', labelEn: 'Courses', to: '/courses' },
  { labelAr: 'الكتب', labelEn: 'Books', to: '/books' },
  { labelAr: 'أوائل الطلاب', labelEn: 'Top Students', to: '/top-students' },
  { labelAr: 'نبذة عن الأستاذ', labelEn: 'About', to: '/about' },
  { labelAr: 'منافذ البيع', labelEn: 'Outlets', to: '/outlets' }
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.anchorId) {
      if (location.pathname === '/') {
        const el = document.getElementById(item.anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      navigate(`/#${item.anchorId}`);
    }
  };

  const isActive = (item: NavItem) => {
    if (item.anchorId) {
      return location.pathname === '/' && location.hash === `#${item.anchorId}`;
    }
    if (item.to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    return location.pathname === item.to;
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#F59E0B]/50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 shadow-md backdrop-blur-md dark:bg-[#070F1C]/95'
          : 'bg-[#FFFFFF]/95 backdrop-blur-sm dark:bg-[#070F1C]'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[74px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <BrandLogo variant="header" />
        </Link>

        {/* CENTER: Navigation Links */}
        <nav
          aria-label={t('التنقل الرئيسي', 'Main navigation')}
          className="hidden xl:flex items-center gap-5"
        >
          {navItems.map((item) => {
            const active = isActive(item);
            const label = t(item.labelAr, item.labelEn);
            if (item.anchorId) {
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`relative py-2 text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-md ${
                    active
                      ? 'text-[#1D4ED8] dark:text-[#FBBF24]'
                      : 'text-[#0F172A] hover:text-[#1D4ED8] dark:text-[#E2E8F0] dark:hover:text-[#FBBF24]'
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#F59E0B]" />
                  )}
                </button>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-2 text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-md ${
                  active
                    ? 'text-[#1D4ED8] dark:text-[#FBBF24]'
                    : 'text-[#0F172A] hover:text-[#1D4ED8] dark:text-[#E2E8F0] dark:hover:text-[#FBBF24]'
                }`}
              >
                {label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#F59E0B]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* END: Language Toggle + Theme Toggle + Auth Buttons */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <LanguageToggle />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <Link
            to="/register"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1D4ED8] px-4 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-xs transition-all duration-200 hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:bg-[#FBBF24] dark:text-[#0B172A] dark:hover:bg-[#fcd34d]"
          >
            {t('إنشاء حساب', 'Sign Up')}
          </Link>

          <Link
            to="/login"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#CBD5E1] bg-transparent px-4 text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#1D4ED8] hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] dark:border-[#213756] dark:text-[#F8FAFC] dark:hover:border-[#FBBF24] dark:hover:bg-[#152842]"
          >
            {t('تسجيل الدخول', 'Login')}
          </Link>
        </div>

        {/* Tablet/Mobile Controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <LanguageToggle />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? t('إغلاق القائمة', 'Close menu') : t('فتح القائمة', 'Open menu')
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#0B172A] transition-colors hover:border-[#2563EB] dark:border-[#213756] dark:bg-[#152842] dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#E2E8F0] bg-[#FFFFFF] xl:hidden dark:border-[#213756] dark:bg-[#0B172A]"
          >
            <nav aria-label={t('قائمة الجوال', 'Mobile navigation')} className="flex flex-col px-4 py-4 space-y-1">
              {navItems.map((item) => {
                const active = isActive(item);
                const label = t(item.labelAr, item.labelEn);
                if (item.anchorId) {
                  return (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-start text-sm font-bold transition-colors ${
                        active
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#152842] dark:text-[#FBBF24]'
                          : 'text-[#0F172A] hover:bg-[#F8FAFC] dark:text-[#E2E8F0] dark:hover:bg-[#152842]/60'
                      }`}
                    >
                      <span>{label}</span>
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                      active
                        ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#152842] dark:text-[#FBBF24]'
                        : 'text-[#0F172A] hover:bg-[#F8FAFC] dark:text-[#E2E8F0] dark:hover:bg-[#152842]/60'
                    }`}
                  >
                    <span>{label}</span>
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#213756]">
                <Link
                  to="/register"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#1D4ED8] px-4 text-sm font-bold text-white dark:bg-[#FBBF24] dark:text-[#0B172A]"
                >
                  {t('إنشاء حساب', 'Sign Up')}
                </Link>
                <Link
                  to="/login"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-[#CBD5E1] px-4 text-sm font-bold text-[#0F172A] dark:border-[#213756] dark:text-white"
                >
                  {t('تسجيل الدخول', 'Login')}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
