import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IncludedSection } from './components/IncludedSection';
import { NichesSection } from './components/NichesSection';
import { ComparisonSection } from './components/ComparisonSection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection, FinalCtaAndFooter } from './components/FaqAndFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-white text-[#0B2447]">
        <Navbar />
        <main>
          <Hero />
          <IncludedSection />
          <NichesSection />
          <ComparisonSection />
          <ProcessSection />
          <FaqSection />
        </main>
        <FinalCtaAndFooter />
      </div>
    </MotionConfig>
  );
}
