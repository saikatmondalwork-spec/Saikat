import { MotionConfig } from 'motion/react';
import { ScrollProgress } from './components/ScrollProgress';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { InterestsSection } from './components/InterestsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ThemeSwitcher } from './components/ThemeSwitcher';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F6F5F4] selection:bg-[#0056FF]/35 selection:text-[#F6F5F4]">
        <ScrollProgress />
        <AmbientBackground />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <InterestsSection />
          <ResumeSection />
          <ContactSection />
        </main>

        <Footer />
        <ThemeSwitcher />
      </div>
    </MotionConfig>
  );
}

export default App;
