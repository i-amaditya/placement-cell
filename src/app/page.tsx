import { HeroSection } from '@/components/sections/hero';
import { StatsDashboard } from '@/components/sections/stats-dashboard';
import { SuccessStories } from '@/components/sections/success-stories';
import { RecruitersShowcase } from '@/components/sections/recruiters-showcase';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsDashboard />
      <SuccessStories />
      <RecruitersShowcase />
      {/* Optionally add a Contact section later */}
    </>
  );
}
