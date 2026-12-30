import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkSection from './components/WorkSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import StatementSection from './components/StatementSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#12100e] text-[#f5f0e8]">
      <Navbar />
      <main>
        <HeroSection />
        <WorkSection />
        <ExperienceSection />
        <SkillsSection />
        <StatementSection />
      </main>
      <ContactSection />
    </div>
  );
}
