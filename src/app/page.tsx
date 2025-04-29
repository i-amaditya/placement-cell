import { HeroSection } from '@/components/sections/hero';
import { StatsDashboard } from '@/components/sections/stats-dashboard';
import { SuccessStories } from '@/components/sections/success-stories';
import { RecruitersShowcase } from '@/components/sections/recruiters-showcase';
import { OverviewSection } from '@/components/sections/overview'; // Keep for content, remove from nav
import { MissionVisionSection } from '@/components/sections/mission-vision'; // Keep for content, remove from nav
import { ImportantLinksSection } from '@/components/sections/important-links';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <>
      {/* Section IDs match the updated header links */}
      <HeroSection /> {/* id="hero" implicitly via section tag or add manually if needed */}
      <OverviewSection /> {/* id="overview" - Keep content even if not in main nav */}
      <MissionVisionSection /> {/* id="mission-vision" - Keep content even if not in main nav */}
      <StatsDashboard /> {/* id="dashboard" */}
      <SuccessStories /> {/* id="stories" */}
      <RecruitersShowcase /> {/* id="recruiters" */}
      <ImportantLinksSection /> {/* id="important-links" */}
      <ContactSection /> {/* id="contact" */}
    </>
  );
}
