import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Gift, Sparkles } from 'lucide-react';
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
  { x: 3, y: 12, delay: 'a' },
  { x: 8, y: 18, delay: 'b' },
  { x: 13, y: 14, delay: 'a' },
  { x: 19, y: 9, delay: 'b' },
  { x: 25, y: 16, delay: 'a' },
  { x: 32, y: 11, delay: 'b' },
  { x: 39, y: 8, delay: 'a' },
  { x: 46, y: 15, delay: 'b' },
  { x: 54, y: 10, delay: 'a' },
  { x: 61, y: 16, delay: 'b' },
  { x: 68, y: 9, delay: 'a' },
  { x: 75, y: 15, delay: 'b' },
  { x: 81, y: 10, delay: 'a' },
  { x: 87, y: 17, delay: 'b' },
  { x: 93, y: 12, delay: 'a' },
  { x: 97, y: 16, delay: 'b' },
] as const;

const SNOWFLAKES = [
  { left: '4%', size: 4, duration: '4.6s', delay: '0s' },
  { left: '12%', size: 3, duration: '5.4s', delay: '1.1s' },
  { left: '21%', size: 5, duration: '4.8s', delay: '0.4s' },
  { left: '31%', size: 3, duration: '6.1s', delay: '1.8s' },
  { left: '42%', size: 4, duration: '5.0s', delay: '0.7s' },
  { left: '55%', size: 3, duration: '5.8s', delay: '2.1s' },
  { left: '66%', size: 5, duration: '4.5s', delay: '0.3s' },
  { left: '77%', size: 3, duration: '5.5s', delay: '1.5s' },
  { left: '86%', size: 4, duration: '4.9s', delay: '0.9s' },
  { left: '94%', size: 4, duration: '5.7s', delay: '2.4s' },
] as const;

/**
 * Custom responsive CSS + SVG Christmas Top Announcement Bar:
 * - Full-width deep midnight-navy sky with SVG string lights, twinkling gold bulbs, and falling snowflakes
 * - Crisp live typography (no blurry image text) that scales cleanly across phones, laptops, ultrawide, and zoom
 * - Ready slots on the far left (Elf) and far right (Santa Sleigh) for custom transparent character PNGs
 * - No close button; clicking anywhere opens /packages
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
      className="group relative z-50 block w-full overflow-hidden bg-[linear-gradient(90deg,#051224_0%,#0a2242_25%,#0f305c_50%,#0a2242_75%,#051224_100%)] border-b border-amber-300/35 select-none cursor-pointer"
    >
      {/* Draped Christmas String Lights (Full Width SVG) */}
      <svg
        viewBox="0 0 1000 28"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 w-full h-5 sm:h-6 opacity-90"
      >
        <path
          d="M0,4 Q90,22 190,6 T390,7 T590,7 T790,7 T1000,5"
          fill="none"
          stroke="rgba(253, 230, 138, 0.32)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Twinkling Gold String-Light Bulbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-6">
        {LIGHT_BULBS.map((bulb, idx) => (
          <span
            key={idx}
            style={{ left: `${bulb.x}%`, top: `${bulb.y}px` }}
            className={`absolute w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-200 shadow-[0_0_8px_2px_rgba(251,191,36,0.75)] ${
              bulb.delay === 'a' ? 'dh-twinkle-a' : 'dh-twinkle-b'
            }`}
          />
        ))}
      </div>

      {/* Subtle Drifting Snowflakes */}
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
            className="dh-snowflake absolute -top-2 rounded-full bg-white/85 shadow-[0_0_6px_rgba(255,255,255,0.7)]"
          />
        ))}
      </div>

      {/* Subtle Bottom Horizon Snow Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-200/45 to-transparent"
      />

      {/* Responsive Foreground Content Row */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-2.5 sm:px-6 min-h-[46px] sm:min-h-[54px] py-1.5 flex items-center justify-between gap-2 sm:gap-4">
        {/* LEFT CHARACTER SLOT (Elf PNG goes here cleanly once supplied) */}
        <div className="hidden sm:flex items-center shrink-0 min-w-[44px] lg:min-w-[84px] justify-start">
          {topBanner.elfImageSrc ? (
            <img
              src={topBanner.elfImageSrc}
              alt="Holiday Elf"
              className="h-10 lg:h-11 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            />
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-300/30 text-emerald-200 text-[10px] font-bold tracking-wider uppercase">
              <Gift className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden xl:inline">Holiday Gifts</span>
            </div>
          )}
        </div>

        {/* CENTER CRISP OFFER COPY & CTA */}
        <div className="flex-1 min-w-0 flex items-center justify-center gap-2 sm:gap-3.5 md:gap-4 overflow-hidden">
          <span className="inline-flex items-center gap-1 shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="font-serif italic font-bold text-[15px] sm:text-[18px] md:text-[20px] leading-none bg-gradient-to-r from-[#fef08a] via-[#f59e0b] to-[#fde68a] bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">
              {topBanner.highlight}
            </span>
          </span>

          <span className="text-sky-200/35 font-light" aria-hidden="true">
            |
          </span>

          <span className="truncate font-sans font-semibold text-white text-[11px] sm:text-[13px] md:text-sm tracking-tight">
            {topBanner.message}
          </span>

          {topBanner.dateRange && (
            <span className="hidden md:inline-flex items-center px-3 py-0.5 rounded-full bg-white/10 border border-sky-200/25 text-sky-100 text-[11px] font-medium whitespace-nowrap backdrop-blur-xs shadow-inner">
              {topBanner.dateRange}
            </span>
          )}

          <span className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1 rounded-full bg-gradient-to-b from-[#e11d48] via-[#dc2626] to-[#991b1b] border border-amber-300/80 text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 shadow-[0_0_14px_rgba(245,158,11,0.3)] group-hover:brightness-110 transition-all">
            <span>{topBanner.ctaLabel}</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>

        {/* RIGHT CHARACTER SLOT (Santa Sleigh PNG goes here cleanly once supplied) */}
        <div className="hidden sm:flex items-center shrink-0 min-w-[44px] lg:min-w-[84px] justify-end relative">
          {topBanner.sleighImageSrc ? (
            <img
              src={topBanner.sleighImageSrc}
              alt="Santa Sleigh"
              className="h-10 lg:h-11 w-auto object-contain drop-shadow-[0_2px_8px_rgba(251,191,36,0.35)]"
            />
          ) : (
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-300/10 border border-amber-300/30 text-amber-200 text-[10px] font-semibold tracking-wide">
              <span className="hidden xl:inline">Marrakech</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};
