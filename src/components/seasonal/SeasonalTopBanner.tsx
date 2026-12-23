import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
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

const FAIRY_LIGHTS = [
  { x: 3, y: 7, color: 'bg-amber-200', glow: 'shadow-[0_0_9px_2px_rgba(253,224,71,0.85)]', delay: 'a' },
  { x: 9, y: 14, color: 'bg-rose-300', glow: 'shadow-[0_0_8px_2px_rgba(253,164,175,0.7)]', delay: 'b' },
  { x: 15, y: 9, color: 'bg-amber-200', glow: 'shadow-[0_0_10px_2px_rgba(251,191,36,0.9)]', delay: 'a' },
  { x: 22, y: 5, color: 'bg-sky-200', glow: 'shadow-[0_0_8px_2px_rgba(125,211,252,0.75)]', delay: 'b' },
  { x: 29, y: 12, color: 'bg-amber-200', glow: 'shadow-[0_0_9px_2px_rgba(253,224,71,0.85)]', delay: 'a' },
  { x: 36, y: 7, color: 'bg-emerald-200', glow: 'shadow-[0_0_8px_2px_rgba(110,231,183,0.65)]', delay: 'b' },
  { x: 43, y: 12, color: 'bg-amber-200', glow: 'shadow-[0_0_10px_2px_rgba(251,191,36,0.9)]', delay: 'a' },
  { x: 51, y: 6, color: 'bg-amber-100', glow: 'shadow-[0_0_9px_2px_rgba(254,240,138,0.85)]', delay: 'b' },
  { x: 58, y: 13, color: 'bg-rose-300', glow: 'shadow-[0_0_8px_2px_rgba(253,164,175,0.7)]', delay: 'a' },
  { x: 65, y: 7, color: 'bg-amber-200', glow: 'shadow-[0_0_9px_2px_rgba(253,224,71,0.85)]', delay: 'b' },
  { x: 72, y: 12, color: 'bg-sky-200', glow: 'shadow-[0_0_8px_2px_rgba(125,211,252,0.75)]', delay: 'a' },
  { x: 79, y: 6, color: 'bg-amber-200', glow: 'shadow-[0_0_10px_2px_rgba(251,191,36,0.9)]', delay: 'b' },
  { x: 86, y: 13, color: 'bg-emerald-200', glow: 'shadow-[0_0_8px_2px_rgba(110,231,183,0.65)]', delay: 'a' },
  { x: 92, y: 8, color: 'bg-amber-200', glow: 'shadow-[0_0_9px_2px_rgba(253,224,71,0.85)]', delay: 'b' },
  { x: 97, y: 12, color: 'bg-rose-300', glow: 'shadow-[0_0_8px_2px_rgba(253,164,175,0.7)]', delay: 'a' },
] as const;

const CRYSTALS = [
  { left: '6%', size: 11, duration: '4.8s', delay: '0s', opacity: 0.7 },
  { left: '16%', size: 8, duration: '5.8s', delay: '1.2s', opacity: 0.5 },
  { left: '26%', size: 12, duration: '5.1s', delay: '0.4s', opacity: 0.65 },
  { left: '37%', size: 9, duration: '6.2s', delay: '1.9s', opacity: 0.45 },
  { left: '48%', size: 10, duration: '5.3s', delay: '0.7s', opacity: 0.55 },
  { left: '59%', size: 8, duration: '5.9s', delay: '2.2s', opacity: 0.5 },
  { left: '69%', size: 12, duration: '4.9s', delay: '0.2s', opacity: 0.7 },
  { left: '79%', size: 9, duration: '5.6s', delay: '1.5s', opacity: 0.55 },
  { left: '89%', size: 11, duration: '5.0s', delay: '0.9s', opacity: 0.65 },
  { left: '96%', size: 8, duration: '6.0s', delay: '2.4s', opacity: 0.5 },
] as const;

const SnowflakeIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
  </svg>
);

/**
 * Lively, 2026-modern Christmas top announcement bar:
 * - Rich winter sapphire-to-twilight sky with aurora center glow + crisp drifting SVG crystal snowflakes
 * - Warm colorful fairy lights draping along top edge & subtle snowy hill accents
 * - Tighter centered framing (`max-w-5xl`) so Elf (walking on snow bank) and floating Santa Sleigh (with gold stardust trail) frame the offer with zero dead gaps
 * - Crisp 2026 typography + shimmering sky-blue CTA pill; zero close button; clicking opens /packages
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
      className="group relative z-50 block w-full overflow-hidden bg-[linear-gradient(100deg,#06152b_0%,#0c2b52_28%,#124073_50%,#0c2b52_72%,#06152b_100%)] border-b border-sky-300/25 select-none cursor-pointer"
    >
      {/* Warm Festive Aurora Backlights (gives depth & life behind characters & center CTA) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_38%_140%_at_50%_50%,rgba(56,189,248,0.22),transparent_70%),radial-gradient(circle_at_15%_75%,rgba(251,191,36,0.16),transparent_42%),radial-gradient(circle_at_85%_45%,rgba(251,191,36,0.2),transparent_45%)]"
      />

      {/* Draped Evergreen Garland Cable + Glowing Fairy Lights */}
      <svg
        viewBox="0 0 1200 22"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 w-full h-4 opacity-90"
      >
        <path
          d="M0,3 Q90,17 190,4 T390,5 T590,4 T790,5 T990,4 T1200,3"
          fill="none"
          stroke="rgba(253, 230, 138, 0.36)"
          strokeWidth="1.1"
        />
      </svg>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-4">
        {FAIRY_LIGHTS.map((bulb, idx) => (
          <span
            key={idx}
            style={{ left: `${bulb.x}%`, top: `${Math.max(3, bulb.y - 3)}px` }}
            className={`absolute w-1.5 h-1.5 rounded-full ${bulb.color} ${bulb.glow} ${
              bulb.delay === 'a' ? 'dh-twinkle-a' : 'dh-twinkle-b'
            }`}
          />
        ))}
      </div>

      {/* Crisp Crystalline Drifting Snowflakes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-white/85">
        {CRYSTALS.map((flake, idx) => (
          <span
            key={idx}
            style={{
              left: flake.left,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
            className="dh-snowflake absolute -top-3"
          >
            <SnowflakeIcon size={flake.size} />
          </span>
        ))}
      </div>

      {/* Soft Frost Horizon Snow Glow along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-sky-100/15 to-transparent"
      />

      {/* Tight Centered Content Container (zero empty void between Elf, Offer, and Santa Sleigh) */}
      <div className="relative z-10 max-w-5xl mx-auto px-2.5 sm:px-5 h-[40px] sm:h-[44px] flex items-center justify-between gap-2 sm:gap-4">
        {/* LEFT CHARACTER: Elf on subtle snow mound */}
        <div className="flex items-end shrink-0 h-full pb-0.5 relative">
          {topBanner.elfImageSrc && (
            <div className="relative flex items-end">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -left-2 -right-2 h-2.5 rounded-full bg-white/30 blur-[4px]"
              />
              <img
                src={topBanner.elfImageSrc}
                alt="Festive Elf bringing holiday gifts"
                width={468}
                height={655}
                draggable={false}
                className="relative h-8 sm:h-10 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
        </div>

        {/* CENTER: Lively 2026 Typography + Frosted Date Pill + Animated Shimmer CTA */}
        <div className="flex-1 min-w-0 flex items-center justify-center gap-2 sm:gap-3 overflow-hidden font-sans">
          <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-300/15 border border-amber-300/35 text-amber-200 text-[9.5px] font-bold tracking-[0.15em] uppercase whitespace-nowrap shrink-0">
            <Sparkles className="w-2.5 h-2.5 text-amber-300" />
            <span>{topBanner.highlight}</span>
          </span>

          <span className="truncate text-[11.5px] sm:text-[13px] font-semibold text-white tracking-[-0.01em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
            {topBanner.message}
          </span>

          {topBanner.dateRange && (
            <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-sky-100 text-[10.5px] font-medium whitespace-nowrap backdrop-blur-xs">
              {topBanner.dateRange}
            </span>
          )}

          {/* 2026 Electric Sky-Blue Shimmer CTA Pill (matches Dent House brand + lively sheen) */}
          <span className="relative overflow-hidden inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0ea5e9] to-[#0284C7] border border-sky-300/60 text-white text-[10px] sm:text-[11px] font-bold tracking-tight whitespace-nowrap shrink-0 shadow-[0_0_14px_rgba(14,165,233,0.45)] group-hover:brightness-110 transition-all">
            <span
              aria-hidden="true"
              className="dh-shimmer-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
            <span className="relative z-10">{topBanner.ctaLabel}</span>
            <ArrowRight className="relative z-10 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>

        {/* RIGHT CHARACTER: Floating Santa Sleigh + Golden Comet Stardust Trail */}
        <div className="hidden min-[390px]:flex items-center shrink-0 relative pr-1">
          {topBanner.sleighImageSrc && (
            <div className="relative flex items-center">
              {/* Sweeping Golden Stardust Trail behind the sleigh */}
              <svg
                viewBox="0 0 120 40"
                aria-hidden="true"
                className="pointer-events-none hidden sm:block w-14 h-9 -mr-4 opacity-90"
              >
                <defs>
                  <linearGradient id="dh-gold-trail" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="rgba(253, 224, 71, 0)" />
                    <stop offset="100%" stopColor="rgba(253, 224, 71, 0.75)" />
                  </linearGradient>
                </defs>
                <path
                  d="M4,30 Q55,34 114,18"
                  fill="none"
                  stroke="url(#dh-gold-trail)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="29" r="1.4" fill="#fef08a" />
                <circle cx="72" cy="26" r="1.8" fill="#fde047" />
                <circle cx="94" cy="21" r="1.3" fill="#fff" />
              </svg>

              <img
                src={topBanner.sleighImageSrc}
                alt="Santa Sleigh and Reindeer"
                width={920}
                height={953}
                draggable={false}
                className="dh-sleigh-float relative h-9 sm:h-[42px] w-auto object-contain drop-shadow-[0_2px_10px_rgba(253,224,71,0.35)]"
              />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};
