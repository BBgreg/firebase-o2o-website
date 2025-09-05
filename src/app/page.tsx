import Header from '@/components/o2o/header';
import HeroSection from '@/components/o2o/hero-section';
import SocialProof from '@/components/o2o/social-proof';
import ProblemSection from '@/components/o2o/problem-section';
import SolutionSection from '@/components/o2o/solution-section';
import FoundersSection from '@/components/o2o/founders-section';
import TestimonialsSection from '@/components/o2o/testimonials-section';
import OfferSection from '@/components/o2o/offer-section';
import FinalCta from '@/components/o2o/final-cta';
import FaqSection from '@/components/o2o/faq-section';
import Footer from '@/components/o2o/footer';
import AnimatedSection from '@/components/ui/animated-section';

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <Header />
      <main className="flex-1">
        <AnimatedSection><HeroSection /></AnimatedSection>
        <AnimatedSection><SocialProof /></AnimatedSection>
        <AnimatedSection><ProblemSection /></AnimatedSection>
        <AnimatedSection><SolutionSection /></AnimatedSection>
        <AnimatedSection><FoundersSection /></AnimatedSection>
        <AnimatedSection><TestimonialsSection /></AnimatedSection>
        <AnimatedSection><OfferSection /></AnimatedSection>
        <AnimatedSection><FaqSection /></AnimatedSection>
        <AnimatedSection><FinalCta /></AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}
