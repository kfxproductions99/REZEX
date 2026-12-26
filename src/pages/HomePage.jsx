import React from 'react';
import HeroBanner from '../components/home/HeroBanner';
import CategoryPills from '../components/home/CategoryPills';
import LatestCollectionSection from '../components/home/LatestCollectionSection';
import HoodiesSection from '../components/home/HoodiesSection';
import ReviewsSection from '../components/home/ReviewsSection';
import BrandIntroSection from '../components/home/BrandIntroSection';
import ThreeReasonsSection from '../components/home/ThreeReasonsSection';
import BeyondTheGymSection from '../components/home/BeyondTheGymSection';
import ProductGuideSection from '../components/home/ProductGuideSection';
import SizeGuideSection from '../components/home/SizeGuideSection';
import TransparencySection from '../components/home/TransparencySection';
import FaqSection from '../components/home/FaqSection';
import FinalCtaSection from '../components/home/FinalCtaSection';
import DeliveryBenefitsSection from '../components/home/DeliveryBenefitsSection';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Banner */}
      <HeroBanner />

      {/* 2. Product Category Navigation */}
      <CategoryPills />

      {/* 3. Latest Collection */}
      <LatestCollectionSection />

      {/* 5. Hoodies & Jackets */}
      <HoodiesSection />

      {/* 8. Customer Reviews */}
      <ReviewsSection />

      {/* 9. Brand Introduction */}
      <BrandIntroSection />

      {/* 10. Three Reasons Customers Choose the Brand */}
      <ThreeReasonsSection />

      {/* 11. Beyond the Gym */}
      <BeyondTheGymSection />

      {/* 12. Shopping Categories / Product Guide */}
      <ProductGuideSection />

      {/* 13. Size Guide */}
      <SizeGuideSection />

      {/* 14. Transparency / Trust Section */}
      <TransparencySection />

      {/* 15. Frequently Asked Questions */}
      <FaqSection />

      {/* 16. Final Shopping CTA */}
      <FinalCtaSection />

      {/* 17. Delivery Benefits */}
      <DeliveryBenefitsSection />
    </div>
  );
}
