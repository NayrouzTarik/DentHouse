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

/**
 * Ultra-slim (~38-42px) seasonal top announcement bar inspired by clean e-commerce headers.
 * - No close button (always visible across discovery pages)
 * - Clicking anywhere navigates directly to /packages
 * - Fully fluid across phones (320px+), laptops, ultrawide monitors, and browser zoom levels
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
      className="group relative z-50 block w-full bg-gradient-to-r from-[#07182d] via-[#0d2746] to-[#07182d] hover:via-[#113157] text-white border-b border-amber-300/30 transition-colors select-none cursor-pointer"
    >
      <div className="max-w-[1460px] mx-auto px-3 sm:px-6 min-h-[38px] sm:min-h-[40px] py-1.5 flex items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs leading-tight overflow-hidden">
        {/* Part 1: Christmas Highlight */}
        <span className="inline-flex items-center gap-1.5 shrink-0 font-semibold text-amber-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="font-serif italic tracking-wide text-[12px] sm:text-[13px]">
            {topBanner.highlight}
          </span>
        </span>

        <span className="text-slate-500/70 font-light" aria-hidden="true">
          |
        </span>

        {/* Part 2: Offer Message */}
        <span className="inline-flex items-center gap-1.5 truncate font-medium text-slate-100">
          <Gift className="w-3.5 h-3.5 text-rose-400 shrink-0 hidden min-[400px]:inline" />
          <span className="truncate">{topBanner.message}</span>
        </span>

        {/* Part 3: Date Range (hidden cleanly only on ultra-narrow <640px phones so nothing wraps awkwardly) */}
        {topBanner.dateRange && (
          <>
            <span className="hidden md:inline text-slate-500/70 font-light" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline text-[11px] font-medium text-sky-200/90 whitespace-nowrap">
              {topBanner.dateRange}
            </span>
          </>
        )}

        {/* Part 4: Compact Action Pill */}
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-b from-[#dc2626] to-[#991b1b] border border-amber-300/60 text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 shadow-2xs group-hover:brightness-110 transition-all">
          <span>{topBanner.ctaLabel}</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
};
