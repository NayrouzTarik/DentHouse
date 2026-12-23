import React from 'react';
import { Link, useLocation } from 'react-router-dom';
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
 * Slim responsive seasonal image banner layered above Navbar:
 * - Renders the user's exact 2000x250 (8:1) Christmas banner cleanly without cropping
 * - Capped at max-w-[780px] (~97.5px tall max on desktop/ultrawide/zoom-out) and ~40–54px on phones
 * - Feathered horizontally into a full-width matching midnight-navy backdrop so edges blend cleanly
 * - No close button; clicking anywhere across the bar navigates directly to /packages
 */
export const SeasonalTopBanner: React.FC = () => {
  const seasonal = useSeasonalTheme();
  const { pathname } = useLocation();

  const { topBanner } = seasonal;
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (!topBanner.enabled || !topBanner.imageSrc || HIDDEN_BANNER_PATHS.has(normalizedPath)) {
    return null;
  }

  return (
    <Link
      to={topBanner.ctaTo || '/packages'}
      aria-label={`${topBanner.highlight} — ${topBanner.message} (${topBanner.dateRange || ''})`}
      className="group relative z-50 block w-full overflow-hidden bg-gradient-to-r from-[#07182d] via-[#0c2748] to-[#07182d] border-b border-amber-300/25 select-none cursor-pointer"
    >
      <div className="w-full max-w-[780px] mx-auto aspect-[8/1] flex items-center justify-center overflow-hidden">
        <img
          src={topBanner.imageSrc}
          alt={topBanner.imageAlt || topBanner.highlight}
          width={2000}
          height={250}
          draggable={false}
          loading="eager"
          decoding="async"
          className="w-full h-full object-contain object-center pointer-events-none transition-transform duration-300 group-hover:scale-[1.01] sm:[mask-image:linear-gradient(to_right,transparent_0%,black_3.5%,black_96.5%,transparent_100%)]"
        />
      </div>
    </Link>
  );
};
