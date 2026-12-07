import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, Mail, MapPin, MessageSquare, Instagram, Youtube, Facebook } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { socialLinks } from '../data/socialLinks';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="w-4 h-4" />;
      case 'youtube':
        return <Youtube className="w-4 h-4" />;
      case 'facebook':
        return <Facebook className="w-4 h-4" />;
      case 'whatsapp':
        return <MessageSquare className="w-4 h-4" />;
      default:
        return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <footer className="relative z-10 mt-24 section-divider bg-[#07070C]/95 overflow-hidden">
      {/* Ambient background glows (Orchid & Emerald) */}
      <div className="ambient-glow bg-[#D946EF]/15 w-96 h-96 -bottom-48 -left-24" />
      <div className="ambient-glow bg-[#14B8A6]/15 w-96 h-96 -bottom-48 -right-24" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-block group">
              <img
                src="./assets/logo/orchid-wordmark.png"
                alt="Orchid Creation - Giving Wings to Your Stories"
                className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

          <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
            Transforming raw moments into cinematic stories. Founded by {siteConfig.founderName}, we craft compelling wedding films, music videos, and commercial post-production with precision and emotion.
          </p>

          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <MapPin className="w-4 h-4 text-[#D946EF] shrink-0" />
            <span>{siteConfig.location}</span>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-white/90 font-semibold font-mono">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="hover:text-[#D946EF] transition-colors inline-block"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Core Services */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-white/90 font-semibold font-mono">
            Expertise
          </h4>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li>
              <Link to="/portfolio" className="hover:text-[#D946EF] transition-colors">
                Bengali Wedding Films
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className="hover:text-[#D946EF] transition-colors">
                Cinematic Teasers &amp; Highlights
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[#D946EF] transition-colors">
                DaVinci Color Grading
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[#D946EF] transition-colors">
                2D/3D Motion Graphics
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-[#D946EF] transition-colors">
                Brand Reels &amp; Shorts
              </Link>
            </li>
          </ul>
        </div>

        {/* Socials & Connect */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-white/90 font-semibold font-mono">
            Connect
          </h4>
          <p className="text-xs text-neutral-400">
            Available for project discussions, footage review, and custom quotations.
          </p>

          <div className="flex items-center gap-2.5 flex-wrap pt-1">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.title}
                className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-[#D946EF]/25 border border-white/10 hover:border-[#E879F9]/50 text-neutral-300 hover:text-white flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_0_18px_rgba(217,70,239,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105"
              >
                {getSocialIcon(social.platform)}
              </a>
            ))}
          </div>

          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#E879F9] hover:text-white transition-colors group"
            >
              <span>Request Project Proposal</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>© 2026 Orchid Creation. All Rights Reserved. Crafted for Sourav Roy.</p>

        <div className="flex items-center gap-6">
          <span className="font-mono text-[11px] text-neutral-400">
            EST. {siteConfig.establishedYear} • {siteConfig.yearsOfExperience} Industry Experience
          </span>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
            aria-label="Back to top"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
    </footer>
  );
};

