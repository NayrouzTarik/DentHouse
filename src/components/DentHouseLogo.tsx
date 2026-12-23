import React from 'react';
import { useSeasonalTheme } from '../config/seasonalTheme';

interface DentHouseLogoProps {
  className?: string;
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const DentHouseLogo: React.FC<DentHouseLogoProps> = ({
  className = '',
  theme = 'light',
  size = 'md',
}) => {
  const seasonal = useSeasonalTheme();

  // Balanced sizing so the logo mark and typography are crisp and proportional
  const heightClasses =
    size === 'sm'
      ? 'h-8 sm:h-9 xl:h-10'
      : size === 'lg'
      ? 'h-13 sm:h-16'
      : 'h-10 sm:h-12';

  const logoSrc = theme === 'dark' ? seasonal.logo.darkSrc : seasonal.logo.lightSrc;
  const logoWidth = theme === 'dark' ? 1184 : seasonal.logo.width;
  const logoHeight = theme === 'dark' ? 386 : seasonal.logo.height;

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={logoSrc}
        alt="Dent House Marrakech"
        width={logoWidth}
        height={logoHeight}
        draggable={false}
        className={`brand-logo ${heightClasses} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] pointer-events-none select-none`}
        decoding="async"
        onError={(e) => {
          // Robust fallback if seasonal or webp logo is unavailable
          const target = e.currentTarget;
          if (!target.src.includes('/images/logo-transparent.') && theme === 'light') {
            target.src = '/images/logo-transparent.webp';
          } else if (target.src.endsWith('.webp')) {
            target.src = theme === 'dark' ? '/images/logo-dark-mode.png' : '/images/logo-transparent.png';
          } else if (!target.src.endsWith('/images/logo.png')) {
            target.src = '/images/logo.png';
          }
        }}
      />
    </div>
  );
};
