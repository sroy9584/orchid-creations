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

interface LayoutMetrics {
  cellSize: number;
  gap: number;
  rowOffsetY: number;
  rowLengths: number[];
}

const HONEYCOMB_ROW_RATIO = Math.sqrt(3) / 2; // ~0.866 for true hexagonal offset spacing
// 10 balanced alternating desktop rows: 11 + 12 + 11 + 12 + 11 + 12 + 11 + 12 + 11 + 10 = 113
const DESKTOP_TEN_ROW_COUNTS = [11, 12, 11, 12, 11, 12, 11, 12, 11, 10];

function computeResponsiveRowLengths(total: number, maxCols: number): number[] {
  const safeMax = Math.max(4, maxCols);
  const lengths: number[] = [];
  let remaining = total;
  let rowIndex = 0;

  while (remaining > 0) {
    const target = rowIndex % 2 === 0 ? safeMax : Math.max(3, safeMax - 1);
    const count = Math.min(remaining, target);
    lengths.push(count);
    remaining -= count;
    rowIndex++;
  }

  return lengths;
}

function getLayoutMetrics(containerWidth: number): LayoutMetrics {
  // Desktop (>= 1080px container): 10 honeycomb rows (11-12 logos/row) at 72px size
  if (containerWidth >= 1080) {
    return {
      cellSize: 72,
      gap: 14,
      rowOffsetY: 2,
      rowLengths: DESKTOP_TEN_ROW_COUNTS,
    };
  }

  // Compact desktop / 1024px laptop (880px..1079px container): 10 honeycomb rows at 62px size
  if (containerWidth >= 880) {
    return {
      cellSize: 62,
      gap: 10,
      rowOffsetY: 2,
      rowLengths: DESKTOP_TEN_ROW_COUNTS,
    };
  }

  // Tablet (600px..879px container): responsive alternating honeycomb rows at 56px size
  if (containerWidth >= 600) {
    const cellSize = 56;
    const gap = 10;
    const maxCols = Math.min(12, Math.max(7, Math.floor((containerWidth + gap) / (cellSize + gap))));
    return {
      cellSize,
      gap,
      rowOffsetY: 2,
      rowLengths: computeResponsiveRowLengths(clientLogos.length, maxCols),
    };
  }

  // Mobile (< 600px container): legible 48px circles with clear spacing
  const cellSize = 48;
  const gap = 8;
  const maxCols = Math.max(4, Math.floor((containerWidth + gap) / (cellSize + gap)));
  return {
    cellSize,
    gap,
    rowOffsetY: 2,
    rowLengths: computeResponsiveRowLengths(clientLogos.length, maxCols),
  };
}

function buildHoneycombRows(logos: ClientLogo[], rowLengths: number[]): HoneycombCell[][] {
  const rows: HoneycombCell[][] = [];
  let cursor = 0;

  rowLengths.forEach((len, rowIndex) => {
    if (cursor >= logos.length) return;
    const slice = logos.slice(cursor, cursor + len);
    const rowCells: HoneycombCell[] = slice.map((logo, colIndex) => ({
      logo,
      row: rowIndex,
      col: colIndex,
      // Centering alternating 11/12 (or 11/10) rows shifts adjacent rows by exact 0.5 pitch
      x: colIndex - (slice.length - 1) / 2,
      y: rowIndex * HONEYCOMB_ROW_RATIO,
    }));
    rows.push(rowCells);
    cursor += slice.length;
  });

  return rows;
}

/** Interactive display-only 10-row honeycomb showcase of all 113 circular client logos. */
export const OurClientsSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<LayoutMetrics>(() => getLayoutMetrics(1168));
  const [hoveredCoord, setHoveredCoord] = useState<{ x: number; y: number; id: string } | null>(
    null
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateFromWidth = (width: number) => {
      setMetrics(getLayoutMetrics(width));
    };

    updateFromWidth(el.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateFromWidth(entry.contentRect.width);
      }
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const rows = useMemo(
    () => buildHoneycombRows(clientLogos, metrics.rowLengths),
    [metrics.rowLengths]
  );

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
        scale: 1.26,
        opacity: 1,
        isHovered: true,
      };
    }

    const dist = Math.hypot(cell.x - hoveredCoord.x, cell.y - hoveredCoord.y);
    // Immediate 6 honeycomb neighbors sit at dist ~1.0
    if (dist <= 1.2) {
      return {
        scale: 0.84,
        opacity: 0.84,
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
      <div className="relative rounded-3xl py-8 sm:py-11 px-4 sm:px-6 overflow-hidden border border-white/10 bg-gradient-to-br from-[#181A2A]/75 to-[#0D0E18]/70 backdrop-blur-xl shadow-[0_12px_36px_rgba(4,4,10,0.62),inset_0_1px_0_rgba(255,255,255,0.09)] cursor-default select-none">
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
              style={{
                columnGap: `${metrics.gap}px`,
                marginTop: rowIdx > 0 ? `${metrics.rowOffsetY}px` : undefined,
              }}
              className="flex items-center justify-center"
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
                    style={{
                      width: `${metrics.cellSize}px`,
                      height: `${metrics.cellSize}px`,
                    }}
                    className={`relative shrink-0 flex items-center justify-center cursor-default ${
                      isHovered ? 'z-20' : 'z-10'
                    }`}
                  >
                    <div
                      style={{
                        transform: `scale(${scale})`,
                        opacity,
                      }}
                      className={`w-full h-full rounded-full p-[2px] flex items-center justify-center overflow-hidden transition-[transform,opacity,border-color,box-shadow,background-color] duration-200 ease-out will-change-transform ${
                        isHovered
                          ? 'bg-white/[0.16] border border-[#E879F9]/80 shadow-[0_0_24px_rgba(217,70,239,0.5),0_8px_18px_rgba(4,4,10,0.75)]'
                          : 'bg-white/[0.06] border border-white/15 shadow-[0_4px_14px_rgba(4,4,10,0.5),inset_0_1px_0_rgba(255,255,255,0.12)]'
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
