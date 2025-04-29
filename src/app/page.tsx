import { HeroSection } from '@/components/sections/hero';
import { StatsDashboard } from '@/components/sections/stats-dashboard';
import { SuccessStories } from '@/components/sections/success-stories';
import { RecruitersShowcase } from '@/components/sections/recruiters-showcase';
import { OverviewSection } from '@/components/sections/overview'; // Import Overview section
import { MissionVisionSection } from '@/components/sections/mission-vision'; // Import Mission/Vision section
import { ImportantLinksSection } from '@/components/sections/important-links'; // Import Important Links section
import { ContactSection } from '@/components/sections/contact-section'; // Import Contact section

export default function Home() {
  return (
    <>
      <HeroSection />
      <OverviewSection /> {/* Add Overview section */}
      <MissionVisionSection /> {/* Add Mission/Vision section */}
      <StatsDashboard />
      <SuccessStories />
      <RecruitersShowcase />
      <ImportantLinksSection /> {/* Add Important Links section */}
      <ContactSection /> {/* Add Contact section */}
    </>
  );
}
