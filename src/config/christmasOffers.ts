import type { CurrencyCode } from '../contexts/CurrencyContext';
import type { SmilePackage } from '../data/dentHouseData';

export interface ChristmasPackageOffer {
  originalPriceGBP: number;
  christmasPriceGBP: number;
  savingsGBP: number;
  description: string;
}

export const CHRISTMAS_BOOKING_DEADLINE =
  'Book & visit Marrakech between 23 Dec 2026 and 31 Jan 2027.';
export const CHRISTMAS_OFFER_PERIOD_RULE =
  'Christmas pricing applies only when both booking and clinic treatment take place within this period — original package prices apply to visits after 31 January 2027.';
export const CHRISTMAS_CLINICAL_DISCLAIMER =
  'All treatments are subject to individual clinical assessment. Final pricing is confirmed following photo review.';

/**
 * Seasonal Christmas offers keyed by SmilePackage.id.
 * Original BONDING_PACKAGES & EMAX_PACKAGES in dentHouseData.ts remain untouched.
 */
export const CHRISTMAS_PACKAGE_OFFERS: Record<string, ChristmasPackageOffer> = {
  // Composite Bonding (6 packages)
  'bonding-pkg1-treatment-only': {
    originalPriceGBP: 1299,
    christmasPriceGBP: 1199,
    savingsGBP: 100,
    description: 'Complete Composite Bonding Smile Transformation for one person.',
  },
  'bonding-pkg2-treatment-accommodation': {
    originalPriceGBP: 1499,
    christmasPriceGBP: 1399,
    savingsGBP: 100,
    description:
      'Complete Composite Bonding Smile Transformation with 2 nights luxury accommodation and private VIP transfers.',
  },
  'bonding-duo-standard': {
    originalPriceGBP: 2399,
    christmasPriceGBP: 2199,
    savingsGBP: 200,
    description: 'Complete Composite Bonding Smile Transformations for two people.',
  },
  'bonding-duo-accommodation': {
    originalPriceGBP: 2599,
    christmasPriceGBP: 2399,
    savingsGBP: 200,
    description:
      'Two complete smile transformations with 2 nights luxury accommodation and private VIP transfers.',
  },
  'bonding-trio-standard': {
    originalPriceGBP: 3499,
    christmasPriceGBP: 3199,
    savingsGBP: 300,
    description: 'Complete Composite Bonding Smile Transformations for three people.',
  },
  'bonding-trio-accommodation': {
    originalPriceGBP: 3699,
    christmasPriceGBP: 3399,
    savingsGBP: 300,
    description:
      'Three complete smile transformations with 2 nights luxury accommodation and private VIP transfers.',
  },

  // E.max Porcelain Veneers (6 packages)
  'emax-solo-standard': {
    originalPriceGBP: 3000,
    christmasPriceGBP: 2850,
    savingsGBP: 150,
    description: 'Treatment-only full set of handcrafted E.max porcelain veneers, up to 20 teeth.',
  },
  'emax-solo-full': {
    originalPriceGBP: 3450,
    christmasPriceGBP: 3300,
    savingsGBP: 150,
    description:
      'Full E.max smile transformation with 4 nights luxury accommodation in Marrakech and private VIP airport and clinic transfers.',
  },
  'emax-duo-standard': {
    originalPriceGBP: 5100,
    christmasPriceGBP: 4800,
    savingsGBP: 300,
    description:
      'Treatment-only E.max porcelain veneers for two patients, up to 20 teeth each. Includes the existing 15% Duo group saving.',
  },
  'emax-duo-full': {
    originalPriceGBP: 5550,
    christmasPriceGBP: 5250,
    savingsGBP: 300,
    description:
      'E.max smile transformations for two people with 4 nights luxury accommodation and private VIP airport and clinic transfers. Includes the existing 15% Duo group saving.',
  },
  'emax-trio-standard': {
    originalPriceGBP: 7200,
    christmasPriceGBP: 6750,
    savingsGBP: 450,
    description:
      'Treatment-only E.max porcelain veneers for three patients, up to 20 teeth each. Includes the existing 20% Trio group saving.',
  },
  'emax-trio-full': {
    originalPriceGBP: 7650,
    christmasPriceGBP: 7200,
    savingsGBP: 450,
    description:
      'E.max smile transformations for three people with 4 nights luxury accommodation and private VIP airport and clinic transfers. Includes the existing 20% Trio group saving.',
  },
};

export interface ComputedChristmasPricing {
  originalTotal: number;
  christmasTotal: number;
  savingsAmount: number;
  perPersonAmount: number;
  isApproxPerPerson: boolean;
  description: string;
}

/**
 * Dynamically converts the Christmas GBP prices & savings using the package's existing currency rate.
 */
export function getChristmasPackagePricing(
  pkg: SmilePackage,
  currency: CurrencyCode
): ComputedChristmasPricing | null {
  const offer = CHRISTMAS_PACKAGE_OFFERS[pkg.id];
  if (!offer) return null;

  const partyCount = pkg.partyType === 'solo' ? 1 : pkg.partyType === 'duo' ? 2 : 3;
  const gbpBaseline = pkg.totalPrices.GBP || offer.originalPriceGBP;
  const rate = currency === 'GBP' ? 1 : pkg.totalPrices[currency] / gbpBaseline;

  const originalTotal = pkg.totalPrices[currency];
  const christmasTotal =
    currency === 'GBP' ? offer.christmasPriceGBP : Math.round(offer.christmasPriceGBP * rate);
  const savingsAmount =
    currency === 'GBP'
      ? offer.savingsGBP
      : Math.max(0, originalTotal - christmasTotal);

  let perPersonAmount: number;
  let isApproxPerPerson = false;

  if (partyCount === 1) {
    perPersonAmount = christmasTotal;
  } else if (partyCount === 2) {
    perPersonAmount = Math.round((christmasTotal / 2) * 100) / 100;
  } else {
    if (christmasTotal % 3 === 0) {
      perPersonAmount = christmasTotal / 3;
    } else {
      perPersonAmount = Math.round(christmasTotal / 3);
      isApproxPerPerson = true;
    }
  }

  return {
    originalTotal,
    christmasTotal,
    savingsAmount,
    perPersonAmount,
    isApproxPerPerson,
    description: offer.description,
  };
}
