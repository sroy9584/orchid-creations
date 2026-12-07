import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { OurClientsSection } from '../components/OurClientsSection';
import { CTASection } from '../components/CTASection';

export const About: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 min-h-screen overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow bg-[#D946EF]/15 w-[600px] h-[600px] top-24 left-1/4 -translate-x-1/2" />
      <div className="ambient-glow bg-[#14B8A6]/15 w-[450px] h-[450px] top-1/2 -right-24" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow-badge mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            THE STORY &amp; THE VISION
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F5F7FA] tracking-tight"
          >
            ABOUT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E879F9] to-[#2DD4BF]">
              ORCHID CREATION
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed"
          >
            A dedicated post-production studio transforming raw moments into cinematic stories through creative video editing, color grading, VFX, and sound design.
          </motion.p>
        </div>

        {/* Primary Founder & Studio Bio Section */}
        <AboutSection isFullPage={true} />

        {/* Our Clients Infinite Circular Logo Marquee */}
        <OurClientsSection />
      </div>

      <CTASection />
    </div>
  );
};

