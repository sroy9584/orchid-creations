import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { ClientLogo, clientLogos } from '../data/clientsConfig';

interface HoneycombCell {
  logo: ClientLogo;
  row: number;
  col: number;
  x: number; // Horizontal coordinate in lattice pitch units
  y: number; // Vertical coordinate in lattice pitch units (sqrt(3)/2 per row)
}

const HONEYCOMB_ROW_RATIO = Math.sqrt(3) / 2; // ~0.866 for true hexagonal offset spacing
const DEFAULT_DESKTOP_COLS = 23; // 23 + 22 + 23 + 22 + 23 = 113 across 5 balanced rows

/** Split logos into alternating full/offset rows for a centered honeycomb grid. */
function buildHoneycombRows(logos: ClientLogo[], maxCols: number): HoneycombCell[][] {
  const safeMax = Math.max(4, maxCols);
  const rows: HoneycombCell[][] = [];
  let cursor = 0;
  let rowIndex = 0;

  while (cursor < logos.length) {
    const targetLen = rowIndex % 2 === 0 ? safeMax : Math.max(3, safeMax - 1);
    const slice = logos.slice(cursor, cursor + targetLen);
    const rowCells: HoneycombCell[] = slice.map((logo, colIndex) => ({
      logo,
      row: rowIndex,
      col: colIndex,
      // Centering each row shifts odd (targetLen = max - 1) rows by exactly 0.5 pitch
      x: colIndex - (slice.length - 1) / 2,
      y: rowIndex * HONEYCOMB_ROW_RATIO,
    }));

    rows.push(rowCells);
    cursor += slice.length;
    rowIndex++;
  }

  return rows;
}

/** Interactive display-only honeycomb showcase of all 113 circular client logos. */
export const OurClientsSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [maxCols, setMaxCols] = useState<number>(DEFAULT_DESKTOP_COLS);
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(false);
  const [hoveredCoord, setHoveredCoord] = useState<{ x: number; y: number; id: string } | null>(
    null
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateLayout = (width: number) => {
      const compact = width < 640;
      setIsCompactViewport(compact);
      // Cell size: 40px + 6px gap on mobile, 44px + 6px gap on tablet/desktop
      const cellSize = compact ? 40 : 44;
      const gap = 6;
      const pitch = cellSize + gap;
      const computedCols = Math.min(
        DEFAULT_DESKTOP_COLS,
        Math.max(5, Math.floor((width + gap) / pitch))
      );
      setMaxCols(computedCols);
    };

    updateLayout(el.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateLayout(entry.contentRect.width);
      }
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const rows = useMemo(() => buildHoneycombRows(clientLogos, maxCols), [maxCols]);

  const getVisualState = (cell: HoneycombCell) => {
    if (!hoveredCoord) {
      return {
        scale: 1,
        opacity: 1,
        isHovered: false,
      };
    }

    if (cell.logo.id === hoveredCoord.id) {
      return {
        scale: 1.16,
        opacity: 1,
        isHovered: true,
      };
    }

    const dist = Math.hypot(cell.x - hoveredCoord.x, cell.y - hoveredCoord.y);
    // All 6 immediate honeycomb neighbors sit at dist ~1.0
    if (dist <= 1.2) {
      return {
        scale: 0.85,
        opacity: 0.82,
        isHovered: false,
      };
    }

    return {
      scale: 1,
      opacity: 1,
      isHovered: false,
    };
  };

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

      {/* Stable Honeycomb Showcase Stage (Display-Only, No Clickable Links or Pointer Cursor) */}
      <div className="relative rounded-3xl py-7 sm:py-9 px-3 sm:px-5 overflow-hidden border border-white/10 bg-gradient-to-br from-[#181A2A]/75 to-[#0D0E18]/70 backdrop-blur-xl shadow-[0_12px_36px_rgba(4,4,10,0.62),inset_0_1px_0_rgba(255,255,255,0.09)] cursor-default select-none">
        <div className="ambient-glow bg-[#D946EF]/14 w-80 h-80 -top-28 left-1/4" />
        <div className="ambient-glow bg-[#14B8A6]/14 w-80 h-80 -bottom-28 right-1/4" />

        <div
          ref={stageRef}
          onPointerLeave={() => setHoveredCoord(null)}
          className="relative z-10 flex flex-col items-center py-2"
        >
          {rows.map((rowCells, rowIdx) => (
            <div
              key={`hc-row-${rowIdx}`}
              className={`flex items-center justify-center gap-[6px] ${
                rowIdx > 0 ? (isCompactViewport ? 'mt-0' : '-mt-[1px]') : ''
              }`}
            >
              {rowCells.map((cell) => {
                const { scale, opacity, isHovered } = getVisualState(cell);
                return (
                  <div
                    key={cell.logo.id}
                    onPointerEnter={() =>
                      setHoveredCoord({ x: cell.x, y: cell.y, id: cell.logo.id })
                    }
                    onPointerLeave={() =>
                      setHoveredCoord((prev) => (prev?.id === cell.logo.id ? null : prev))
                    }
                    className={`relative shrink-0 flex items-center justify-center cursor-default ${
                      isCompactViewport ? 'w-10 h-10' : 'w-11 h-11'
                    } ${isHovered ? 'z-20' : 'z-10'}`}
                  >
                    <div
                      style={{
                        transform: `scale(${scale})`,
                        opacity,
                      }}
                      className={`w-full h-full rounded-full p-[2px] flex items-center justify-center overflow-hidden transition-[transform,opacity,border-color,box-shadow,background-color] duration-200 ease-out will-change-transform ${
                        isHovered
                          ? 'bg-white/[0.15] border border-[#E879F9]/80 shadow-[0_0_18px_rgba(217,70,239,0.45),0_6px_14px_rgba(4,4,10,0.7)]'
                          : 'bg-white/[0.06] border border-white/15 shadow-[0_4px_12px_rgba(4,4,10,0.5),inset_0_1px_0_rgba(255,255,255,0.12)]'
                      }`}
                    >
                      <img
                        src={cell.logo.src}
                        alt={cell.logo.alt}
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
    </section>
  );
};
