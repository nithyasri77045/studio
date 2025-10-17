import AiReviewSection from '@/components/landing/ai-review-section';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import ProjectsSection from '@/components/landing/projects-section';
import SkillsSection from '@/components/landing/skills-section';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <AiReviewSection />
      </main>
      <Footer />
    </div>
  );
}
