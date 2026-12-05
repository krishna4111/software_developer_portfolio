import { MotionConfig } from 'framer-motion';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { TooltipProvider } from '@/components/ui/tooltip';
import { useTheme } from '@/hooks/useTheme';
import { AboutSection } from '@/sections/AboutSection';
import { ContactSection } from '@/sections/ContactSection';
import { ExperienceSection } from '@/sections/ExperienceSection';
import { HeroSection } from '@/sections/HeroSection';
import { PracticesSection } from '@/sections/PracticesSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { SkillsSection } from '@/sections/SkillsSection';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={200}>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header theme={theme} onToggleTheme={toggleTheme} />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <PracticesSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </MotionConfig>
  );
}

export default App;
