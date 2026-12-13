import React, { useEffect, useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../component/Navbar';
import Hero from '../component/Hero';
import WorkSection from '../component/WorkSection';
import ProcessSection from '../component/ProcessSection';
import ExperienceSection from '../component/ExperienceSection';
import ContactSection from '../component/ContactSection';
import Footer from '../component/Footer';
import CaseStudyDrawer from '../component/CaseStudyDrawer';
import { CASE_STUDIES } from '../data/portfolioData';

const Home = ({ scrollTarget }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { slug } = useParams();

  const activeProject = useMemo(
    () => (slug ? CASE_STUDIES.find((item) => item.slug === slug) || null : null),
    [slug]
  );

  useEffect(() => {
    if (slug && !activeProject) {
      navigate('/404', { replace: true });
    }
  }, [slug, activeProject, navigate]);

  useEffect(() => {
    const targetId = scrollTarget || location.state?.scrollTarget;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return () => clearTimeout(timer);
      }
    }
    return undefined;
  }, [scrollTarget, location.state]);

  const handleSelectProject = (projectSlug) => {
    navigate(`/work/${projectSlug}`);
  };

  const handleCloseDrawer = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-theme-bg-light text-theme-ink-light dark:bg-theme-bg-dark dark:text-theme-ink-dark arch-grid transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8">
        <Hero />
        <WorkSection onSelectProject={handleSelectProject} />
        <ProcessSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />

      <CaseStudyDrawer project={activeProject} onClose={handleCloseDrawer} />
    </div>
  );
};

export default Home;
