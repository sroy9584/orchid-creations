import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import { clientLogos } from '../data/clientsConfig';

const AUTO_SCROLL_SPEED_PX_PER_SEC = 42;

/** Normalize horizontal offset into (-width, 0] for seamless infinite looping in either direction. */
function wrapOffset(value: number, width: number): number {
  if (width <= 0) return 0;
  let wrapped = value % width;
  if (wrapped > 0) wrapped -= width;
  if (wrapped <= -width) wrapped += width;
  return wrapped === 0 ? 0 : wrapped;
}

/** Single-row infinite client logo showcase for Home with hover-pause and horizontal mouse dragging. */
export const HomeClientsSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupARef = useRef<HTMLDivElement>(null);

  const setWidthRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartOffsetRef = useRef<number>(0);

  const [hoveredLogoKey, setHoveredLogoKey] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const applyTransform = useCallback(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    }
  }, []);

  // Measure the exact width of one 113-logo group so seamless wrapping never jumps or gaps
  useEffect(() => {
    const groupEl = groupARef.current;
    if (!groupEl) return;

    const measure = () => {
      const width = groupEl.getBoundingClientRect().width;
      if (width > 0) {
        setWidthRef.current = width;
        offsetRef.current = wrapOffset(offsetRef.current, width);
        applyTransform();
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(groupEl);
    return () => observer.disconnect();
  }, [applyTransform]);

  // Continuous right-to-left animation loop (paused while hovering a logo or dragging)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isHoveredRef.current && !isDraggingRef.current && setWidthRef.current > 0) {
        offsetRef.current = wrapOffset(
          offsetRef.current - AUTO_SCROLL_SPEED_PX_PER_SEC * dt,
          setWidthRef.current
        );
        applyTransform();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform]);

  const handleRowPointerLeave = () => {
    isHoveredRef.current = false;
    setHoveredLogoKey(null);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }

    isDraggingRef.current = true;
    isHoveredRef.current = false;
    setHoveredLogoKey(null);
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    offsetRef.current = wrapOffset(dragStartOffsetRef.current + deltaX, setWidthRef.current);
    applyTransform();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Safe ignore if already released
    }
    isDraggingRef.current = false;
    isHoveredRef.current = false;
    setIsDragging(false);
  };

  return (
    <section
      id="our-clients"
      className="relative py-10 sm:py-14 section-divider overflow-hidden select-none"
    >
      <div className="ambient-glow bg-[#D946EF]/12 w-[450px] h-[450px] top-1/2 left-1/4 -translate-y-1/2" />
      <div className="ambient-glow bg-[#14B8A6]/12 w-[450px] h-[450px] top-1/2 right-1/4 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="eyebrow-badge mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            TRUSTED CREATIVE PARTNERS
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            OUR{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E879F9] to-[#2DD4BF]">
              CLIENTS
            </span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-400">
            Proudly collaborating with 110+ photography houses, wedding filmmakers, and creative production studios.
          </p>
        </div>

        {/* Single Horizontal Draggable Infinite Row Stage */}
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#181A2A]/75 to-[#0D0E18]/70 backdrop-blur-xl shadow-[0_12px_36px_rgba(4,4,10,0.62),inset_0_1px_0_rgba(255,255,255,0.09)] overflow-hidden">
          <div
            onPointerLeave={handleRowPointerLeave}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
            }}
            className={`relative w-full py-5 sm:py-6 overflow-hidden touch-pan-y select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            aria-label="Our Clients logo showcase row. Drag horizontally to scroll or hover to pause."
          >
            <div ref={trackRef} className="flex flex-nowrap w-max will-change-transform">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  ref={copyIdx === 0 ? groupARef : undefined}
                  aria-hidden={copyIdx === 1 ? true : undefined}
                  className="flex flex-nowrap items-center gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0"
                >
                  {clientLogos.map((logo) => {
                    const key = `${copyIdx}-${logo.id}`;
                    const isHovered = !isDragging && hoveredLogoKey === key;

                    return (
                      <div
                        key={key}
                        onPointerEnter={(e) => {
                          if (!isDraggingRef.current && e.pointerType !== 'touch') {
                            isHoveredRef.current = true;
                            setHoveredLogoKey(key);
                          }
                        }}
                        onPointerLeave={() => {
                          setHoveredLogoKey((prev) => (prev === key ? null : prev));
                        }}
                        className={`relative w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 flex items-center justify-center ${
                          isHovered ? 'z-20' : 'z-10'
                        }`}
                      >
                        <div
                          style={{
                            transform: isHovered ? 'scale(1.18)' : 'scale(1)',
                          }}
                          className={`w-full h-full rounded-full p-[2px] flex items-center justify-center overflow-hidden transition-[transform,border-color,box-shadow,background-color] duration-200 ease-out will-change-transform ${
                            isHovered
                              ? 'bg-white/[0.16] border border-[#E879F9]/80 shadow-[0_0_20px_rgba(217,70,239,0.48),0_6px_14px_rgba(4,4,10,0.7)]'
                              : 'bg-white/[0.06] border border-white/15 shadow-[0_4px_12px_rgba(4,4,10,0.5),inset_0_1px_0_rgba(255,255,255,0.12)]'
                          }`}
                        >
                          <img
                            src={logo.src}
                            alt={copyIdx === 0 ? logo.alt : ''}
                            draggable={false}
                            decoding="async"
                            className="w-full h-full object-contain rounded-full pointer-events-none select-none"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
