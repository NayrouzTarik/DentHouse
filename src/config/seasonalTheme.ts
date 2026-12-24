import { useEffect, useState } from 'react';

export type SeasonalThemeId = 'default' | 'christmas';

/**
 * SINGLE MASTER SWITCH:
 * - 'default'   -> Normal year-round Dent House Marrakech website (100% original assets & layout)
 * - 'christmas' -> Activates the seasonal Christmas layer on top without touching original files
 */
export const ACTIVE_SEASONAL_THEME: SeasonalThemeId = 'christmas';

export interface SeasonalThemeConfig {
  id: SeasonalThemeId;
  logo: {
    lightSrc: string;
    darkSrc: string;
    width: number;
    height: number;
  };
  topBanner: {
    enabled: boolean;
    imageSrc?: string;
    imageAlt?: string;
    elfImageSrc?: string;
    sleighImageSrc?: string;
    badge?: string;
    message: string;
    highlight: string;
    dateRange?: string;
    ctaLabel: string;
    ctaTo: string;
    whatsappMessage: string;
  };
  hero: {
    imageSrc: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    imageClassName: string;
    eyebrowTag?: string;
    baseOverlayClassName?: string;
    overlayClassName?: string;
  };
  journey: {
    step1Image: string;
    step2Image: string;
    step3Image: string;
  };
  packages: {
    showHolidayHighlight: boolean;
    holidayTag?: string;
    holidayBonusText?: string;
  };
}

const DEFAULT_THEME_CONFIG: SeasonalThemeConfig = {
  id: 'default',
  logo: {
    lightSrc: '/images/logo-transparent.webp',
    darkSrc: '/images/logo-dark-mode.webp',
    width: 1184,
    height: 386,
  },
  topBanner: {
    enabled: false,
    message: '',
    highlight: '',
    ctaLabel: '',
    ctaTo: '/packages',
    whatsappMessage: '',
  },
  hero: {
    imageSrc: '/images/cabinet/hero-suite.jpg',
    imageAlt: 'Dent House Marrakech sunlit cosmetic dental suite with clinic logo and treatment chair',
    imageWidth: 1344,
    imageHeight: 756,
    imageClassName:
      'w-full h-full object-cover object-[68%_28%] sm:object-[62%_25%] lg:object-center blur-[1.2px] scale-[1.015] pointer-events-none select-none',
    baseOverlayClassName: 'bg-slate-950/50',
    overlayClassName: 'bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-slate-950/60',
  },
  journey: {
    step1Image: '/images/cabinet/vip_airport_welcome.webp',
    step2Image: '/images/cabinet/smile_design_luxury_stay.webp',
    step3Image: '/images/cabinet/final_reveal_return.webp',
  },
  packages: {
    showHolidayHighlight: false,
  },
};

/**
 * Seasonal Christmas configuration layered on top of defaults.
 * Replace imageSrc paths inside /images/christmas/ once your custom Christmas artwork is ready.
 */
const CHRISTMAS_THEME_CONFIG: SeasonalThemeConfig = {
  id: 'christmas',
  logo: {
    lightSrc: '/images/christmas/logo-christmas.webp',
    darkSrc: '/images/logo-dark-mode.webp',
    width: 1768,
    height: 576,
  },
  topBanner: {
    enabled: true,
    imageSrc: '/images/christmas/christmas-top-banner.webp',
    imageAlt: 'Christmas is here — Gifts & Reductions from 23 Dec 2026 to 31 Jan 2027 at Dent House Marrakech',
    elfImageSrc: '/images/christmas/elf-holiday.png',
    sleighImageSrc: '/images/christmas/santa-sleigh.png',
    badge: 'Christmas in Marrakech',
    message: 'Holiday Gifts & Reductions',
    highlight: 'Christmas in Marrakech',
    dateRange: '23 Dec 2026 – 31 Jan 2027',
    ctaLabel: 'Explore Offers',
    ctaTo: '/packages',
    whatsappMessage:
      'Hello, I saw the Christmas Gifts & Reductions offer (valid for visits between 23 Dec 2026 – 31 Jan 2027) and would like a tailored smile quote.',
  },
  hero: {
    imageSrc: '/images/christmas/hero-christmas.jpg',
    imageAlt: 'Dent House Marrakech festive reception dressed for Christmas with decorated tree and holiday character',
    imageWidth: 1920,
    imageHeight: 1080,
    imageClassName:
      'w-full h-full object-cover object-[72%_22%] sm:object-[58%_25%] lg:object-center blur-[1.6px] scale-[1.02] pointer-events-none select-none',
    eyebrowTag: 'CHRISTMAS EDITION · MARRAKECH',
    baseOverlayClassName: 'bg-slate-950/32',
    overlayClassName:
      'bg-[radial-gradient(ellipse_68%_78%_at_50%_46%,rgba(2,6,23,0.68)_0%,rgba(2,6,23,0.34)_72%,rgba(2,6,23,0.48)_100%)]',
  },
  journey: {
    // Optional: replace any step with '/images/christmas/...' or keep original assets automatically
    step1Image: DEFAULT_THEME_CONFIG.journey.step1Image,
    step2Image: DEFAULT_THEME_CONFIG.journey.step2Image,
    step3Image: DEFAULT_THEME_CONFIG.journey.step3Image,
  },
  packages: {
    showHolidayHighlight: true,
    holidayTag: 'Holiday Privilege',
    holidayBonusText:
      'Complimentary festive hospitality privilege for clinic visits completed by 31 January 2027.',
  },
};

export const SEASONAL_THEME_MAP: Record<SeasonalThemeId, SeasonalThemeConfig> = {
  default: DEFAULT_THEME_CONFIG,
  christmas: CHRISTMAS_THEME_CONFIG,
};

/**
 * SSR-safe hook returning the active seasonal theme config.
 * Supports optional client-side URL preview (?preview_theme=christmas or ?preview_theme=default)
 * after mount without causing SSR hydration mismatches.
 */
export function useSeasonalTheme(): SeasonalThemeConfig {
  const [themeId, setThemeId] = useState<SeasonalThemeId>(ACTIVE_SEASONAL_THEME);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const param = new URLSearchParams(window.location.search).get('preview_theme');
      if (param === 'christmas' || param === 'default') {
        setThemeId(param);
      } else {
        setThemeId(ACTIVE_SEASONAL_THEME);
      }
    } catch {
      setThemeId(ACTIVE_SEASONAL_THEME);
    }
  }, []);

  return SEASONAL_THEME_MAP[themeId] || DEFAULT_THEME_CONFIG;
}
