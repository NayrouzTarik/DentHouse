import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useSeasonalTheme } from '../../config/seasonalTheme';
import { getWhatsAppUrl } from '../../data/dentHouseData';

/**
 * Slim top seasonal announcement bar layered cleanly above Navbar.
 * Renders null whenever ACTIVE_SEASONAL_THEME === 'default' or topBanner.enabled === false.
 */
export const SeasonalTopBanner: React.FC = () => {
  const seasonal = useSeasonalTheme();
  const { topBanner } = seasonal;

  if (!topBanner.enabled) {
    return null;
  }

  return (
    <div className="relative z-50 w-full bg-slate-950 text-white border-b border-amber-300/25">
      <div className="max-w-[1460px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] sm:text-xs">
        {topBanner.badge && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-300/15 border border-amber-300/35 text-amber-200 text-[10px] font-bold tracking-wider uppercase shrink-0">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>{topBanner.badge}</span>
          </span>
        )}

        <p className="text-slate-200 font-medium leading-snug">
          <span>{topBanner.message} </span>
          <span className="text-amber-200 font-semibold">{topBanner.highlight}</span>
        </p>

        <a
          href={getWhatsAppUrl(topBanner.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-[11px] font-bold transition-colors shrink-0 shadow-xs"
        >
          <span>{topBanner.ctaLabel}</span>
          <ArrowRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
