import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import HeroSection from '../components/landing/HeroSection';
import ProductPreview from '../components/landing/ProductPreview';
import FeaturesSection from '../components/landing/FeaturesSection';
import CollaborationSection from '../components/landing/CollaborationSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import UseCasesSection from '../components/landing/UseCasesSection';
import PricingSection from '../components/landing/PricingSection';
import CtaSection from '../components/landing/CtaSection';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#20212A] flex flex-col font-sans selection:bg-[#E98B70]/20 selection:text-[#20212A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductPreview />
        <FeaturesSection />
        <CollaborationSection />
        <HowItWorksSection />
        <UseCasesSection />
        <PricingSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
