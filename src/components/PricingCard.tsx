import React from 'react';
import { motion } from 'framer-motion';
import { Check, MessageSquare, Sparkles } from 'lucide-react';
import { PricingPackage } from '../types/pricing';
import { getWhatsAppLink } from '../data/socialLinks';

interface PricingCardProps {
  pkg: PricingPackage;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg }) => {
  const whatsappHref = getWhatsAppLink(pkg.whatsappMessage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
        pkg.popular
          ? 'glass-card border-[#D977BF]/55 shadow-glow-accent bg-gradient-to-b from-[#592D4D]/35 via-[#192526]/75 to-[#107361]/15'
          : 'glass-card'
      }`}
    >
      {/* Popular Badge */}
      {pkg.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#BF54A3] to-[#592D4D] text-white text-xs font-bold uppercase tracking-wider shadow-[0_6px_20px_rgba(191,84,163,0.45)] flex items-center gap-1.5 border border-white/25">
          <Sparkles className="w-3.5 h-3.5" />
          MOST POPULAR
        </div>
      )}

      <div>
        {/* Title & Subtitle */}
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          {pkg.title}
        </h3>
        {pkg.subtitle && (
          <p className="mt-2 text-xs sm:text-sm text-neutral-400 min-h-[40px] leading-relaxed">
            {pkg.subtitle}
          </p>
        )}

        {/* Price Figure */}
        <div className="mt-6 mb-6 pb-6 border-b border-white/10">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F0F2F2] to-[#D977BF]">
              {pkg.price}
            </span>
          </div>
          {pkg.priceNote && (
            <span className="text-xs text-[#D977BF] font-medium block mt-1">
              {pkg.priceNote}
            </span>
          )}
        </div>

        {/* Deliverables Box */}
        <div className="p-4 rounded-xl bg-white/[0.045] border border-white/10 mb-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#D977BF] font-semibold block mb-2">
            Deliverables Included:
          </span>
          <ul className="space-y-1.5">
            {pkg.deliverables.map((item, i) => (
              <li key={i} className="text-xs sm:text-sm font-medium text-white/90 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#189981] shadow-[0_0_8px_rgba(24,153,129,0.75)] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Features Checklist */}
        <div className="space-y-2.5 mb-8">
          <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-semibold block">
            Features &amp; Workflow:
          </span>
          {pkg.features.map((feat, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-300">
              <Check className="w-4 h-4 text-[#22B89C] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp CTA Action */}
      <div className="pt-4 border-t border-white/10">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full py-3.5 px-6 rounded-full font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
            pkg.popular
              ? 'glass-btn-primary shadow-glow-accent'
              : 'glass-btn-secondary hover:border-[#BF54A3]/50'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>BOOK THIS PACKAGE</span>
        </a>
      </div>
    </motion.div>
  );
};

