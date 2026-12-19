/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TechnologySection } from './components/TechnologySection';
import { ProcessAndWhySection } from './components/ProcessAndWhySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { AdminPanel } from './components/AdminPanel';
import { PortfolioProject } from './data/studioData';

export default function App() {
  const [activeDemo, setActiveDemo] = useState<PortfolioProject | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedServiceSubject, setSelectedServiceSubject] = useState<
    string | undefined
  >(undefined);

  const handleRequestSimilar = (projectTitle: string) => {
    setSelectedServiceSubject(`Custom Build Inspired By: ${projectTitle}`);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-[#F5F7FA]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection
          onSelectService={(title) => setSelectedServiceSubject(title)}
        />
        <PortfolioSection onOpenDemo={(project) => setActiveDemo(project)} />
        <TechnologySection />
        <ProcessAndWhySection />
        <ContactSection preselectedSubject={selectedServiceSubject} />
      </main>

      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <ProjectDemoModal
        project={activeDemo}
        onClose={() => setActiveDemo(null)}
        onRequestSimilar={handleRequestSimilar}
      />

      <AdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  );
}
