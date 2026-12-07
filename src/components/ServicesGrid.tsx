import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Sparkles,
  HeartHandshake,
  Gem,
  Gift,
  Music,
  Clapperboard,
  Video,
  Briefcase,
  TrendingUp,
  Smartphone,
  Image,
  Palette,
  SunMedium,
  Layers,
  Boxes,
  Volume2,
  Sliders,
  CheckCircle2,
  LucideIcon,
} from 'lucide-react';
import { ServiceItem } from '../types/services';
import { servicesConfig } from '../data/servicesConfig';

// Map icon name strings to Lucide components
const iconMap: Record<string, LucideIcon> = {
  Film,
  Sparkles,
  HeartHandshake,
  Gem,
  Gift,
  Music,
  Clapperboard,
  Video,
  Briefcase,
  TrendingUp,
  Smartphone,
  Image,
  Palette,
  SunMedium,
  Layers,
  Boxes,
  Volume2,
  Sliders,
};

interface ServicesGridProps {
  previewOnly?: boolean;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ previewOnly = false }) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const services = previewOnly
    ? servicesConfig.filter((s) => s.featuredInHome)
    : servicesConfig;

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'wedding', label: 'Wedding & Rituals' },
    { id: 'cinematic', label: 'Films & Music' },
    { id: 'commercial', label: 'Commercial & Reels' },
  ];

  const filteredServices = activeTab === 'all'
    ? services
    : services.filter((s) => s.category === activeTab);

  return (
    <div className="w-full">
      {/* Category Tabs (Full Services page only) */}
      {!previewOnly && (
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-8 pt-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                activeTab === cat.id
                  ? 'glass-pill active text-white shadow-glow-accent'
                  : 'glass-pill text-neutral-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* Services Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Film;

            return (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between group hover:border-[#D946EF]/30"
              >
                <div>
                  {/* Icon & Category Badge */}
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D946EF]/15 to-[#7C3AED]/15 border border-[#D946EF]/30 flex items-center justify-center text-[#E879F9] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] group-hover:scale-110 group-hover:from-[#D946EF]/30 group-hover:to-[#14B8A6]/25 group-hover:border-[#E879F9]/50 group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.05] text-neutral-300 border border-white/10">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base sm:text-lg font-bold text-[#F5F7FA] group-hover:text-[#E879F9] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Deliverables / Key Highlights */}
                {service.deliverables && service.deliverables.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/10">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 font-mono mb-1.5">
                      Key Deliverables
                    </div>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-neutral-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

