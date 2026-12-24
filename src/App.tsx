import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { ProjectItem, ServiceId, ServiceItem } from './data/studioData';

const SECTION_IDS = ['home', 'services', 'work', 'about', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceItem | null>(null);
  const [selectedProjectDemo, setSelectedProjectDemo] = useState<ProjectItem | null>(null);
  const [enquiryService, setEnquiryService] = useState<ServiceId>('Website Development');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleRequestService = (serviceId: ServiceId) => {
    setEnquiryService(serviceId);
    setSelectedServiceModal(null);
    setSelectedProjectDemo(null);
    window.setTimeout(() => scrollToSection('contact'), 60);
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-surface text-on-surface overflow-x-hidden">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          onStartProject={() => scrollToSection('contact')}
          onExploreWork={() => scrollToSection('work')}
        />
        <ServicesSection onSelectService={setSelectedServiceModal} />
        <WhyChooseSection />
        <ProjectsSection onOpenDemo={setSelectedProjectDemo} />
        <ProcessSection />
        <AboutSection />
        <ContactSection
          preselectedService={enquiryService}
          onServiceChange={setEnquiryService}
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectServiceLink={handleRequestService}
      />

      <ServiceDetailModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        onRequestService={handleRequestService}
      />

      <ProjectDemoModal
        project={selectedProjectDemo}
        onClose={() => setSelectedProjectDemo(null)}
        onInquireSimilar={handleRequestService}
      />
    </div>
  );
}
