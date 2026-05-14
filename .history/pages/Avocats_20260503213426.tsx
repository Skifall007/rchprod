import React from 'react';
import {
  AvocatsBenefits,
  AvocatsDataMethod,
  AvocatsHero,
  AvocatsPainPoints,
  AvocatsPricing,
  AvocatsProcess,
  AvocatsShowreel,
  AvocatsTestimonialAndFaq,
} from '@/components/avocats/AvocatsSections';

const Avocats: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-primary">
      <AvocatsHero />
      <AvocatsPainPoints />
      <AvocatsProcess />
      <AvocatsDataMethod />
      <AvocatsShowreel />
      <AvocatsBenefits />
      <AvocatsPricing />
      <AvocatsTestimonialAndFaq />
    </div>
  );
};

export default Avocats;
