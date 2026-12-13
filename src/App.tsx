import HeroSection from './components/hero/HeroSection';
import ServicesSection from './components/sections/ServicesSection';
import ProjectsSection from './components/sections/ProjectsSection';
import AboutSection from './components/sections/AboutSection';
import ProcessSection from './components/sections/ProcessSection';
import TechnologiesSection from './components/sections/TechnologiesSection';
import WhyChooseUsSection from './components/sections/WhyChooseUsSection';
import FaqSection from './components/sections/FaqSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#05030D] text-white">
      <main>
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <AboutSection />
        <ProcessSection />
        <TechnologiesSection />
        <WhyChooseUsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
