import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { useTheme } from './hooks/useTheme';
import { LanguageProvider } from './hooks/useLanguage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { Books } from './pages/Books';
import { TopStudents } from './pages/TopStudents';
import { About } from './pages/About';
import { Outlets } from './pages/Outlets';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTopOnRoute />
          <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#070F1C] dark:text-[#F8FAFC]">
            <Navbar theme={theme} onToggleTheme={toggleTheme} />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/books" element={<Books />} />
                <Route path="/top-students" element={<TopStudents />} />
                <Route path="/about" element={<About />} />
                <Route path="/outlets" element={<Outlets />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </div>
            <Footer />
            <BackToTop />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
