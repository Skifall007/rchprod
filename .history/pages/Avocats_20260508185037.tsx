import React from 'react';
import { motion } from 'framer-motion';
import {
  AvocatsAfter,
  AvocatsBenefits,
  AvocatsCaseStudy,
  AvocatsDataMethod,
  AvocatsHero,
  AvocatsPainPoints,
  AvocatsPricing,
  AvocatsProcess,
  AvocatsScripts,
  AvocatsShowreel,
  AvocatsTarifs,
  AvocatsTestimonialAndFaq,
} from '@/components/avocats/AvocatsSections';

const Avocats: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background text-primary"
    >
      <AvocatsHero />
      <AvocatsPainPoints />
      <AvocatsProcess />
      <AvocatsDataMethod />
      <AvocatsScripts />
      <AvocatsAfter />
      <AvocatsTarifs />
      <AvocatsShowreel />
      <AvocatsCaseStudy />
      <AvocatsBenefits />
      <AvocatsPricing />
      <AvocatsTestimonialAndFaq />
    </motion.div>
  );
};

export default Avocats;
