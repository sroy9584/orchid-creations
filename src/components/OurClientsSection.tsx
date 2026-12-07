import React from 'react';
import { Sparkles } from 'lucide-react';
import { ClientLogo, clientLogoRows } from '../data/clientsConfig';

interface MarqueeRowConfig {
  id: string;
  logos: ClientLogo[];
  animationClass: string;
}

const CLIENT_MARQUEE_ROWS: MarqueeRowConfig[] = [
  { id: 'row-1', logos: clientLogoRows.row1, animationClass: 'clients-marquee-left' },
  { id: 'row-2', logos: clientLogoRows.row2, animationClass: 'clients-marquee-right' },
  { id: 'row-3', logos: clientLogoRows.row3, animationClass: 'clients-marquee-left' },
  { id: 'row-4', logos: clientLogoRows.row4, animationClass: 'clients-marquee-right-slow' },
];

/** Non-interactive infinite marquee showcase of all 113 circular client logos across 4 alternating rows. */
export const OurClientsSection: React.FC = () => {
  return (
    <section className="mt-20 pt-16 section-divider select-none">
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <div className="eyebrow-badge mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          TRUSTED CREATIVE PARTNERS
        </div>
        <h3 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
          OUR{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E879F9] to-[#2DD4BF]">
            CLIENTS
          </span>
        </h3>
        <p className="mt-2.5 text-sm text-neutral-400">
          Proudly collaborating with 110+ photography houses, wedding filmmakers, and creative production studios.
        </p>
      </div>

      {/* Frosted Obsidian Stage with 4 Alternating Non-Clickable Infinite Logo Rows */}
      <div className="relative glass-card rounded-3xl py-7 sm:py-9 overflow-hidden border border-white/10 pointer-events-none select-none cursor-default">
        <div className="ambient-glow bg-[#D946EF]/15 w-72 h-72 -top-24 left-1/4" />
        <div className="ambient-glow bg-[#14B8A6]/15 w-72 h-72 -bottom-24 right-1/4" />

        <div className="relative z-10 space-y-4 sm:space-y-5 clients-marquee-mask">
          {CLIENT_MARQUEE_ROWS.map((row) => (
            <div key={row.id} className="w-full overflow-hidden">
              <div className={`clients-marquee-track ${row.animationClass}`}>
                {/* Primary Track */}
                <div className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0">
                  {row.logos.map((logo) => (
                    <div
                      key={`${row.id}-a-${logo.id}`}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-white/[0.045] border border-white/15 shadow-[0_6px_20px_rgba(4,4,10,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] shrink-0 flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        draggable={false}
                        decoding="async"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  ))}
                </div>

                {/* Duplicate Track for Seamless Infinite Loop */}
                <div className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0" aria-hidden="true">
                  {row.logos.map((logo) => (
                    <div
                      key={`${row.id}-b-${logo.id}`}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-white/[0.045] border border-white/15 shadow-[0_6px_20px_rgba(4,4,10,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] shrink-0 flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={logo.src}
                        alt=""
                        draggable={false}
                        decoding="async"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
