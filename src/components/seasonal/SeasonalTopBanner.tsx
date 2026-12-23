import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useSeasonalTheme } from '../../config/seasonalTheme';
import { getWhatsAppUrl } from '../../data/dentHouseData';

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
 * Responsive seasonal top banner layered cleanly above Navbar.
 * - Preserves full 2000x250 (8:1) banner uncropped across laptops, ultrawide monitors, and zoom levels
 * - Pairs the uncropped visual strip with a crisp, thumb-friendly text & CTA bar on small phones (<640px)
 * - Automatically hidden on distraction-free form, legal, conversion, and internal routes
 */
export const SeasonalTopBanner: React.FC = () => {
  const seasonal = useSeasonalTheme();
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState(false);

  const { topBanner } = seasonal;
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (!topBanner.enabled || dismissed || HIDDEN_BANNER_PATHS.has(normalizedPath)) {
    return null;
  }

  const isOnPackages = normalizedPath === '/packages';
  const targetHref = getWhatsAppUrl(topBanner.whatsappMessage);

  const renderBannerLink = (children: React.ReactNode, className: string) =>
    isOnPackages ? (
      <a
        href={targetHref}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={`${topBanner.highlight} — ${topBanner.message} (${topBanner.dateRange || ''})`}
      >
        {children}
      </a>
    ) : (
      <Link
        to={topBanner.ctaTo}
        className={className}
        aria-label={`${topBanner.highlight} — ${topBanner.message} (${topBanner.dateRange || ''})`}
      >
        {children}
      </Link>
    );

  return (
    <aside
      aria-label="Seasonal Christmas Promotion"
      className="relative z-50 w-full overflow-hidden bg-gradient-to-r from-[#07182d] via-[#0b2340] to-[#07182d] border-b border-amber-300/25 select-none"
    >
      {/* Subtle seamless edge vignette matching the artwork edges on ultrawide screens */}
      <div className="relative max-w-[1360px] mx-auto">
        {topBanner.imageSrc &&
          renderBannerLink(
            <div className="relative w-full aspect-[8/1] flex items-center justify-center overflow-hidden">
              <img
                src={topBanner.imageSrc}
                alt={topBanner.imageAlt || topBanner.highlight}
                width={2000}
                height={250}
                draggable={false}
                loading="eager"
                decoding="async"
                className="w-full h-full object-contain object-center pointer-events-none"
              />
            </div>,
            'block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300'
          )}

        {/* Mobile & compact tablet (<768px) crisp action bar so dates & CTA stay large, sharp, and easy to tap */}
        <div className="md:hidden px-3 py-2 bg-[#07182d]/95 border-t border-amber-300/15 flex items-center justify-between gap-2">
          <div className="min-w-0 leading-tight">
            <p className="text-[11px] font-bold text-amber-200 truncate">
              {topBanner.message}
            </p>
            {topBanner.dateRange && (
              <p className="text-[10px] text-slate-300 truncate">{topBanner.dateRange}</p>
            )}
          </div>

          {renderBannerLink(
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-b from-[#dc2626] to-[#991b1b] border border-amber-300/70 text-white text-[10px] font-bold tracking-wide uppercase shadow-xs whitespace-nowrap shrink-0">
              <span>{topBanner.ctaLabel}</span>
              <ArrowRight className="w-3 h-3" />
            </span>,
            'shrink-0'
          )}
        </div>

        {/* Subtle Dismiss Button (top-right, safe touch spacing on all viewports) */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close seasonal announcement banner"
          className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2.5 w-6 h-6 rounded-full bg-slate-950/65 hover:bg-slate-950/90 text-slate-200 hover:text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
