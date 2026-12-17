import { FAQS, PATIENT_REVIEWS } from './dentHouseData';

export const SITE_URL = 'https://denthousemarrakech.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/denthouse-clinic-og.jpg`;
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

/**
 * Official clinic profile URLs for Schema.org sameAs.
 * Add live Google Business Profile, Instagram, TikTok, and Trustpilot/WhatClinic URLs here once published.
 */
export const CLINIC_SAME_AS: string[] = [];

export const PRERENDER_ROUTES = [
  '/',
  '/treatments',
  '/packages',
  '/stories',
  '/calculator',
  '/journey',
  '/aftercare',
  '/faqs',
  '/privacy',
  '/consultation',
] as const;

export const NOINDEX_ROUTES = [
  '/thank-you',
  '/conversion',
  '/whatsapp-conversion',
  '/confirmation',
  '/share-review',
  '/clinic-inbox',
] as const;

export interface RouteSEOConfig {
  path: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: string;
  ogImage?: string;
  robots?: string;
  breadcrumbName?: string;
  schemaData: Record<string, any>;
}

export const CLINIC_DENTIST_ENTITY = {
  '@type': ['Dentist', 'MedicalBusiness'],
  '@id': `${SITE_URL}/#dentist`,
  name: 'Dent House Marrakech',
  alternateName: 'Dent House Cosmetic Dental Clinic',
  description:
    'Cosmetic dental clinic in Marrakech, Morocco specialising in direct composite bonding with high-grade aesthetic composite resin and handcrafted E.max porcelain veneers for international patients. Packages include central city accommodation and private VIP transfers; flights arranged independently.',
  url: `${SITE_URL}/`,
  telephone: '+212789668454',
  priceRange: '££',
  currenciesAccepted: 'GBP, EUR, PLN, USD, MAD',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  medicalSpecialty: 'CosmeticDentistry',
  areaServed: ['GB', 'IE', 'MA', 'FR', 'EU'],
  logo: `${SITE_URL}/images/logo.png`,
  image: DEFAULT_OG_IMAGE,
  memberOf: {
    '@type': 'Organization',
    name: 'Ordre National des Médecins Dentistes du Maroc',
  },
  knowsAbout: [
    'Direct Composite Bonding',
    'Handcrafted E.max Porcelain Veneers',
    'High-Grade Aesthetic Composite Resin',
    'Bespoke Smile Design and Shade Matching',
    'Minimally Invasive Cosmetic Dentistry',
  ],
  ...(CLINIC_SAME_AS.length > 0 ? { sameAs: CLINIC_SAME_AS } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Bd. Allal Al Fassi',
    addressLocality: 'Marrakech',
    addressCountry: 'MA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 31.6346,
    longitude: -8.0125,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    bestRating: '5',
    worstRating: '1',
    ratingCount: String(PATIENT_REVIEWS.length),
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Marrakech Cosmetic Dental Packages',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Composite Bonding Standard (Starting From £1,299 · Up to 20 Teeth)',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: 'Direct Composite Bonding (Set of 20 Teeth)',
          description:
            'Direct high-grade aesthetic composite resin sculpting chairside in Marrakech for up to 20 teeth. Zero drilling of healthy natural enamel, 1-year warranty, and complimentary 6-month review.',
          procedureType: 'NoninvasiveProcedure',
        },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: '1299',
          priceCurrency: 'GBP',
        },
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Composite Bonding Full Package with 2-Night Luxury Stay (Starting From £1,499)',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: 'Composite Bonding Package with 2-Night Luxury Stay & VIP Transfers',
          description:
            'Full set composite bonding (up to 20 teeth) with 2 nights luxury accommodation in Marrakech, all private chauffeur airport & clinic transfers, and 1-year warranty. Flights arranged independently.',
          procedureType: 'NoninvasiveProcedure',
        },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: '1499',
          priceCurrency: 'GBP',
        },
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'E.max Porcelain Veneers (Starting From £3,000 · Full Stay £3,450 · Up to 20 Teeth)',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: 'Handcrafted E.max Porcelain Veneers Package',
          description:
            'Handcrafted E.max porcelain veneers with bespoke smile design and shade matching, treatment-only or 4 nights luxury stay, private transfers, and 5-year replacement warranty. Flights arranged independently.',
          procedureType: 'NoninvasiveProcedure',
        },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: '3000',
          priceCurrency: 'GBP',
        },
        availability: 'https://schema.org/InStock',
      },
    ],
  },
};

export function buildBreadcrumbSchema(pageName: string, pageUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageName,
        item: pageUrl,
      },
    ],
  };
}

export const GLOBAL_SCHEMA_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [CLINIC_DENTIST_ENTITY],
};

export const SEO_ROUTES: Record<string, RouteSEOConfig> = {
  '/': {
    path: '/',
    title: 'Composite Bonding & E.max Veneers Marrakech | Dent House',
    description:
      'Composite bonding from £1,299 & E.max veneers from £3,450 in Marrakech, Morocco. Save up to 70% vs private fees with stay & VIP transfers. Free quote.',
    canonicalUrl: `${SITE_URL}/`,
    robots: DEFAULT_ROBOTS,
    schemaData: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Dent House Marrakech',
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#dentist` },
    },
  },
  '/treatments': {
    path: '/treatments',
    title: 'Composite Bonding & E.max Veneers Morocco | Dent House',
    description:
      'Compare direct composite bonding (zero drilling, 1 visit) & handcrafted E.max veneers in Marrakech. Bespoke care for international dental patients.',
    canonicalUrl: `${SITE_URL}/treatments`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Treatments',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Treatments', `${SITE_URL}/treatments`),
        {
          '@type': 'MedicalWebPage',
          '@id': `${SITE_URL}/treatments#webpage`,
          name: 'Composite Bonding & E.max Veneers in Marrakech, Morocco',
          description:
            'Compare direct composite bonding with high-grade aesthetic composite resin (zero enamel drilling) and handcrafted E.max porcelain veneers at Dent House Marrakech.',
          url: `${SITE_URL}/treatments`,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          reviewedBy: { '@id': `${SITE_URL}/#dentist` },
          about: [
            {
              '@type': 'MedicalProcedure',
              name: 'Direct Composite Bonding in Marrakech',
              procedureType: 'NoninvasiveProcedure',
              description:
                'Chairside high-grade aesthetic composite resin sculpting for up to 20 teeth with zero drilling of healthy tooth enamel during a 2-night Marrakech stay.',
            },
            {
              '@type': 'MedicalProcedure',
              name: 'Handcrafted E.max Porcelain Veneers in Morocco',
              procedureType: 'NoninvasiveProcedure',
              description:
                'Ultra-thin handcrafted E.max porcelain veneers with bespoke smile design and shade matching, a 4-night stay, and a 5-year warranty.',
            },
          ],
        },
      ],
    },
  },
  '/packages': {
    path: '/packages',
    title: 'Composite Bonding & Veneers Prices Morocco | Packages',
    description:
      'Marrakech dental packages for international patients: 20-tooth composite bonding from £1,299 or E.max veneers from £3,450 with luxury stay & chauffeur.',
    canonicalUrl: `${SITE_URL}/packages`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Packages & Prices',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Packages & Prices', `${SITE_URL}/packages`),
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/packages#webpage`,
          name: 'Marrakech Smile Makeover Packages & Prices',
          description:
            'Starting-from Marrakech smile makeover packages in GBP, EUR, PLN, and USD comparing international private dental care with Dent House Marrakech.',
          url: `${SITE_URL}/packages`,
          mainEntity: CLINIC_DENTIST_ENTITY.hasOfferCatalog,
        },
      ],
    },
  },
  '/journey': {
    path: '/journey',
    title: 'Dental Tourism Morocco: International Patients | Dent House',
    description:
      'Plan your dental trip to Marrakech: easy connections from Europe, the UK & North America, registered cosmetic dentists, airport transfers & stays.',
    canonicalUrl: `${SITE_URL}/journey`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Journey & Clinic',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Journey & Clinic', `${SITE_URL}/journey`),
        {
          '@type': 'MedicalWebPage',
          '@id': `${SITE_URL}/journey#webpage`,
          name: 'Dental Tourism in Marrakech for International Patients',
          description:
            'International dental travel guide to Marrakech including easy connections from Europe, the UK and North America, our experienced team of registered cosmetic dentists, airport chauffeur transfers, and central stays.',
          url: `${SITE_URL}/journey`,
          about: { '@id': `${SITE_URL}/#dentist` },
          reviewedBy: { '@id': `${SITE_URL}/#dentist` },
        },
      ],
    },
  },
  '/stories': {
    path: '/stories',
    title: 'Composite Bonding & Veneers Before & After Marrakech',
    description:
      'View composite bonding and E.max porcelain veneers before & after smile makeovers in Marrakech, plus patient reviews from international guests.',
    canonicalUrl: `${SITE_URL}/stories`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Before & After Stories',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Before & After Stories', `${SITE_URL}/stories`),
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/stories#webpage`,
          name: 'Composite Bonding & E.max Veneers Before & After Results',
          description:
            'Verified international patient before-and-after composite bonding and E.max porcelain veneer transformations at Dent House Marrakech.',
          url: `${SITE_URL}/stories`,
          about: { '@id': `${SITE_URL}/#dentist` },
        },
      ],
    },
  },
  '/aftercare': {
    path: '/aftercare',
    title: 'Dental Tourism Warranty & Aftercare | Dent House',
    description:
      'International peace-of-mind aftercare: 1-year composite bonding & 5-year E.max veneers warranties, 6-month review, digital records & WhatsApp support.',
    canonicalUrl: `${SITE_URL}/aftercare`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Warranty & Aftercare',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Warranty & Aftercare', `${SITE_URL}/aftercare`),
        {
          '@type': 'MedicalWebPage',
          '@id': `${SITE_URL}/aftercare#webpage`,
          name: 'Composite Bonding & Veneers Aftercare & International Warranty',
          description:
            'International Peace of Mind aftercare protocol, digital clinical records, 1-year composite bonding warranty with 6-month polish, and 5-year E.max porcelain veneer warranty.',
          url: `${SITE_URL}/aftercare`,
          reviewedBy: { '@id': `${SITE_URL}/#dentist` },
        },
      ],
    },
  },
  '/calculator': {
    path: '/calculator',
    title: 'Morocco Veneers & Composite Bonding Cost Calculator',
    description:
      'Estimate your Marrakech composite bonding or E.max veneers cost in GBP, EUR, PLN & USD. Compare solo, duo & trio packages with hotel & VIP transfers.',
    canonicalUrl: `${SITE_URL}/calculator`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Cost Calculator',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Cost Calculator', `${SITE_URL}/calculator`),
        {
          '@type': 'WebApplication',
          '@id': `${SITE_URL}/calculator#webapp`,
          name: 'Composite Bonding & E.max Veneers Cost Calculator',
          description:
            'Interactive smile makeover estimate calculator for Marrakech composite bonding and E.max porcelain veneers in GBP, EUR, PLN, and USD, including solo, duo (-15%), and trio (-20%) packages.',
          url: `${SITE_URL}/calculator`,
          applicationCategory: 'HealthApplication',
          operatingSystem: 'Web',
          provider: { '@id': `${SITE_URL}/#dentist` },
        },
      ],
    },
  },
  '/faqs': {
    path: '/faqs',
    title: 'Composite Bonding & Veneers in Morocco FAQ | Dent House',
    description:
      'Answers for international patients on composite bonding & E.max veneers in Marrakech: safety, zero tooth shaving, pricing, flights & global aftercare.',
    canonicalUrl: `${SITE_URL}/faqs`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'FAQs',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('FAQs', `${SITE_URL}/faqs`),
        {
          '@type': 'FAQPage',
          '@id': `${SITE_URL}/faqs#faqpage`,
          url: `${SITE_URL}/faqs`,
          name: 'Composite Bonding, E.max Veneers & Dental Tourism FAQ',
          mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        },
      ],
    },
  },
  '/privacy': {
    path: '/privacy',
    title: 'Privacy Policy & UK GDPR Disclosures | Dent House',
    description:
      'Official Privacy Policy for Dent House Marrakech. Learn how we protect patient health data, UK GDPR & CNDP rights, and Google Ads cookie preferences.',
    canonicalUrl: `${SITE_URL}/privacy`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Privacy Policy',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Privacy Policy', `${SITE_URL}/privacy`),
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/privacy#webpage`,
          name: 'Privacy Policy | Dent House Marrakech',
          description:
            'Official Privacy Policy of Dent House Marrakech covering UK GDPR, Moroccan CNDP data protection, patient confidentiality, and Google Ads Consent Mode v2.',
          url: `${SITE_URL}/privacy`,
          publisher: { '@id': `${SITE_URL}/#dentist` },
        },
      ],
    },
  },
  '/consultation': {
    path: '/consultation',
    title: 'Book Your Dental Consultation Marrakech | Dent House',
    description:
      'Book your free cosmetic dental consultation in Marrakech. Enquire online for composite bonding & E.max veneers or chat with our team on WhatsApp.',
    canonicalUrl: `${SITE_URL}/consultation`,
    robots: DEFAULT_ROBOTS,
    breadcrumbName: 'Book Consultation',
    schemaData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema('Book Consultation', `${SITE_URL}/consultation`),
        {
          '@type': 'ContactPage',
          '@id': `${SITE_URL}/consultation#contactpage`,
          name: 'Book a Consultation | Dent House Marrakech',
          description:
            'Online consultation booking and clinical enquiries for international patients seeking composite bonding and E.max porcelain veneers in Marrakech.',
          url: `${SITE_URL}/consultation`,
          mainEntity: { '@id': `${SITE_URL}/#dentist` },
        },
      ],
    },
  },
  '/thank-you': {
    path: '/thank-you',
    title: 'Thank You | Dent House Marrakech Consultation Request',
    description:
      'Thank you for contacting Dent House Marrakech. Our team of doctors and smile makeover coordinators will review your enquiry promptly.',
    canonicalUrl: `${SITE_URL}/thank-you`,
    robots: 'noindex, nofollow',
    schemaData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Thank You | Dent House Marrakech',
      url: `${SITE_URL}/thank-you`,
    },
  },
  '/share-review': {
    path: '/share-review',
    title: 'Share Your Smile Experience | Dent House Marrakech',
    description: 'Private patient experience and review submission form for Dent House Marrakech.',
    canonicalUrl: `${SITE_URL}/share-review`,
    robots: 'noindex, nofollow',
    schemaData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Share Your Smile Experience | Dent House Marrakech',
      url: `${SITE_URL}/share-review`,
    },
  },
  '/clinic-inbox': {
    path: '/clinic-inbox',
    title: 'Private Clinic Reviews Inbox | Dent House Marrakech',
    description: 'Internal clinic review inbox.',
    canonicalUrl: `${SITE_URL}/clinic-inbox`,
    robots: 'noindex, nofollow',
    schemaData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Private Clinic Reviews Inbox | Dent House Marrakech',
      url: `${SITE_URL}/clinic-inbox`,
    },
  },
};

export function getRouteSEO(path: string): RouteSEOConfig {
  const normalized = path !== '/' && path.endsWith('/') ? path.slice(0, -1) : path;
  if (normalized === '/book' || normalized === '/contact') {
    return SEO_ROUTES['/consultation'];
  }
  if (
    normalized === '/conversion' ||
    normalized === '/whatsapp-conversion' ||
    normalized === '/confirmation'
  ) {
    return SEO_ROUTES['/thank-you'];
  }
  return SEO_ROUTES[normalized] || SEO_ROUTES['/'];
}
