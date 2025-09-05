import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import ValueLevers from '@/components/landing/value-levers';
import BlueprintGenerator from '@/components/landing/blueprint-generator';
import SuccessStories from '@/components/landing/success-stories';
import FaqResources from '@/components/landing/faq-resources';
import ContactForm from '@/components/landing/contact-form';
import Footer from '@/components/landing/footer';
import AnimatedSection from '@/components/ui/animated-section';

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Header />
      <main className="flex-1">
        <AnimatedSection>
          <HeroSection />
        </AnimatedSection>
        <AnimatedSection>
          <ValueLevers />
        </AnimatedSection>
        <AnimatedSection>
          <BlueprintGenerator />
        </AnimatedSection>
        <AnimatedSection>
          <SuccessStories />
        </AnimatedSection>
        <AnimatedSection>
          <FaqResources />
        </AnimatedSection>
        <AnimatedSection>
          <ContactForm />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}
