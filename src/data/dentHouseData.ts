import type { PriceMap } from '../contexts/CurrencyContext';

export const CLINIC_WHATSAPP_NUMBER = '212789668454';
export const CLINIC_WHATSAPP_DISPLAY = '+212 789-668454';
export const CLINIC_PHONE_NUMBER = '0789668454';
export const CLINIC_PHONE_DISPLAY = '+212 789-668454';
export const DEFAULT_CONSULTATION_MESSAGE =
  'Hello, I would like to request a free consultation at Dent House Marrakech.';

/**
 * Google Apps Script Web App URL for capturing consultation lead form submissions into Google Sheets.
 * Can be overridden via environment variable VITE_LEAD_FORM_WEBHOOK_URL.
 */
export const GOOGLE_SHEET_LEAD_WEBHOOK_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_LEAD_FORM_WEBHOOK_URL) ||
  'https://script.google.com/macros/s/AKfycbyRVZ7ZqpVOd47xQG01jTio6Yo-sSZT2InfbfRW5KNxds81Ai-gMvOR0bCMaNYhOv0l/exec';

export const GOOGLE_SHEET_REVIEWS_WEBHOOK_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_REVIEWS_WEBHOOK_URL) ||
  'https://script.google.com/macros/s/AKfycbwfaS1uqJ35I5eDU5QG6_tryDiUjtu8O1VVdHEKZpbu2L1COKXs7EbKzVDbiGC48uWl/exec';

export const getWhatsAppUrl = (message: string = DEFAULT_CONSULTATION_MESSAGE) =>
  `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export interface TreatmentOption {
  id: string;
  name: string;
  subtitle: string;
  teethCount: string;
  duration: string;
  dentHousePriceGBP: number;
  ukPrivatePriceGBP: number;
  highlight?: string;
  warranty: string;
  checkup: string;
  description: string;
  features: string[];
}

export interface StayOption {
  id: string;
  name: string;
  tier: 'luxury' | 'comfort' | 'budget' | 'none';
  basePricePerNightGBP: number;
  freeGuestsIncluded: number; // 0 for essential, 2 for comfort and luxury
  description: string;
  perks: string[];
}

export interface RideOption {
  id: string;
  name: string;
  tier: 'standard' | 'comfort' | 'premium';
  vehicle: string;
  surchargeGBP: number;
  description: string;
}

export interface ExtraOption {
  id: string;
  name: string;
  priceGBP: number;
  prices: PriceMap;
  description: string;
}

export const EXTRA_NIGHT_PRICES: PriceMap = {
  GBP: 50,
  EUR: 60,
  USD: 70,
  PLN: 280,
};

export const EXTRA_NIGHT_DELUXE_PRICES: PriceMap = {
  GBP: 60,
  EUR: 75,
  USD: 85,
  PLN: 335,
};

export const STAY_UPGRADE_BONDING_PRICES: PriceMap = {
  GBP: 200,
  EUR: 240,
  USD: 270,
  PLN: 1100,
};

export const STAY_UPGRADE_EMAX_PRICES: PriceMap = {
  GBP: 450,
  EUR: 530,
  USD: 610,
  PLN: 2510,
};

export const TREATMENTS: TreatmentOption[] = [
  {
    id: 'bonding',
    name: 'Composite Bonding',
    subtitle: 'Direct micro-hybrid aesthetic resin sculpting',
    teethCount: 'Up to 20 Teeth',
    duration: '2 Nights or Treatment Only',
    dentHousePriceGBP: 1299,
    ukPrivatePriceGBP: 5500,
    warranty: '1-Year Warranty',
    checkup: 'Complimentary Check-Up at 6 Months',
    description: 'Minimally invasive cosmetic transformation for up to 20 teeth shaped and polished chairside by our master aesthetic dentists in just one visit. Available as Standard Package or Full Package with a 2-night luxury stay.',
    features: [
      'Full Set Composite Bonding (20 Teeth)',
      'Completed in One Visit (Approx. 2–3 Hours)',
      'Your New Smile in Just One Day',
      '1-Year Treatment Warranty',
      'Standard Package (from £1,299) or Full Package with 2-Night Luxury Stay (from £1,499)'
    ]
  },
  {
    id: 'veneers',
    name: 'E.max Porcelain Veneers',
    subtitle: 'Ultra-thin handcrafted ceramic shields',
    teethCount: 'Full Set of 20 Teeth',
    duration: '4 Night Luxury Stay',
    dentHousePriceGBP: 3000,
    ukPrivatePriceGBP: 14500,
    highlight: 'Top Choice for International Patients',
    warranty: '5-Year Comprehensive Warranty',
    checkup: 'Full Digital Records & International Handover Files',
    description: 'Hand-layered premium E.max ceramic shields crafted in our digital lab with a 4 night luxury stay. 10 to 15 year lifespan, unmatched optical translucency, and stain resistance.',
    features: [
      'Certified premium E.max medical-grade ceramic',
      'Ultra-conservative sub-0.3mm preparation',
      '4 Night luxury stay with precision digital lab crafting & VIP transfer',
      '10 to 15 Year lifespan with registered warranty',
      'Bespoke smile design & shade matching preview before fitting',
      '100% stain-proof against coffee, tea, and red wine'
    ]
  }
];

export const STAY_OPTIONS: StayOption[] = [
  {
    id: 'no-stay',
    name: 'Self-Arranged Accommodation',
    tier: 'none',
    basePricePerNightGBP: 0,
    freeGuestsIncluded: 0,
    description: 'Book your own hotel, Airbnb, or riad in Marrakech. All private chauffeur transfers remain 100% included.',
    perks: ['£0 extra accommodation cost', 'Private chauffeur transfers included']
  },
  {
    id: 'city-center-1room',
    name: 'Dent House City Center (1-Room House)',
    tier: 'comfort',
    basePricePerNightGBP: 70,
    freeGuestsIncluded: 0,
    description: 'Modern, private 1-room residence in Marrakech city center, 5–10 minutes from the clinic and restaurants.',
    perks: ['Private 1-room city home', 'Central Marrakech location', 'Extra nights at 50% OFF (from £35/nt)']
  },
  {
    id: 'city-center-2room',
    name: 'Deluxe 2-Room City House (Upgrade)',
    tier: 'luxury',
    basePricePerNightGBP: 110,
    freeGuestsIncluded: 2,
    description: 'Spacious 2-room residence in prime city center. Upgrade with a small fee and bring 2 companions to stay for FREE!',
    perks: [
      '★ Bring 2 people to stay with you for FREE',
      'Spacious 2-room city residence',
      'Prime central location near clinic',
      'Extra nights at 50% OFF (from £55/nt)'
    ]
  }
];

export const RIDE_OPTIONS: RideOption[] = [
  {
    id: 'included-chauffeur',
    name: 'Private Chauffeur Transfers',
    tier: 'standard',
    vehicle: 'Private Air-Conditioned Vehicle & Dedicated Chauffeur',
    surchargeGBP: 0,
    description: '100% included in treatment: Airport pickup, clinic appointments return, and departure transfer.'
  }
];

export const EXTRAS_OPTIONS: ExtraOption[] = [
  {
    id: 'medina-tour',
    name: 'Historic Medina & Souks Guided Tour',
    priceGBP: 45,
    prices: { GBP: 45, EUR: 55, USD: 62, PLN: 255 },
    description: 'Private driver transfer to Medina with guided walking tour through historic quarters, Bahia Palace, and artisan souks.'
  },
  {
    id: 'agafay-tour',
    name: 'Agafay Desert Sunset Excursion & Dinner',
    priceGBP: 75,
    prices: { GBP: 75, EUR: 90, USD: 102, PLN: 420 },
    description: 'Private chauffeur scenic drive to Agafay stone desert for sunset dinner with traditional Moroccan tagine and stargazing.'
  },
  {
    id: 'atlas-tour',
    name: 'Atlas Mountains & Ourika Valley Day Trip',
    priceGBP: 65,
    prices: { GBP: 65, EUR: 78, USD: 88, PLN: 365 },
    description: 'Private scenic day tour through the High Atlas Mountains, Berber riverside villages, and waterfalls.'
  }
];

export interface SmilePackage {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  treatmentType: string;
  duration: string;
  partyType: 'solo' | 'duo' | 'trio';
  tierType: 'treatment_only' | 'with_stay';
  treatmentId: 'bonding' | 'veneers';
  pricePerPersonGBP: number;
  totalPriceGBP: number;
  perPersonPrices: PriceMap;
  totalPrices: PriceMap;
  stayName: string;
  rideName: string;
  upgradeNote?: string;
  clinicalNote?: string;
  perks: string[];
}

export const EMAX_PACKAGES: SmilePackage[] = [
  {
    id: 'emax-solo-standard',
    badge: 'Solo · Standard',
    name: 'Standard E.max Package',
    subtitle: 'Treatment-only full set of E.max Porcelain Veneers (up to 20 teeth)',
    treatmentType: 'E.max Porcelain Veneers',
    duration: 'Treatment Only · 4-Day Lab Turnaround',
    partyType: 'solo',
    tierType: 'treatment_only',
    treatmentId: 'veneers',
    pricePerPersonGBP: 3000,
    totalPriceGBP: 3000,
    perPersonPrices: { GBP: 3000, EUR: 3520, USD: 4040, PLN: 16740 },
    totalPrices: { GBP: 3000, EUR: 3520, USD: 4040, PLN: 16740 },
    stayName: '',
    rideName: '',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set of Handcrafted E.max Veneers (Up to 20 Teeth)',
      'Bespoke Smile Design & Natural Shade Matching',
      'Conservative Sub-0.3mm Enamel Preparation',
      '5-Year Comprehensive Replacement Warranty',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'emax-solo-full',
    badge: 'Solo · Full Package',
    name: 'E.max Solo Smile Holiday',
    subtitle: 'Full set of E.max Porcelain Veneers with 4 nights luxury stay & VIP transfers',
    treatmentType: 'E.max Porcelain Veneers',
    duration: '4 Nights Luxury Stay',
    partyType: 'solo',
    tierType: 'with_stay',
    treatmentId: 'veneers',
    pricePerPersonGBP: 3450,
    totalPriceGBP: 3450,
    perPersonPrices: { GBP: 3450, EUR: 4050, USD: 4650, PLN: 19250 },
    totalPrices: { GBP: 3450, EUR: 4050, USD: 4650, PLN: 19250 },
    stayName: '4 Nights Luxury Stay in Marrakech Included',
    rideName: 'Private Airport & Clinic Chauffeur Transfers Included',
    upgradeNote: 'All-inclusive convenience — 4 nights luxury city-center stay & all private VIP chauffeur transfers handled end-to-end!',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set of Handcrafted E.max Veneers (Up to 20 Teeth)',
      '4 Nights Luxury Stay for Precision Lab Crafting',
      'Private Airport & Clinic Chauffeur Transfers',
      '5-Year Comprehensive Replacement Warranty',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'emax-duo-standard',
    badge: 'Duo · Standard (-15%)',
    name: 'Standard Duo E.max Package',
    subtitle: 'Treatment-only E.max Porcelain Veneers for 2 patients (15% group saving)',
    treatmentType: 'E.max Porcelain Veneers',
    duration: 'Treatment Only · 2 People',
    partyType: 'duo',
    tierType: 'treatment_only',
    treatmentId: 'veneers',
    pricePerPersonGBP: 2550,
    totalPriceGBP: 5100,
    perPersonPrices: { GBP: 2550, EUR: 2993, USD: 3435, PLN: 14230 },
    totalPrices: { GBP: 5100, EUR: 5985, USD: 6870, PLN: 28460 },
    stayName: '',
    rideName: '',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      '20 E.max Porcelain Veneers for EACH person (2 patients)',
      '15% Duo Group Rate Applied',
      'Bespoke Smile Design & Natural Shade Matching',
      '5-Year Comprehensive Replacement Warranty',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'emax-duo-full',
    badge: 'Duo · Full Package (-15%)',
    name: 'E.max Duo Smile Holiday',
    subtitle: 'E.max Porcelain Veneers for 2 with 4 nights luxury stay & VIP transfers',
    treatmentType: 'E.max Porcelain Veneers',
    duration: '4 Nights Luxury Stay · 2 People',
    partyType: 'duo',
    tierType: 'with_stay',
    treatmentId: 'veneers',
    pricePerPersonGBP: 2775,
    totalPriceGBP: 5550,
    perPersonPrices: { GBP: 2775, EUR: 3258, USD: 3740, PLN: 15485 },
    totalPrices: { GBP: 5550, EUR: 6515, USD: 7480, PLN: 30970 },
    stayName: '4 Nights Luxury Stay in Marrakech Included',
    rideName: 'Private Airport & Clinic Chauffeur Transfers Included',
    upgradeNote: 'Best value for couples & friends — 15% group rate + 4 nights luxury stay & VIP airport/clinic transfers!',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      '20 E.max Porcelain Veneers for EACH person (2 patients)',
      '15% Duo Group Rate Applied',
      '4 Nights Luxury Stay in Marrakech Included',
      'Private Airport & Clinic Chauffeur Transfers',
      '5-Year Comprehensive Replacement Warranty'
    ]
  },
  {
    id: 'emax-trio-standard',
    badge: 'Trio · Standard (-20%)',
    name: 'Standard Trio E.max Package',
    subtitle: 'Treatment-only E.max Porcelain Veneers for 3 patients (20% group saving)',
    treatmentType: 'E.max Porcelain Veneers',
    duration: 'Treatment Only · 3 People',
    partyType: 'trio',
    tierType: 'treatment_only',
    treatmentId: 'veneers',
    pricePerPersonGBP: 2400,
    totalPriceGBP: 7200,
    perPersonPrices: { GBP: 2400, EUR: 2817, USD: 3234, PLN: 13394 },
    totalPrices: { GBP: 7200, EUR: 8450, USD: 9700, PLN: 40180 },
    stayName: '',
    rideName: '',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      '20 E.max Porcelain Veneers for EACH person (3 patients)',
      '20% Trio Group Rate Applied',
      'Bespoke Smile Design & Natural Shade Matching',
      '5-Year Comprehensive Replacement Warranty',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'emax-trio-full',
    badge: 'Trio · Full Package (-20%)',
    name: 'E.max Trio Smile Holiday',
    subtitle: 'E.max Porcelain Veneers for 3 with 4 nights luxury stay & VIP transfers',
    treatmentType: 'E.max Porcelain Veneers',
    duration: '4 Nights Luxury Stay · 3 People',
    partyType: 'trio',
    tierType: 'with_stay',
    treatmentId: 'veneers',
    pricePerPersonGBP: 2550,
    totalPriceGBP: 7650,
    perPersonPrices: { GBP: 2550, EUR: 2994, USD: 3437, PLN: 14230 },
    totalPrices: { GBP: 7650, EUR: 8980, USD: 10310, PLN: 42690 },
    stayName: '4 Nights Luxury Stay in Marrakech Included',
    rideName: 'Private Airport & Clinic Chauffeur Transfers Included',
    upgradeNote: 'Maximum 20% group savings + 4 nights luxury city stay & private VIP airport/clinic transfers for all 3 guests!',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      '20 E.max Porcelain Veneers for EACH person (3 patients)',
      '20% Trio Group Rate Applied',
      '4 Nights Luxury Stay in Marrakech Included',
      'Private Airport & Clinic Chauffeur Transfers',
      '5-Year Comprehensive Replacement Warranty'
    ]
  }
];

export const BONDING_PACKAGES: SmilePackage[] = [
  {
    id: 'bonding-pkg1-treatment-only',
    badge: 'Solo · Standard',
    name: 'Standard Package',
    subtitle: 'Treatment-only full set of Composite Bonding (up to 20 teeth)',
    treatmentType: 'Composite Bonding',
    duration: 'Treatment Only',
    partyType: 'solo',
    tierType: 'treatment_only',
    treatmentId: 'bonding',
    pricePerPersonGBP: 1299,
    totalPriceGBP: 1299,
    perPersonPrices: { GBP: 1299, EUR: 1519, USD: 1749, PLN: 7299 },
    totalPrices: { GBP: 1299, EUR: 1519, USD: 1749, PLN: 7299 },
    stayName: '',
    rideName: '',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set Composite Bonding (20 Teeth)',
      'Completed in One Visit (Approx. 2–3 Hours)',
      'Your New Smile in Just One Day',
      '1-Year Treatment Warranty',
      'All dental materials included',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'bonding-pkg2-treatment-accommodation',
    badge: 'Solo · Full Package',
    name: 'Package 2 · Full Package',
    subtitle: 'Full set of Composite Bonding with 2 nights luxury stay & VIP transfers',
    treatmentType: 'Composite Bonding',
    duration: '2 Nights Luxury Stay',
    partyType: 'solo',
    tierType: 'with_stay',
    treatmentId: 'bonding',
    pricePerPersonGBP: 1499,
    totalPriceGBP: 1499,
    perPersonPrices: { GBP: 1499, EUR: 1749, USD: 2019, PLN: 8399 },
    totalPrices: { GBP: 1499, EUR: 1749, USD: 2019, PLN: 8399 },
    stayName: '2 Nights Luxury Stay in Marrakech Included',
    rideName: 'Private Airport & Clinic Transfers Included',
    upgradeNote: 'Don\'t bother yourself with accommodation or taxis — we handle your entire 2-night luxury stay & private transfers!',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set Composite Bonding (20 Teeth)',
      'Completed in One Visit (Approx. 2–3 Hours)',
      'Your New Smile in Just One Day',
      '1-Year Treatment Warranty',
      '2 Nights Luxury Stay in Marrakech',
      'Private Airport & Clinic Chauffeur Transfers',
      'All dental materials included',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'bonding-duo-standard',
    badge: 'Duo · Standard',
    name: 'Standard Duo Package',
    subtitle: 'Treatment-only full set of Composite Bonding for 2 patients',
    treatmentType: 'Composite Bonding',
    duration: 'Treatment Only · 2 People',
    partyType: 'duo',
    tierType: 'treatment_only',
    treatmentId: 'bonding',
    pricePerPersonGBP: 1200,
    totalPriceGBP: 2399,
    perPersonPrices: { GBP: 1200, EUR: 1400, USD: 1625, PLN: 6700 },
    totalPrices: { GBP: 2399, EUR: 2799, USD: 3249, PLN: 13399 },
    stayName: '',
    rideName: '',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set Composite Bonding (20 Teeth per person)',
      'Completed in One Visit (Approx. 2–3 Hours)',
      'Your New Smile in Just One Day',
      '1-Year Treatment Warranty',
      'All dental materials included',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'bonding-duo-accommodation',
    badge: 'Duo · Full Package',
    name: 'Duo Full Package',
    subtitle: 'Full set of Composite Bonding for 2 with 2 nights luxury stay & VIP transfers',
    treatmentType: 'Composite Bonding',
    duration: '2 Nights Luxury Stay · 2 People',
    partyType: 'duo',
    tierType: 'with_stay',
    treatmentId: 'bonding',
    pricePerPersonGBP: 1300,
    totalPriceGBP: 2599,
    perPersonPrices: { GBP: 1300, EUR: 1525, USD: 1750, PLN: 7250 },
    totalPrices: { GBP: 2599, EUR: 3049, USD: 3499, PLN: 14499 },
    stayName: '2 Nights Luxury Stay in Marrakech Included',
    rideName: 'Private Airport & Clinic Transfers Included',
    upgradeNote: 'No accommodation or transfer hassle for both guests — we handle your stay and all transfers together!',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set Composite Bonding (20 Teeth per person)',
      'Completed in One Visit (Approx. 2–3 Hours)',
      'Your New Smile in Just One Day',
      '1-Year Treatment Warranty',
      '2 Nights Luxury Stay in Marrakech',
      'Private Airport & Clinic Chauffeur Transfers',
      'All dental materials included',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'bonding-trio-standard',
    badge: 'Trio · Standard',
    name: 'Standard Trio Package',
    subtitle: 'Treatment-only full set of Composite Bonding for 3 patients',
    treatmentType: 'Composite Bonding',
    duration: 'Treatment Only · 3 People',
    partyType: 'trio',
    tierType: 'treatment_only',
    treatmentId: 'bonding',
    pricePerPersonGBP: 1167,
    totalPriceGBP: 3499,
    perPersonPrices: { GBP: 1167, EUR: 1367, USD: 1567, PLN: 6500 },
    totalPrices: { GBP: 3499, EUR: 4099, USD: 4699, PLN: 19499 },
    stayName: '',
    rideName: '',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set Composite Bonding (20 Teeth per person)',
      'Completed in One Visit (Approx. 2–3 Hours)',
      'Your New Smile in Just One Day',
      '1-Year Treatment Warranty',
      'All dental materials included',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  },
  {
    id: 'bonding-trio-accommodation',
    badge: 'Trio · Full Package',
    name: 'Trio Full Package',
    subtitle: 'Full set of Composite Bonding for 3 with 2 nights luxury stay & VIP transfers',
    treatmentType: 'Composite Bonding',
    duration: '2 Nights Luxury Stay · 3 People',
    partyType: 'trio',
    tierType: 'with_stay',
    treatmentId: 'bonding',
    pricePerPersonGBP: 1233,
    totalPriceGBP: 3699,
    perPersonPrices: { GBP: 1233, EUR: 1450, USD: 1667, PLN: 6867 },
    totalPrices: { GBP: 3699, EUR: 4349, USD: 4999, PLN: 20599 },
    stayName: '2 Nights Luxury Stay in Marrakech Included',
    rideName: 'Private Airport & Clinic Transfers Included',
    upgradeNote: 'No accommodation or transfer hassle for your group of 3 — stay & transfers coordinated end-to-end!',
    clinicalNote: 'Treatment subject to the dentist’s clinical assessment',
    perks: [
      'Full Set Composite Bonding (20 Teeth per person)',
      'Completed in One Visit (Approx. 2–3 Hours)',
      'Your New Smile in Just One Day',
      '1-Year Treatment Warranty',
      '2 Nights Luxury Stay in Marrakech',
      'Private Airport & Clinic Chauffeur Transfers',
      'All dental materials included',
      'Treatment subject to the dentist’s clinical assessment'
    ]
  }
];

export const PRECONFIGURED_PACKAGES = EMAX_PACKAGES;

export const TREATMENT_LONGEVITY_GUIDE = {
  emax: {
    name: 'Premium Porcelain Veneers',
    lifespan: '10 to 15 Years (Maximum 15 Years)',
    material: 'High-Density Medical-Grade Porcelain & Ceramic',
    porosity: 'High-density glazed ceramic structure',
    stainResistance: 'High stain resistance against coffee, tea, and red wine',
    vulnerablePoint: 'Resin cement line at the gum margin if oral hygiene is neglected',
    prepDepth: 'Ultra-conservative sub-0.3mm (No aggressive drilling)',
    nightguardNeed: 'Mandatory custom nightguard to prevent bruxism micro-fractures',
    toothpasteRDA: 'RDA < 70 (Non-abrasive gel, avoid gritty whitening powders)',
    warranty: '5-Year Comprehensive Replacement Warranty with registered documentation'
  },
  bonding: {
    name: 'Composite Bonding',
    lifespan: '4 to 7 Years (Re-polishable chairside)',
    material: 'Micro-hybrid nano-composite resin matrix',
    porosity: 'Micro-porous polymer (Absorbs chromogens if unattended)',
    stainResistance: 'Moderate (Requires immediate water rinse after coffee and 6-mo polish)',
    vulnerablePoint: 'Direct incisal biting edges and surface staining from tannins',
    prepDepth: 'Conservative additive technique with zero drilling of healthy enamel',
    nightguardNeed: 'Essential to shield lower flexural strength (120–160 MPa)',
    toothpasteRDA: 'RDA < 50 (Ultra-gentle paste, zero baking soda or charcoal)',
    warranty: '1-Year Warranty + Complimentary 6-Month High-Gloss Diamond Check-Up'
  }
};

export const COFFEE_STAIN_PROTOCOLS = [
  {
    step: '1',
    title: 'The 48-Hour Curing Window (Composite Bonding)',
    desc: 'During the first 48 hours post-sculpting, the resin matrix completes free-radical polymerization. Strictly avoid black coffee, espresso, red wine, turmeric curry, and dark berries during this window.',
    appliesTo: 'Composite Bonding'
  },
  {
    step: '2',
    title: 'The "Water Swish" Rule (Immediate Post-Coffee)',
    desc: 'Whenever you drink coffee or black tea, swish your mouth with still water immediately after your last sip. This flushes staining tannins (chromogens) before they settle into resin micro-pores or ceramic margins.',
    appliesTo: 'Both Treatments'
  },
  {
    step: '3',
    title: 'Never Brush Right After Coffee (Wait 25–30 Mins)',
    desc: 'Coffee has an acidic pH (~4.9), which temporarily softens tooth enamel and resin surface layers. Brushing immediately acts like sandpaper! Wait 30 minutes for saliva to remineralize, or simply rinse with water.',
    appliesTo: 'Both Treatments'
  },
  {
    step: '4',
    title: 'Strict Non-Abrasive Toothpaste Rule (RDA < 70)',
    desc: 'Avoid aggressive whitening toothpastes containing hydrated silica, charcoal, or baking soda. Abrasives scratch the high-fire glaze of porcelain veneers and dull the composite polish, creating microscopic traps for stains.',
    appliesTo: 'Both Treatments'
  },
  {
    step: '5',
    title: 'The Iced Drink Straw Technique',
    desc: 'For iced lattes, cold brew, or iced teas, use a straw. This bypasses your front aesthetic smile zone completely, keeping pigments away from facial surfaces.',
    appliesTo: 'Composite Bonding'
  },
  {
    step: '6',
    title: 'Biannual High-Gloss Diamond Polish',
    desc: 'Attend your free 6-month check-up at Dent House (or your home dentist). Professional polishing with sub-micron diamond paste and flexible discs restores factory high-gloss and erases micro-stains effortlessly.',
    appliesTo: 'Composite Bonding'
  }
];

export const MARRAKECH_SEASONALITY_DATA = [
  {
    month: 'January',
    season: 'Winter Sun / Gentle Pace',
    temp: '19°C / 6°C',
    airbnbAvgGBP: 220,
    dentHouseGBP: 110,
    savingGBP: 110,
    demand: 'Moderate',
    status: 'Stable Dental Bookings',
    note: 'Crisp sunny days, peaceful garden pools, escape bleak UK January.'
  },
  {
    month: 'February',
    season: 'Shoulder / Pre-Spring',
    temp: '21°C / 8°C',
    airbnbAvgGBP: 260,
    dentHouseGBP: 110,
    savingGBP: 150,
    demand: 'High',
    status: 'High Demand Window',
    note: 'UK half-term travel, warmer afternoons, almond blossoms blooming in Marrakech.'
  },
  {
    month: 'March',
    season: 'Spring High Peak',
    temp: '25°C / 11°C',
    airbnbAvgGBP: 360,
    dentHouseGBP: 110,
    savingGBP: 250,
    demand: 'Peak',
    status: 'Airbnb Surge Pricing (Dent House From £110)',
    note: 'Ideal 25°C weather. Standard Marrakech Airbnbs surge past £350+/night; Dent House keeps member rates from £110.'
  },
  {
    month: 'April',
    season: 'Spring High Peak',
    temp: '27°C / 12°C',
    airbnbAvgGBP: 390,
    dentHouseGBP: 110,
    savingGBP: 280,
    demand: 'Peak',
    status: 'Max Season Surge',
    note: 'Easter holidays & peak European tourism. Patients save £500+ on a 2-day stay.'
  },
  {
    month: 'May',
    season: 'Late Spring Peak',
    temp: '29°C / 15°C',
    airbnbAvgGBP: 340,
    dentHouseGBP: 110,
    savingGBP: 230,
    demand: 'High',
    status: 'Premium Holiday Season',
    note: 'Long sunny days, warm evening terraces, peak private villa pool enjoyment.'
  },
  {
    month: 'June',
    season: 'Early Summer Shoulder',
    temp: '34°C / 18°C',
    airbnbAvgGBP: 240,
    dentHouseGBP: 110,
    savingGBP: 130,
    demand: 'Moderate',
    status: 'Stable Clinic Flow',
    note: 'Direct flights from all UK airports, relaxed uncrowded boutique accommodations.'
  },
  {
    month: 'July',
    season: 'Sunshine Summer Retreat',
    temp: '41°C / 21°C',
    airbnbAvgGBP: 170,
    dentHouseGBP: 110,
    savingGBP: 60,
    demand: 'Clinic Advantage',
    status: 'Consistent Demand via Scheduled Treatment Packages',
    note: 'Scheduled dental packages provide consistent year-round occupancy for partner accommodations across all seasons.'
  },
  {
    month: 'August',
    season: 'Sunshine Summer Retreat',
    temp: '42°C / 22°C',
    airbnbAvgGBP: 160,
    dentHouseGBP: 110,
    savingGBP: 50,
    demand: 'Clinic Advantage',
    status: 'High Margin Package Bundle',
    note: 'Bypasses empty Airbnb summer lull. Bundled medical packages keep villa income steady 365 days a year.'
  },
  {
    month: 'September',
    season: 'Autumn Rebound',
    temp: '33°C / 19°C',
    airbnbAvgGBP: 270,
    dentHouseGBP: 110,
    savingGBP: 160,
    demand: 'High',
    status: 'Rapid Demand Rebound',
    note: 'Heat subsides, golden autumn sunlight returns, European aesthetic patients resume high-season trips.'
  },
  {
    month: 'October',
    season: 'Autumn High Peak',
    temp: '28°C / 15°C',
    airbnbAvgGBP: 380,
    dentHouseGBP: 110,
    savingGBP: 270,
    demand: 'Peak',
    status: 'Top Season for International Patients',
    note: 'Marrakech film and cultural season. Superb weather for walking through Jardin Majorelle between fittings.'
  },
  {
    month: 'November',
    season: 'Autumn High Peak (Your Airbnb Benchmark)',
    temp: '23°C / 11°C',
    airbnbAvgGBP: 350,
    dentHouseGBP: 110,
    savingGBP: 240,
    demand: 'Peak',
    status: 'Peak City Center Season',
    note: 'High season travel (£350+/nt). Dent House rates start from £110 + 2 Free Guests.'
  },
  {
    month: 'December',
    season: 'Festive Holidays / Winter Sun',
    temp: '20°C / 7°C',
    airbnbAvgGBP: 420,
    dentHouseGBP: 110,
    savingGBP: 310,
    demand: 'Peak',
    status: 'Festive Surge Protection',
    note: 'Christmas & New Year celebrations. High-season rates spike to year highs. Dent House patients protected from holiday surges.'
  }
];

export const DOS_AND_DONTS = {
  dos: [
    {
      title: 'Practice the post-coffee "Water Swish" immediately',
      desc: 'After drinking espresso, coffee, or dark tea, immediately rinse with still water to wash away staining chromogens before they bond to porous composite or ceramic margins.',
      tag: 'Coffee & Stains'
    },
    {
      title: 'Wear your custom transparent night guard nightly',
      desc: 'We craft and provide a bespoke protective splint upon fitting. Grinding or clenching (bruxism) is the #1 cause of chipped edges; the night guard absorbs all bite pressure.',
      tag: 'Bite Protection'
    },
    {
      title: 'Use non-abrasive toothpaste (RDA < 70) & soft bristles',
      desc: 'Brush gently with a soft-bristled brush using non-abrasive gel toothpaste. Never use gritty charcoal or baking soda pastes that scratch the ceramic glaze or composite polish.',
      tag: 'Hygiene & Polish'
    },
    {
      title: 'Attend your complimentary 6-month check-up (Bonding)',
      desc: 'For composite bonding, our 1-year warranty includes a free 6-month clinical review and professional high-gloss diamond polish to keep your teeth gleaming.',
      tag: 'Warranty & Care'
    },
    {
      title: 'Send clear smile photos before flying to Marrakech',
      desc: 'Take 2 simple smartphone photos (smiling and teeth slightly parted) so our clinical team can design your 3D digital smile mockup and confirm your tailored quote beforehand.',
      tag: 'Preparation'
    },
    {
      title: 'Bring up to 2 companions to stay with you for £0 FREE',
      desc: 'Select our Mid-Level (from £110) or Luxury (from £180) city center stay and bring 2 companions at no extra lodging cost. Extra nights are 50% OFF (from £55 or £90/night).',
      tag: 'City Center Stay'
    }
  ],
  donts: [
    {
      title: 'Never brush immediately after drinking coffee (Wait 30 mins)',
      desc: 'Coffee acid softens surface matrices temporarily. Brushing immediately scrubs acid into the material. Swish water first and wait 30 minutes before gentle brushing.',
      tag: 'Coffee & Stains'
    },
    {
      title: 'No dark staining foods/drinks in the first 48h (Bonding)',
      desc: 'Avoid red wine, black coffee, turmeric curry, and soy sauce during the first 48 hours while the composite polymer completes its free-radical post-cure hardening.',
      tag: 'Composite Care'
    },
    {
      title: 'Never use front teeth as mechanical tools',
      desc: 'Do not open packaging, bite cellotape, tear clothing tags, crack pistachio/olive shells, or chew on ice cubes or pen caps with your front teeth.',
      tag: 'Habits & Safety'
    },
    {
      title: 'No abrasive whitening powders or harsh scraping',
      desc: 'Avoid DIY whitening kits, acidic lemon rinses, or abrasive whitening pastes that corrode composite margins and micro-scratch porcelain veneer shine.',
      tag: 'Hygiene'
    },
    {
      title: 'No aggressive tooth shaving or laser tissue cutting',
      desc: 'We never aggressively drill healthy enamel (porcelain veneers are sub-0.3mm; bonding is 0mm drilling). We also reject laser gum burning to protect biological gingival integrity.',
      tag: 'Clinical Ethics'
    },
    {
      title: 'Never bargain with airport taxis or worry about transfers',
      desc: 'Private VIP chauffeur transfers are pre-scheduled and included in your plan (hotel to clinic, plus airport transfers for package guests). Ask us on WhatsApp for custom arrangements.',
      tag: 'Logistics'
    }
  ]
};

export const JOURNEY_STEPS = [
  {
    step: 'Day 1',
    phase: 'Arrival & Precision Design',
    title: 'Touchdown in Marrakech & Digital Smile Design',
    time: 'Morning & Afternoon',
    summary: 'From the moment your plane lands at Marrakech Menara, everything is coordinated and private.',
    points: [
      {
        time: '10:00',
        label: 'VIP Airport Welcome',
        desc: 'Your private chauffeur greets you at Arrivals with a personalized sign, handles all luggage, and drives you directly to your city center residence.'
      },
      {
        time: '11:15',
        label: 'City Center Check-In & Refresh',
        desc: 'Check in to your city center suite or hotel (remember: you can bring 2 guests to stay for free on Mid-level and Luxury tiers).'
      },
      {
        time: '14:30',
        label: 'Bespoke Smile Design & Consultation',
        desc: 'Private chauffeur drives you to Dent House for a comfortable digital consultation, shade matching, and bespoke smile design preview.'
      },
      {
        time: '16:00',
        label: 'Micro-Preparation or Initial Sculpting',
        desc: 'For Veneers: Ultra-conservative sub-0.3mm preparation with comfortable temporaries. For Bonding: Initial micro-hybrid layering.'
      },
      {
        time: '19:00',
        label: 'Evening at Leisure in Marrakech',
        desc: 'Chauffeur returns you to your city center residence. Enjoy Moroccan mint tea.'
      }
    ]
  },
  {
    step: 'Day 2',
    phase: 'Fitting & Celebration',
    title: 'Premium Porcelain / Bonding Placement & Handover',
    time: 'Morning & Afternoon',
    summary: 'Our dedicated lab completes your smile overnight. Day 2 is where your new smile is revealed.',
    points: [
      {
        time: '10:00',
        label: 'Relaxing Morning in Marrakech',
        desc: 'Relax by the terrace or cafe while our master ceramists add the finishing ceramic micro-textures.'
      },
      {
        time: '14:00',
        label: 'Try-In & Patient Shade Approval',
        desc: 'Try-in paste inspection. You check every tooth in natural daylight mirrors and confirm the shade and shape.'
      },
      {
        time: '15:30',
        label: 'Permanent Bonding & Diamond Polish',
        desc: 'Medical-grade resin bonding and silky smooth diamond polishing for a completely natural feel.'
      },
      {
        time: '17:00',
        label: 'Warranty Certificate & International Handover Files',
        desc: 'Receive your official Warranty Certificate (1 Year + 6-month check-up for bonding, 5 Years for porcelain veneers), bite guard, and dental records.'
      },
      {
        time: '18:30',
        label: 'Celebrate in Marrakech',
        desc: 'Chauffeur takes you to a celebratory dinner or back to your city center residence.'
      }
    ]
  },
  {
    step: 'Day 3',
    phase: 'Flexible Return',
    title: 'Fly Home with Total Confidence & Peace of Mind',
    time: 'Flexible Departure',
    summary: 'Fly back home with 50% discount on extra nights if you choose to extend your holiday.',
    points: [
      {
        time: 'Flexible',
        label: 'Direct Flight Back Home (International)',
        desc: 'Private chauffeur transfer to Marrakech Menara Airport for your flight back to Europe, the UK, USA, or beyond.'
      },
      {
        time: 'Ongoing',
        label: 'Warranty Coverage & 6-Month Check-Up',
        desc: 'Direct WhatsApp communication with our clinic. 1-Year warranty for bonding with 6-month check-up, and 5-Year warranty for porcelain veneers.'
      }
    ]
  }
];

export const CLINIC_HIGHLIGHTS = [
  {
    title: 'Certified Premium Medical-Grade Materials',
    desc: 'We exclusively use certified, top-tier aesthetic porcelain and micro-hybrid composites tailored to each patient.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Bespoke Smile Design & Shade Matching',
    desc: 'Comfortable, high-precision digital smile planning and natural shade selection tailored to your facial symmetry before final fitting.',
    icon: 'Award'
  },
  {
    title: 'Honest Warranties: 5 Years Veneers, 1 Year Bonding',
    desc: 'Clear, realistic warranties. 5-Year comprehensive replacement warranty for porcelain veneers, and 1-year warranty with free 6-month check-up for bonding.',
    icon: 'FileCheck'
  },
  {
    title: 'Conservative Medicine (Zero Laser, Zero Over-Drilling)',
    desc: 'We do not burn gum tissue with lasers or aggressively shave teeth. We prioritize healthy biological tooth preservation.',
    icon: 'HeartHandshake'
  },
  {
    title: 'City Center Luxury Stays (Bring 2 Guests Free)',
    desc: 'All accommodations are in Marrakech City Center. On Mid-Level and Luxury tiers, bring up to 2 companions to stay with you for £0 extra.',
    icon: 'Sparkles'
  },
  {
    title: 'Extra Nights at 50% OFF',
    desc: 'City center suites start at £70. Want to extend your stay for a longer sunshine holiday? Extra nights are discounted by 50%.',
    icon: 'Activity'
  }
];

export interface PatientReview {
  id: string;
  authorName: string;
  authorAvatar?: string;
  authorInitials?: string;
  avatarBg?: string;
  isLocalGuide?: boolean;
  reviewCount?: number;
  rating: number;
  timeAgo: string;
  location: string;
  treatment: string;
  treatmentType: 'bonding' | 'veneers';
  duration?: string;
  badges?: string[];
  reviewText: string;
  clinicResponse?: {
    date: string;
    text: string;
  };
  ownerResponse?: {
    date: string;
    text: string;
  };
}

export type GoogleReview = PatientReview;

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    authorName: 'Kenedi',
    authorInitials: 'K',
    avatarBg: '#0284C7',
    rating: 5,
    timeAgo: '17 Dec 2026',
    location: 'Wales, UK',
    treatment: 'Composite Bonding',
    treatmentType: 'bonding',
    reviewText: "Absolutely amazing experience from start to finish! The team were incredibly helpful, welcoming and professional throughout. They went above and beyond to make sure everything was exactly how I wanted it, changing anything I asked without hesitation and even doing extra things I hadn’t expected. They also stayed late at night to make sure I was completely happy with the final result, which really shows their dedication and commitment to their customers.\n\nI honestly couldn’t fault the service. The attention to detail, patience and willingness to go the extra mile made the whole experience so much better. I’m extremely happy with my teeth and would highly recommend them to anyone considering getting their teeth done. Thank you so much for everything",
    clinicResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you so much for your kind words, Kenedi. It was a real pleasure welcoming you from Wales and taking the extra time needed to fine-tune every detail of your composite bonding until everything felt completely right. We're thrilled you love your smile—please message our team on WhatsApp anytime if you need anything during your aftercare."
    },
    ownerResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you so much for your kind words, Kenedi. It was a real pleasure welcoming you from Wales and taking the extra time needed to fine-tune every detail of your composite bonding until everything felt completely right. We're thrilled you love your smile—please message our team on WhatsApp anytime if you need anything during your aftercare."
    }
  },
  {
    id: 'rev-2',
    authorName: 'Marcus S.',
    authorInitials: 'MS',
    avatarBg: '#0369A1',
    rating: 5,
    timeAgo: '1 month ago',
    location: 'Manchester, UK',
    treatment: 'E.max Porcelain Veneers (20 Teeth)',
    treatmentType: 'veneers',
    reviewText: "Had 20 porcelain veneers done last month. Back home in Manchester I was quoted silly money—over £14k—so Marrakech made a lot more sense financially, even taking flights into account.\n\nThe package Dent House set up covered the hotel in the city center and driver pickups, which took the stress out of getting around. First day was digital scans and discussing the shape, followed by prep work and temporary teeth. You get a rest day while the lab makes the veneers, then back in for final fitting and bite checks. The ceramic feels smooth and solid, bite feels completely normal, and having the written guarantee gives peace of mind. Sound team all round.",
    clinicResponse: {
      date: 'Clinical Follow-up',
      text: "Thanks for the feedback, Marcus. It's great to hear you felt well looked after in Marrakech and that your bite has settled comfortably. Remember our team is always on hand via WhatsApp should you need any documentation or follow-up support."
    },
    ownerResponse: {
      date: 'Clinical Follow-up',
      text: "Thanks for the feedback, Marcus. It's great to hear you felt well looked after in Marrakech and that your bite has settled comfortably. Remember our team is always on hand via WhatsApp should you need any documentation or follow-up support."
    }
  },
  {
    id: 'rev-3',
    authorName: 'Sophie M.',
    authorInitials: 'SM',
    avatarBg: '#0f766e',
    rating: 5,
    timeAgo: '2 months ago',
    location: 'Bristol, UK',
    treatment: 'Duo E.max Veneers + Partner Stay',
    treatmentType: 'veneers',
    reviewText: "My partner and I booked the duo package together. We were a bit apprehensive about how manageable it would be with our young daughter with us, but being able to bring her along to the accommodation without extra lodging fees turned it into a proper family break.\n\nThe dentist spent a lot of time adjusting the veneers before fixing them in place to make sure we were both genuinely happy with the shape and colour. Two months on, everything feels completely settled and comfortable to eat with. Friends have noticed my teeth look much cleaner and straighter without realising I've had veneers done, which is exactly the subtle result I wanted.",
    clinicResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you Sophie. It was a pleasure looking after both of you, and we're delighted the trip worked out so well for your family. We're very pleased to hear that both of you are enjoying your new smiles."
    },
    ownerResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you Sophie. It was a pleasure looking after both of you, and we're delighted the trip worked out so well for your family. We're very pleased to hear that both of you are enjoying your new smiles."
    }
  },
  {
    id: 'rev-4',
    authorName: 'Oliver R.',
    authorInitials: 'OR',
    avatarBg: '#1e3a5f',
    rating: 4,
    timeAgo: '3 months ago',
    location: 'Birmingham, UK',
    treatment: 'Composite Bonding (20 Teeth)',
    treatmentType: 'bonding',
    reviewText: "Good experience overall and saved a substantial amount compared to private quotes in Birmingham. The resin bonding looks very tidy and blends in with my natural teeth without needing enamel ground down.\n\nKnocked one star off simply because the Friday appointment started around 25 minutes late due to an earlier case running over. That said, once I was in the chair, the dentist didn't rush anything and spent a good couple of hours making sure the edges were smooth and symmetrical. Aymane was punctual and polite too.",
    clinicResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you for the balanced review, Oliver. We apologize again for the short delay to your Friday appointment—we ensure our dentists never cut corners on chair time. We're very pleased you're satisfied with the bonding and the finish."
    },
    ownerResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you for the balanced review, Oliver. We apologize again for the short delay to your Friday appointment—we ensure our dentists never cut corners on chair time. We're very pleased you're satisfied with the bonding and the finish."
    }
  },
  {
    id: 'rev-5',
    authorName: 'Dr. Liam P.',
    authorInitials: 'LP',
    avatarBg: '#1e3a5f',
    rating: 5,
    timeAgo: '4 months ago',
    location: 'Leeds, UK',
    treatment: 'Composite Bonding (20 Teeth)',
    treatmentType: 'bonding',
    reviewText: "Working as an NHS general practitioner in Yorkshire, I'll admit I was cautious about cross-border dental work. My main priorities were cross-infection control, sterilisation standards, and the qualifications of the dentists.\n\nThe clinic itself was spotless. Instruments were properly autoclaved and packaged, personal protective equipment was used diligently, and the clinical team took clear digital scans rather than messy impression trays. The bonding work was precise and carefully polished. Four months in, the margins are holding up very well and oral hygiene is easy to maintain. I've already mentioned the clinic to colleagues looking into cosmetic options.",
    clinicResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you for your review, Dr Liam. We take clinical governance and cross-infection control very seriously, so your observations as a healthcare colleague mean a great deal to our clinical team. Wishing you all the best."
    },
    ownerResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you for your review, Dr Liam. We take clinical governance and cross-infection control very seriously, so your observations as a healthcare colleague mean a great deal to our clinical team. Wishing you all the best."
    }
  },
  {
    id: 'rev-6',
    authorName: 'Hannah W.',
    authorInitials: 'HW',
    avatarBg: '#0f766e',
    rating: 4,
    timeAgo: '5 months ago',
    location: 'Edinburgh, UK',
    treatment: 'E.max Porcelain Veneers (20 Teeth)',
    treatmentType: 'veneers',
    reviewText: "Flew down from Edinburgh for a full set of veneers. My biggest fear was coming back with that oversized, ultra-bright look you see on social media, but the dentist listened carefully to what I wanted and kept the translucency and tooth shape looking natural.\n\nOnly reason for 4 stars is that arriving into Marrakech airport on an evening flight was pretty chaotic with passport control queues. Fortunately Aymane was waiting right outside arrivals with my name on a board, which was a huge relief after a long journey. The clinical side and the veneers themselves were first rate.",
    clinicResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you for the review, Hannah. Evening passport control at Marrakech Menara can certainly get busy, so we're glad Aymane met you promptly once through. We're thrilled you love the natural look of your veneers."
    },
    ownerResponse: {
      date: 'Clinical Follow-up',
      text: "Thank you for the review, Hannah. Evening passport control at Marrakech Menara can certainly get busy, so we're glad Aymane met you promptly once through. We're thrilled you love the natural look of your veneers."
    }
  }
];

export const GOOGLE_REVIEWS: PatientReview[] = PATIENT_REVIEWS;

export const PATIENT_STORIES = [
  {
    name: 'Sophie & Mark T.',
    location: 'Surrey, UK',
    treatment: 'Duo E.max Porcelain Veneers',
    saving: 'Duo Smile Transformation',
    rating: 5,
    quote: 'We chose the Duo package and stayed in a stunning city center residence. We even brought our daughter along because of the 2-free-guests perk! The teeth look completely natural, the 5-year warranty was clearly registered, and private chauffeur transfers made everything stress-free once we landed.'
  },
  {
    name: 'Oliver B.',
    location: 'Manchester, UK',
    treatment: '20 Composite Bondings',
    saving: 'Composite Bonding Weekend',
    rating: 5,
    quote: 'Completed across 2 days with zero drilling of my healthy natural enamel. The master aesthetic dentists shaped them with absolute precision. Having the 1-year warranty and a free 6-month checkup gives me massive peace of mind. Flew from Manchester on Thursday, back Sunday evening.'
  },
  {
    name: 'Charlotte D.',
    location: 'London, UK',
    treatment: 'Composite Bonding',
    saving: 'Natural Aesthetic Bonding',
    rating: 5,
    quote: 'I compared London clinic options for bonding before choosing Dent House. Starting from £1,299 for up to 20 teeth with zero drilling, combined with the Marrakech city stay and chauffeur, the guide pricing and aftercare documentation were outstanding.'
  }
];

export const FAQS = [
  {
    q: 'Is composite bonding in Morocco safe for international patients?',
    a: 'Yes. At Dent House Marrakech, all cosmetic dentistry is performed by licensed specialists registered with the Ordre National des Médecins Dentistes du Maroc, following strict international hygiene and clinical standards. We exclusively use high-grade aesthetic composite resin and handcrafted E.max porcelain veneers alongside bespoke smile design and shade matching.'
  },
  {
    q: 'Do you shave down healthy teeth for veneers or bonding?',
    a: 'Tooth preparation depends on the treatment you choose. Direct Composite Bonding requires zero drilling or shaving of healthy natural enamel—the aesthetic composite resin is layered additively onto your teeth. Handcrafted E.max Porcelain Veneers are different: they require minimal, conservative surface preparation (typically 0.2–0.3 mm within the outer enamel layer only, never aggressive peg shaving) so each porcelain shell bonds flush and preserves long-term nerve health.'
  },
  {
    q: 'How much is a full set of composite bonding or E.max veneers in Marrakech?',
    a: 'A full set of Direct Composite Bonding (up to 20 teeth) starts from £1,299 for treatment only, or from £1,499 with a 2-night central Marrakech luxury stay and VIP chauffeur transfers. Handcrafted E.max Porcelain Veneers (up to 20 teeth) start from £3,000 for treatment only, or from £3,450 including a 4-night luxury stay and private transfers—saving up to 70% compared to private dental fees across Europe, the UK, and North America. Your exact tailored quote is confirmed free after clinical photo review.'
  },
  {
    q: 'How many nights do I need in Marrakech when flying from abroad?',
    a: 'Direct Composite Bonding is completed in a single clinical visit during a 2-night stay in Marrakech. Handcrafted E.max Porcelain Veneers require a 4-night stay to allow for bespoke smile design, custom ceramic layering, trial smile fitting, and final bonding. Direct European & UK flights and easy connections from Europe, the UK and North America operate daily to Marrakech Menara (RAK).'
  },
  {
    q: 'How natural and durable are your composite bonding and E.max porcelain veneers?',
    a: 'Every smile is crafted for a lifelike, natural finish rather than an artificial look. Our direct composite bonding uses high-grade aesthetic composite resin layered to match natural enamel translucency and lasts 5–7 years with chairside repairability. Our handcrafted E.max porcelain veneers are non-porous, stain-resistant, and engineered to last 10–15 years, accompanied by your written clinical records.'
  },
  {
    q: 'What happens if I need a touch-up once back home?',
    a: 'Every international patient leaves Marrakech with digital treatment records detailing your clinical summary and documentation so any local dentist worldwide can maintain your smile effortlessly. Composite bonding includes a 1-year warranty plus a complimentary 6-month review and diamond polish; E.max porcelain veneers include a 5-year comprehensive replacement warranty backed by direct WhatsApp clinician support.'
  },
  {
    q: 'Are flights included in the dental packages?',
    a: 'No. Flights are not included and are booked independently by the patient. Direct flights to Marrakech Menara (RAK) operate daily from major airports across Europe, the UK, and international hubs. Dedicated private chauffeur transfers within Marrakech are arranged as part of your package.'
  },
  {
    q: 'What treatments do you offer at Dent House Marrakech?',
    a: 'Our core specialities and bundled travel packages focus on complete smile makeovers: Direct Composite Bonding (including a 2 night luxury stay) and Handcrafted E.max Porcelain Veneers (including a 4 night luxury stay). Beyond cosmetic transformations, as a comprehensive modern dental center, we offer a full suite of advanced clinical treatments: Dental Implants (Swiss & German titanium), Full-Arch Restorations, Surgical Wisdom Teeth Extractions, High-Strength Zirconia & E.max Crowns, Specialist Root Canal Therapy, Gum Contouring, and In-Clinic Laser Whitening. If you require additional dental care alongside your smile makeover, message our team on WhatsApp for a personalized assessment.'
  },
  {
    q: 'How does accommodation work in Marrakech? Can I bring guests?',
    a: 'All our partner accommodations are located in the city center of Marrakech, close to upscale dining, cafes, and our clinic. We offer flexible arrangements tailored to your style and party size, and you can bring companion guests with you. Contact our concierge on WhatsApp to personalize your stay without rigid nightly constraints.'
  },
  {
    q: 'How do transfers work if I arrange my own accommodation?',
    a: 'If you choose self-accommodation, our private chauffeur handles your transfers between your hotel and the clinic for all appointments. Please note that airport-to-hotel arrival and departure transfers are reserved for patients booking our complete accommodation packages. If you have specific transfer requirements, simply ask us directly on WhatsApp!'
  },
  {
    q: 'What makes the Duo and Trio plans such a good deal?',
    a: 'Duo gives both patients a 15% group discount on dental treatments. Trio gives a 20% group discount on dental treatments. Sharing central city accommodation and chauffeur transfers keeps total trip costs substantially lower per person while traveling together.'
  },
  {
    q: 'Do you offer laser gum treatment or laser whitening?',
    a: 'Whether we perform laser gum treatment or laser whitening depends on your individual clinical assessment and personal preference. During your digital consultation, our clinical team evaluates your gum line, tooth anatomy, and enamel shade to recommend the ideal aesthetic approach for you.'
  },
  {
    q: "Why do UK, European & US patients choose Marrakech over 'Turkey Teeth'?",
    a: 'Unlike high-volume clinics in Turkey that aggressively shave teeth down into pegs for full crowns, Dent House Marrakech distinguishes between conservative options: Direct Composite Bonding involves zero enamel drilling, while handcrafted E.max Porcelain Veneers require only minimal surface preparation (typically 0.2–0.3 mm within enamel). Marrakech sits just 3–4 hours by direct flight from London & major European capitals, with easy connections from North America.'
  },
  {
    q: 'How much do I save on Composite Bonding & Veneers compared to UK (£), Europe (€), and US ($) prices?',
    a: 'Patients typically save up to 70% compared to private clinics in London (£), Western Europe (€), and the United States ($), with a 2–4 night luxury hotel stay and VIP airport transfers included.'
  }
];
