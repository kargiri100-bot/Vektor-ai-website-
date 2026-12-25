import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SolutionsGrid } from './components/SolutionsGrid';
import { IndustriesSection } from './components/IndustriesSection';
import { TenfoldCaseStudy } from './components/TenfoldCaseStudy';
import { HowItWorks } from './components/HowItWorks';
import { ContactSection } from './components/ContactSection';
import { CtaAndFooter } from './components/CtaAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { TenfoldDemoModal } from './components/TenfoldDemoModal';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleScrollToDemo = () => {
    document.getElementById('live-demo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollToRegister = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      document.getElementById('contact-name')?.focus({ preventScroll: true });
    }, 520);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection onTryDemo={handleScrollToDemo} onRegister={handleScrollToRegister} />
        <SolutionsGrid />
        <IndustriesSection />
        <TenfoldCaseStudy onLaunchDemo={() => setDemoModalOpen(true)} />
        <HowItWorks />
        <ContactSection />
      </main>
      <CtaAndFooter />
      <FloatingWhatsApp />
      <TenfoldDemoModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </div>
  );
}
