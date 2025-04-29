import { HeroSection } from '@/components/sections/hero';
import { StatsDashboard } from '@/components/sections/stats-dashboard';
import { SuccessStories } from '@/components/sections/success-stories';
import { RecruitersShowcase } from '@/components/sections/recruiters-showcase';
import { OverviewSection } from '@/components/sections/overview'; // Import Overview section
import { MissionVisionSection } from '@/components/sections/mission-vision'; // Import Mission/Vision section

export default function Home() {
  return (
    <>
      <HeroSection />
      <OverviewSection /> {/* Add Overview section */}
      <MissionVisionSection /> {/* Add Mission/Vision section */}
      <StatsDashboard />
      <SuccessStories />
      <RecruitersShowcase />
      {/* Optionally add a Contact section later */}
    </>
  );
}
