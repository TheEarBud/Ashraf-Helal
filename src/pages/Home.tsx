import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { GradeCategory, GradeId } from '../data/grades';
import { platformConfig } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../hooks/useLanguage';
import { Hero } from '../components/Hero';
import { CampaignShowcase } from '../components/CampaignShowcase';
import { GradeSection } from '../components/GradeSection';
import { CTASection } from '../components/CTASection';
import { AchievementsSection } from '../components/AchievementsSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { PackagesSection } from '../components/PackagesSection';
import { BooksSection } from '../components/BooksSection';
import { AboutTeacher } from '../components/AboutTeacher';

export function Home() {
  const { t } = useLanguage();
  usePageMeta(
    t(platformConfig.siteTitleAr, platformConfig.siteTitleEn),
    t(platformConfig.metaDescriptionAr, platformConfig.metaDescriptionEn)
  );

  const [selectedGradeId, setSelectedGradeId] = useState<GradeId>('grade-3');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    }
  }, [location.hash]);

  const handleGradeCardSelect = (grade: GradeCategory) => {
    setSelectedGradeId(grade.id);
    const packagesEl = document.getElementById('packages');
    if (packagesEl) {
      packagesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main>
      <Hero />
      <CampaignShowcase />
      <GradeSection
        selectedGradeId={selectedGradeId}
        onSelectGrade={handleGradeCardSelect}
      />
      <CTASection />
      <AchievementsSection limit={6} showViewAllLink />
      <FeaturesSection />
      <PackagesSection
        selectedGradeId={selectedGradeId}
        onSelectGrade={setSelectedGradeId}
      />
      <BooksSection
        selectedGradeId={selectedGradeId}
        onSelectGrade={(id) => {
          if (id !== 'all') setSelectedGradeId(id);
        }}
      />
      <AboutTeacher />
    </main>
  );
}
