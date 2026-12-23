import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSeasonalTheme } from '../../config/seasonalTheme';

const HIDDEN_BANNER_PATHS = new Set([
  '/consultation',
  '/book',
  '/contact',
  '/thank-you',
  '/conversion',
  '/whatsapp-conversion',
  '/confirmation',
  '/privacy',
  '/privacy-policy',
  '/share-review',
  '/clinic-inbox',
]);

const LIGHT_BULBS = [
  { x: 4, y: 10, delay: 'a' },
  { x: 10, y: 16, delay: 'b' },
  { x: 17, y: 11, delay: 'a' },
  { x: 24, y: 7, delay: 'b' },
  { x: 31, y: 14, delay: 'a' },
  { x: 39, y: 9, delay: 'b' },
  { x: 47, y: 7, delay: 'a' },
  { x: 55, y: 13, delay: 'b' },
  { x: 63, y: 8, delay: 'a' },
  { x: 71, y: 14, delay: 'b' },
  { x: 79, y: 8, delay: 'a' },
  { x: 86, y: 15, delay: 'b' },
  { x: 92, y: 10, delay: 'a' },
  { x: 97, y: 14, delay: 'b' },
] as const;

const SNOWFLAKES = [
  { left: '5%', size: 3, duration: '4.8s', delay: '0s' },
  { left: '14%', size: 2.5, duration: '5.6s', delay: '1.1s' },
  { left: '23%', size: 4, duration: '4.9s', delay: '0.4s' },
  { left: '34%', size: 2.5, duration: '6.2s', delay: '1.7s' },
  { left: '44%', size: 3.5, duration: '5.1s', delay: '0.6s' },
  { left: '56%', size: 2.5, duration: '5.9s', delay: '2.0s' },
  { left: '67%', size: 4, duration: '4.7s', delay: '0.3s' },
  { left: '78%', size: 3, duration: '5.4s', delay: '1.4s' },
  { left: '88%', size: 3.5, duration: '5.0s', delay: '0.9s' },
  { left: '95%', size: 3, duration: '5.7s', delay: '2.3s' },
] as const;

/**
 * 2026 Minimalist Luxury Christmas Announcement Bar:
 * - Clean geometric typography (Plus Jakarta Sans, zero retro cursive) + crisp matte-white CTA pill
 * - Isolated transparent Elf (left) & Santa Sleigh (right) PNGs framed smoothly in midnight sky
 * - Subtle draped gold string lights + soft falling CSS snowflakes across all screen widths & zoom levels
 * - Zero close button; clicking anywhere opens /packages
 */
export const SeasonalTopBanner: React.FC = () => {
  const seasonal = useSeasonalTheme();
  const { pathname } = useLocation();

  const { topBanner } = seasonal;
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (!topBanner.enabled || HIDDEN_BANNER_PATHS.has(normalizedPath)) {
    return null;
  }

  return (
    <Link
      to={topBanner.ctaTo || '/packages'}
      aria-label={`${topBanner.highlight} — ${topBanner.message} (${topBanner.dateRange || ''})`}
      className="group relative z-50 block w-full overflow-hidden bg-[linear-gradient(90deg,#05101f_0%,#091c36_22%,#0e294d_50%,#091c36_78%,#05101f_100%)] border-b border-white/15 select-none cursor-pointer"
    >
      {/* Draped Minimal Gold String Light Wire */}
      <svg
        viewBox="0 0 1000 24"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 w-full h-5 opacity-75"
      >
        <path
          d="M0,3 Q95,19 200,5 T400,6 T600,6 T800,6 T1000,4"
          fill="none"
          stroke="rgba(253, 230, 138, 0.24)"
          strokeWidth="1"
        />
      </svg>

      {/* Soft Warm Champagne Micro-Bulbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-5">
        {LIGHT_BULBS.map((bulb, idx) => (
          <span
            key={idx}
            style={{ left: `${bulb.x}%`, top: `${bulb.y}px` }}
            className={`absolute w-1.5 h-1.5 rounded-full bg-amber-200/90 shadow-[0_0_7px_1.5px_rgba(253,224,71,0.55)] ${
              bulb.delay === 'a' ? 'dh-twinkle-a' : 'dh-twinkle-b'
            }`}
          />
        ))}
      </div>

      {/* Delicate Falling Snow Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
            className="dh-snowflake absolute -top-2 rounded-full bg-white/75 shadow-[0_0_4px_rgba(255,255,255,0.6)]"
          />
        ))}
      </div>

      {/* Subtle Edge Horizon Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-200/35 to-transparent"
      />

      {/* Fluid Responsive Bar Row */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-2.5 sm:px-6 h-[46px] sm:h-[54px] flex items-center justify-between gap-2 sm:gap-4">
        {/* LEFT CHARACTER: Holiday Elf PNG */}
        <div className="flex items-center shrink-0">
          {topBanner.elfImageSrc && (
            <div className="relative flex items-center justify-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-amber-200/15 blur-md"
              />
              <img
                src={topBanner.elfImageSrc}
                alt="Festive Elf"
                width={468}
                height={655}
                draggable={false}
                className="relative h-9 sm:h-11 lg:h-12 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
        </div>

        {/* CENTER: Sleek 2026 Minimalist Typography + Crisp Pill */}
        <div className="flex-1 min-w-0 flex items-center justify-center gap-2 sm:gap-3 md:gap-4 overflow-hidden font-sans">
          <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-amber-200/90 whitespace-nowrap shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_6px_rgba(252,211,77,0.8)]" />
            <span>{topBanner.highlight}</span>
          </span>

          <span className="hidden lg:block w-px h-3.5 bg-white/15 shrink-0" aria-hidden="true" />

          <span className="truncate text-[11.5px] sm:text-[13px] font-medium text-white tracking-[-0.01em]">
            {topBanner.message}
          </span>

          {topBanner.dateRange && (
            <>
              <span className="hidden md:block w-px h-3.5 bg-white/15 shrink-0" aria-hidden="true" />
              <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/15 text-slate-200 text-[11px] font-normal tracking-wide whitespace-nowrap backdrop-blur-xs">
                {topBanner.dateRange}
              </span>
            </>
          )}

          {/* 2026 Sleek Matte-White Action Pill */}
          <span className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1 rounded-full bg-white text-slate-950 text-[10.5px] sm:text-[11.5px] font-semibold tracking-tight whitespace-nowrap shrink-0 shadow-[0_1px_12px_rgba(255,255,255,0.2)] group-hover:bg-sky-50 transition-all">
            <span>{topBanner.ctaLabel}</span>
            <ArrowRight className="w-3 h-3 text-[#0284C7] group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>

        {/* RIGHT CHARACTER: Santa Sleigh + Reindeer PNG */}
        <div className="hidden min-[380px]:flex items-center shrink-0 relative">
          {topBanner.sleighImageSrc && (
            <div className="relative flex items-center justify-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-full bg-amber-300/15 blur-md"
              />
              <img
                src={topBanner.sleighImageSrc}
                alt="Santa Sleigh and Reindeer"
                width={920}
                height={953}
                draggable={false}
                className="relative h-9 sm:h-11 lg:h-12 w-auto object-contain drop-shadow-[0_2px_8px_rgba(253,224,71,0.25)] group-hover:-translate-x-0.5 transition-transform duration-300"
              />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};
