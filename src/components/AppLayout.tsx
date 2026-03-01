import React from 'react';
import Navbar from '@/components/portfolio/Navbar';
import HeroSection from '@/components/portfolio/HeroSection';
import AboutSection from '@/components/portfolio/AboutSection';
import StatsSection from '@/components/portfolio/StatsSection';
import ProjectsSection from '@/components/portfolio/ProjectsSection';
import TimelineSection from '@/components/portfolio/TimelineSection';
import AchievementsSection from '@/components/portfolio/AchievementsSection';
{/*import ResearchSection from '@/components/portfolio/ResearchSection';*/}
import SkillsSection from '@/components/portfolio/SkillsSection';
{/*import TestimonialsSection from '@/components/portfolio/TestimonialsSection';*/}
import ContactSection from '@/components/portfolio/ContactSection';
import Footer from '@/components/portfolio/Footer';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ProjectsSection />
      <TimelineSection />
      <AchievementsSection />
      {/*<ResearchSection />*/}
      <SkillsSection />
      {/*<TestimonialsSection />*/}
      <ContactSection />
      <Footer />

      {/* Scroll to top button */}
      <ScrollToTop />
    </div>
  );
};

const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 flex items-center justify-center hover:scale-110 transition-all"
      title="Scroll to top"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
};

export default AppLayout;
