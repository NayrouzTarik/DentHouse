import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EMAX_PACKAGES, BONDING_PACKAGES, SmilePackage, getWhatsAppUrl } from '../data/dentHouseData';
import { SEOHead } from '../components/SEOHead';
import { useCurrency, CURRENCIES } from '../contexts/CurrencyContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import {
  CHRISTMAS_BOOKING_DEADLINE,
  CHRISTMAS_CLINICAL_DISCLAIMER,
  CHRISTMAS_OFFER_PERIOD_RULE,
  getChristmasPackagePricing,
} from '../config/christmasOffers';
import { getTranslatedPackageSummary } from '../contexts/siteLocales';
import { Check, Sliders, MessageCircle, ArrowRight, Sparkles, Clock, Hotel, Car, Users, User } from 'lucide-react';

interface PackagesPageProps {
  onOpenConsultation: () => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = () => {
  const [selectedTreatment, setSelectedTreatment] = useState<'bonding' | 'veneers'>('bonding');
  const [tierFilter, setTierFilter] = useState<'all' | 'with_stay' | 'treatment_only'>('all');
  const { t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';

  const isBonding = selectedTreatment === 'bonding';
  const activePackages = isBonding ? BONDING_PACKAGES : EMAX_PACKAGES;

  const filteredPackages = activePackages.filter((pkg) => {
    if (tierFilter === 'with_stay') return pkg.tierType === 'with_stay';
    if (tierFilter === 'treatment_only') return pkg.tierType === 'treatment_only';
    return true;
  });

  return (
    <div className="pt-6">
      <SEOHead routePath="/packages" />

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center max-w-4xl">
        <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
          {t('packages.eyebrow')} · GBP (£) · EUR (€) · USD ($) · PLN (zł)
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 mt-2 tracking-tight">
          {t('packages.title')}
        </h1>
        <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
          {t('packages.subtitle')}
        </p>

        {/* Treatment Tab Switcher */}
        <div className="mt-6 inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200/80 max-w-lg w-full">
          <button
            type="button"
            onClick={() => setSelectedTreatment('bonding')}
            className={`flex-1 py-3.5 px-5 rounded-xl transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
              isBonding
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="text-sm sm:text-base font-bold tracking-tight">
              Composite Bonding
            </span>
            <span className={`text-xs sm:text-[13px] font-medium ${isBonding ? 'text-slate-500' : 'text-slate-400'}`}>
              {tr('Zero drilling · 1 clinical visit', 'Bez szlifowania · 1 wizyta', 'Sans fraisage · 1 séance', 'Sin tallado · 1 visita')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTreatment('veneers')}
            className={`flex-1 py-3.5 px-5 rounded-xl transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
              !isBonding
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="text-sm sm:text-base font-bold tracking-tight">
              E.max Veneers
            </span>
            <span className={`text-xs sm:text-[13px] font-medium ${!isBonding ? 'text-slate-500' : 'text-slate-400'}`}>
              {tr('Lab-crafted ceramic shields', 'Ręczna ceramika laboratoryjna', 'Céramique façonnée en labo', 'Cerámica artesanal de laboratorio')}
            </span>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
          <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
          <span>
            {!isBonding
              ? tr(
                  'E.max Veneers for up to 20 teeth. Choose between our Standard Package (treatment only) or Full Package with 4 nights luxury stay & transfers.',
                  'Licówki E.max do 20 zębów. Wybierz Pakiet Standard (sam zabieg) lub Pełny Pakiet z 4 nocami pobytu i transferami.',
                  'Facettes E.max jusqu’à 20 dents. Choisissez le Forfait Standard (soins seuls) ou le Forfait Complet avec 4 nuits & transferts.',
                  'Carillas E.max hasta 20 dientes. Elige Paquete Estándar (solo tratamiento) o Completo con 4 noches de estancia y traslados.'
                )
              : tr(
                  'Composite Bonding for up to 20 teeth. Choose between our Standard Package (treatment only) or Full Package with 2 nights luxury stay & transfers.',
                  'Composite Bonding do 20 zębów. Wybierz Pakiet Standard (sam zabieg) lub Pełny Pakiet z 2 nocami pobytu i transferami.',
                  'Composite Bonding jusqu’à 20 dents. Choisissez le Forfait Standard (soins seuls) ou le Forfait Complet avec 2 nuits & transferts.',
                  'Composite Bonding hasta 20 dientes. Elige Paquete Estándar (solo tratamiento) o Completo con 2 noches de estancia y traslados.'
                )}
          </span>
        </div>

        {/* Tier Sub-filter (Standard vs Full) for BOTH Bonding and E.max */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setTierFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              tierFilter === 'all'
                ? 'bg-[#0284C7] text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {t('packages.all')}
          </button>
          <button
            type="button"
            onClick={() => setTierFilter('with_stay')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              tierFilter === 'with_stay'
                ? 'bg-[#0284C7] text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {t('packages.full')}
          </button>
          <button
            type="button"
            onClick={() => setTierFilter('treatment_only')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              tierFilter === 'treatment_only'
                ? 'bg-[#0284C7] text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {t('packages.standard')}
          </button>
        </div>

        <p className="mt-3 text-xs text-slate-500 max-w-xl mx-auto">
          {t('packages.groupNote')}
        </p>

        {isChristmas && (
          <div className="mt-5 max-w-2xl mx-auto rounded-xl border border-amber-200/90 bg-gradient-to-r from-[#fbf7ec] via-white to-[#fbf7ec] px-4 py-2.5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
              <span className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[#7c2d12] bg-amber-100/90 border border-amber-300/80 px-2.5 py-0.5 rounded-full text-[10px]">
                CHRISTMAS OFFER
              </span>
              <span className="font-bold text-slate-900">
                {CHRISTMAS_BOOKING_DEADLINE}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-slate-700 leading-snug">
              {CHRISTMAS_OFFER_PERIOD_RULE}
            </p>
            <p className="mt-1 text-[11px] text-slate-500 leading-snug">
              {CHRISTMAS_CLINICAL_DISCLAIMER}
            </p>
          </div>
        )}
      </div>

      {/* Packages Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12">
        {/* Grouped Solo / Duo / Trio Sections */}
        {tierFilter === 'all' ? (
          <>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#0284C7]" />
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                  {t('packages.solo')}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {activePackages.filter((p) => p.partyType === 'solo').map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#0284C7]" />
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                  {t('packages.duo')}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {activePackages.filter((p) => p.partyType === 'duo').map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#0284C7]" />
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                  {t('packages.trio')}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {activePackages.filter((p) => p.partyType === 'trio').map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        )}

        {/* Custom Package Section / Card */}
        <div className="rounded-2xl border-2 border-[#0284C7] bg-gradient-to-br from-sky-50/80 via-white to-sky-50/40 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284C7] bg-white px-2.5 py-1 rounded-md border border-sky-100 shadow-2xs">
                  {tr('100% BESPOKE', '100% INDYWIDUALNY', '100% SUR MESURE', '100% A MEDIDA')}
                </span>
                {isChristmas && !isBonding && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5b3d0c] bg-amber-100/90 px-2.5 py-1 rounded-md border border-amber-300/80">
                    CHRISTMAS OFFER · Personalised seasonal quotation
                  </span>
                )}
                <span className="text-xs font-semibold text-slate-500">
                  {tr('Tailored Travel & Smile Makeover', 'Indywidualny Pobyt i Uśmiech', 'Séjour & Sourire Personnalisés', 'Viaje y Sonrisa a Medida')}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                {isChristmas && !isBonding ? 'Custom E.max Package' : t('packages.customTitle')}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {isChristmas && !isBonding
                  ? 'Bespoke E.max treatment and travel arrangements based on individual clinical needs and preferences.'
                  : tr(
                      'Our Custom Package remains available for patients who require a personalised treatment and travel arrangement. Exact pricing is confirmed according to your individual requirements and the dentist’s clinical assessment.',
                      'Nasz Pakiet Indywidualny jest dostępny dla pacjentów potrzebujących spersonalizowanego planu leczenia i podróży. Dokładną wycenę potwierdzamy po ocenie klinicznej lekarza.',
                      'Notre Forfait Sur Mesure s’adresse aux patients souhaitant une organisation de soins et d’hébergement personnalisée. Le tarif exact est confirmé après évaluation clinique.',
                      'Nuestro Paquete Personalizado está disponible para quienes requieren un plan de tratamiento y estancia a medida. El precio exacto se confirma tras la valoración clínica.'
                    )}
              </p>

              {isChristmas && (
                <div className="rounded-lg border border-amber-200/80 bg-[#fcfaf2] px-3 py-2 text-[11px] text-slate-600 space-y-1">
                  <div className="font-bold text-slate-800">
                    CHRISTMAS OFFER · {CHRISTMAS_BOOKING_DEADLINE}
                  </div>
                  <p className="font-medium text-slate-700">{CHRISTMAS_OFFER_PERIOD_RULE}</p>
                  <p className="text-slate-500">{CHRISTMAS_CLINICAL_DISCLAIMER}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-2">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span>{tr('Personalised tooth count & shade design', 'Dowolna liczba zębów i dobór odcienia', 'Nombre de dents & teinte sur mesure', 'Número de dientes y tono a medida')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span>{tr('Flexible house stay length & companion options', 'Elastyczna długość pobytu i goście', 'Durée du séjour et accompagnants flexibles', 'Estancia y acompañantes flexibles')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span>{tr('Dedicated airport & clinic chauffeur transfers', 'Dedykowany szofer lotnisko–klinika', 'Transferts chauffeur aéroport & clinique', 'Chófer privado aeropuerto y clínica')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span>{tr('Subject to dentist’s clinical assessment', 'Po ocenie klinicznej stomatologa', 'Sous réserve de l’évaluation clinique', 'Sujeto a valoración clínica')}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={getWhatsAppUrl(`Hello, I would like to inquire about a Custom ${isBonding ? 'Composite Bonding' : 'E.max Veneers'} Package tailored to my requirements.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-6 rounded-xl text-xs sm:text-sm font-bold bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>{t('packages.customBtn')}</span>
              </a>

              <Link
                to={`/calculator?treatment=${isBonding ? 'bonding' : 'veneers'}`}
                className="py-3 px-6 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:text-[#0284C7] hover:border-[#0284C7]/40 transition-all flex items-center justify-center gap-2"
              >
                <Sliders className="w-4 h-4" />
                <span>{t('packages.openCalc')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Customization Callout Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-sky-50 border border-sky-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-slate-900">
              {t('packages.calcBannerTitle')}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              {t('packages.calcBannerDesc')}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={`/calculator?treatment=${isBonding ? 'bonding' : 'veneers'}`}
              className="py-2.5 px-5 rounded-xl text-xs sm:text-sm font-bold bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-xs transition-all"
            >
              {t('packages.openCalc')}
            </Link>
            <a
              href={getWhatsAppUrl("Hello, I would like to ask about package options for E.max veneers and Composite bonding at Dent House Marrakech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:text-[#0284C7] transition-all flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>{t('treatments.askWhatsapp')}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const CARD_SNOWFLAKES = [
  { left: '8%', size: 3, duration: '11s', delay: '0s' },
  { left: '21%', size: 2.5, duration: '13s', delay: '2s' },
  { left: '34%', size: 3, duration: '10.5s', delay: '4.2s' },
  { left: '49%', size: 2, duration: '12.5s', delay: '1.3s' },
  { left: '63%', size: 3, duration: '11.5s', delay: '3.1s' },
  { left: '78%', size: 2.5, duration: '13.5s', delay: '0.7s' },
  { left: '91%', size: 3, duration: '10s', delay: '2.6s' },
];

const CARD_STARS = [
  { top: '26%', left: '54%', size: 9, delay: '0s' },
  { top: '16%', left: '68%', size: 7, delay: '0.9s' },
  { top: '44%', left: '48%', size: 8, delay: '1.6s' },
  { top: '52%', left: '73%', size: 7, delay: '0.4s' },
  { top: '28%', left: '84%', size: 8, delay: '1.2s' },
];

// Unified symmetric card component for both Composite Bonding & E.max Veneers packages
const PackageCard: React.FC<{ pkg: SmilePackage }> = ({ pkg }) => {
  const isStay = pkg.tierType === 'with_stay';
  const isBonding = pkg.treatmentId === 'bonding';
  const { currency, setCurrency, formatFromMap, formatPrice } = useCurrency();
  const { lang, t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';
  const christmasOffer = isChristmas ? getChristmasPackagePricing(pkg, currency) : null;
  const loc = getTranslatedPackageSummary(lang, pkg);

  const treatmentParam = isBonding
    ? 'Composite Bonding (Up to 20 Teeth)'
    : 'E.max Porcelain Veneers (Set of 20 Teeth)';

  const stayLabel = isBonding
    ? tr('2 nights luxury stay & VIP transfers', '2 noce luksusowego pobytu i transfery VIP', '2 nuits séjour luxe & transferts VIP', '2 noches de estancia de lujo y traslados VIP')
    : tr('4 nights luxury stay & VIP transfers', '4 noce luksusowego pobytu i transfery VIP', '4 nuits séjour luxe & transferts VIP', '4 noches de estancia de lujo y traslados VIP');

  const partyLabel =
    pkg.partyType === 'solo'
      ? tr('1 Person', '1 Osoba', '1 Personne', '1 Persona')
      : pkg.partyType === 'duo'
      ? tr('2 People', '2 Osoby', '2 Personnes', '2 Personas')
      : tr('3 People', '3 Osoby', '3 Personnes', '3 Personas');

  if (isChristmas && christmasOffer) {
    return (
      <div
        className={`relative rounded-2xl border bg-white transition-all flex flex-col justify-between overflow-hidden ${
          isStay
            ? 'border-[#d6c294] shadow-md hover:shadow-lg ring-1 ring-amber-300/60'
            : 'border-[#e5dec9] shadow-sm hover:shadow-md'
        }`}
      >
        <div>
          {/* Christmas Watercolor Header Region */}
          <div className="relative pt-5 sm:pt-6 px-4 sm:px-6 pb-[68px] sm:pb-[76px] bg-gradient-to-b from-[#ede3cf]/90 via-[#f6f1e4]/95 to-[#fcfbf8] overflow-hidden">
            {/* Layer 1: Subtle warm glow, slow CSS snowflakes & tiny gold stars */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                background:
                  'radial-gradient(circle at 78% 26%, rgba(245, 194, 91, 0.2), transparent 62%)',
              }}
            >
              {CARD_SNOWFLAKES.map((flake, idx) => (
                <span
                  key={idx}
                  className="dh-card-snow absolute -top-2 rounded-full bg-white/90 shadow-[0_0_4px_rgba(255,255,255,0.9)]"
                  style={{
                    left: flake.left,
                    width: `${flake.size}px`,
                    height: `${flake.size}px`,
                    animationDuration: flake.duration,
                    animationDelay: flake.delay,
                  }}
                />
              ))}
              {CARD_STARS.map((star, idx) => (
                <svg
                  key={idx}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="dh-star-pulse absolute text-amber-300/90 drop-shadow-[0_0_4px_rgba(245,158,11,0.55)]"
                  style={{
                    top: star.top,
                    left: star.left,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    animationDelay: star.delay,
                  }}
                >
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
                </svg>
              ))}
            </div>

            {/* Layer 2: Santa & Reindeer flying in upper-right Christmas sky */}
            <img
              src="/images/christmas/santa-sleigh.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none hidden min-[420px]:block absolute top-11 right-10 sm:top-10 sm:right-14 w-20 sm:w-28 md:w-32 h-auto object-contain z-10 opacity-95 dh-sleigh-float drop-shadow-[0_2px_6px_rgba(120,85,20,0.16)]"
            />

            {/* Layer 2b: Warm fairy lights tucked directly behind/along the pine garland */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-1.5 right-0 sm:right-2 w-44 sm:w-52 md:w-60 h-14 sm:h-16 overflow-hidden -rotate-2 z-10"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 18%, black 88%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 18%, black 88%, transparent 100%)',
              }}
            >
              <img
                src="/images/christmas/chrismats_lights.webp"
                alt=""
                className="w-full h-auto block opacity-75 drop-shadow-[0_0_8px_rgba(245,158,11,0.45)]"
              />
            </div>

            {/* Layer 3a: Pine garland resting along the snow-covered divider */}
            <img
              src="/images/christmas/christmas-pine-garland.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute right-4 sm:right-7 -bottom-5 sm:-bottom-6 w-36 sm:w-44 md:w-48 h-auto object-contain z-[15] -rotate-2 drop-shadow-[0_3px_5px_rgba(15,23,42,0.14)]"
            />

            {/* Layer 3b: Soft irregular snow-covered divider */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 72"
              preserveAspectRatio="none"
              className="pointer-events-none select-none absolute bottom-0 left-0 right-0 w-full h-7 sm:h-8 z-[18]"
            >
              <path
                d="M0,44 C110,18 220,48 340,32 C460,16 580,48 700,30 C830,12 960,44 1090,22 C1145,13 1178,18 1200,26 L1200,72 L0,72 Z"
                fill="#e8eff5"
                opacity="0.72"
              />
              <path
                d="M0,52 C140,30 270,56 410,38 C535,22 655,54 790,36 C925,18 1055,48 1200,28 L1200,72 L0,72 Z"
                fill="#ffffff"
              />
            </svg>

            {/* Layer 4a: Sitting Elf on the right end of the snowy border */}
            <img
              src="/images/christmas/elf_sitting.png"
              alt="Festive Christmas elf"
              className="pointer-events-none select-none absolute right-1 sm:right-2 -bottom-1 w-14 sm:w-[68px] md:w-[74px] h-auto object-contain z-20 drop-shadow-[0_4px_8px_rgba(15,23,42,0.18)]"
            />

            {/* Content Layer: Badges, Ribbon, Party label & Title */}
            <div className="relative z-30">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 pr-1">
                  {/* Top-left badge with Santa hat from chrismats logo.webp */}
                  <div className="relative inline-flex items-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -top-3 -left-2 w-[33px] h-[19px] overflow-hidden -rotate-12 z-20"
                    >
                      <img
                        src="/images/christmas/logo-christmas.webp"
                        alt=""
                        className="max-w-none w-[235px] h-auto select-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.2)]"
                      />
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md border shadow-2xs ${
                        isStay
                          ? 'text-[#0369a1] bg-white/95 border-sky-200/90'
                          : 'text-slate-700 bg-white/95 border-slate-200/90'
                      }`}
                    >
                      {loc.badge}
                    </span>
                  </div>

                  {/* Bespoke champagne-gold notched CHRISTMAS EXCLUSIVE ribbon */}
                  <div className="inline-flex drop-shadow-[0_2px_4px_rgba(146,108,36,0.2)]">
                    <div
                      className="relative inline-flex items-center gap-1.5 pl-2.5 pr-4 py-[5px] text-[#4a3208]"
                      style={{
                        background:
                          'linear-gradient(105deg, #f8ecc4 0%, #edd48f 42%, #f4e4b3 68%, #dfc070 100%)',
                        clipPath:
                          'polygon(0% 0%, 100% 0%, calc(100% - 7px) 50%, 100% 100%, 0% 100%)',
                        borderRadius: '4px 0 0 4px',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/65"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-[#b68f3c]/45"
                      />
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="w-3 h-3 shrink-0 text-[#2b5b3b]"
                        fill="currentColor"
                      >
                        <path d="M8 1.2L4.2 6h2.1L3.2 10.2h2.4L2.8 13.5h4.4V15h1.6v-1.5h4.4l-2.8-3.3h2.4L9.7 6h2.1L8 1.2z" />
                      </svg>
                      <span className="relative z-10 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.08em] leading-none whitespace-nowrap">
                        CHRISTMAS EXCLUSIVE
                      </span>
                    </div>
                  </div>
                </div>

                <span className="text-[11px] font-semibold text-slate-600 shrink-0 pt-0.5">
                  {partyLabel}
                </span>
              </div>

              <div className="mt-3 pr-20 sm:pr-32">
                <h3 className="text-xl font-serif font-bold text-slate-900 leading-snug">
                  {loc.name}
                </h3>
                <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                  {christmasOffer.description}
                </p>
              </div>
            </div>
          </div>

          {/* Card Body: Christmas Pricing & Package Inclusions */}
          <div className="px-4 sm:px-6 pt-2 pb-5">
            {/* Price Display + Quick Currency Selector */}
            <div className="pt-2">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {t('packages.startingFrom')}
                </span>
                <div className="inline-flex items-center gap-1 bg-slate-100/90 p-0.5 rounded-lg border border-slate-200/80">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrency(c.code)}
                      title={`Show in ${c.code}`}
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                        currency === c.code
                          ? 'bg-[#0a1c36] text-white shadow-2xs'
                          : 'text-slate-600 hover:text-[#0284C7]'
                      }`}
                    >
                      {c.symbol}
                    </button>
                  ))}
                </div>
              </div>

              {/* Original Strikethrough + Prominent Christmas Price + Savings Tag */}
              <div className="flex items-baseline flex-wrap gap-x-2.5 gap-y-1">
                <span className="text-sm sm:text-base font-semibold text-slate-400 line-through">
                  {formatPrice(christmasOffer.originalTotal)}
                </span>
                <span className="text-3xl font-extrabold text-slate-900 font-sans tracking-tight">
                  {formatPrice(christmasOffer.christmasTotal)}
                </span>
                <span className="text-xs text-slate-600 font-bold">
                  {pkg.partyType === 'solo' ? t('packages.perPerson') : t('packages.total')}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200/90">
                  YOU SAVE {formatPrice(christmasOffer.savingsAmount)}
                </span>
              </div>

              {/* Duo & Trio Per-Person Calculation */}
              {pkg.partyType !== 'solo' && (
                <div className="mt-1 text-xs font-semibold text-emerald-700">
                  {tr(
                    `Per person: ${christmasOffer.isApproxPerPerson ? 'Approximately ' : ''}${formatPrice(christmasOffer.perPersonAmount)}`,
                    `Na osobę: ${christmasOffer.isApproxPerPerson ? 'ok. ' : ''}${formatPrice(christmasOffer.perPersonAmount)}`,
                    `Par personne : ${christmasOffer.isApproxPerPerson ? 'environ ' : ''}${formatPrice(christmasOffer.perPersonAmount)}`,
                    `Por persona: ${christmasOffer.isApproxPerPerson ? 'aprox. ' : ''}${formatPrice(christmasOffer.perPersonAmount)}`
                  )}
                </div>
              )}

              {/* Seasonal Deadline & Clinical Disclaimer */}
              <div className="mt-2.5 rounded-lg border border-amber-200/80 bg-[#fcfaf2] px-3 py-2 text-[11px] leading-snug">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-extrabold uppercase tracking-wider text-[#854d0e]">
                    CHRISTMAS OFFER
                  </span>
                  <span className="text-amber-300">·</span>
                  <span className="font-semibold text-slate-800">
                    {CHRISTMAS_BOOKING_DEADLINE}
                  </span>
                </div>
                <p className="mt-1 font-medium text-slate-700">
                  {CHRISTMAS_OFFER_PERIOD_RULE}
                </p>
                <p className="mt-1 text-slate-500">
                  {CHRISTMAS_CLINICAL_DISCLAIMER}
                </p>
              </div>
            </div>

            {/* Highlight Banner */}
            {loc.upgradeNote ? (
              <div className="mt-3.5 p-3 rounded-xl bg-gradient-to-r from-sky-50 via-sky-50/80 to-white border border-sky-200/90 flex items-start gap-2.5 text-xs shadow-2xs">
                <Sparkles className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <div className="leading-snug">
                  <span className="font-bold text-[#0284C7] block text-[11px] uppercase tracking-wider mb-0.5">
                    {tr('★ All-Inclusive Full Package', '★ Pełny Pakiet All-Inclusive', '★ Forfait Tout-Inclus', '★ Paquete Todo Incluido')}
                  </span>
                  <span className="font-semibold text-slate-800">
                    {loc.upgradeNote}
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-3.5 p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-start gap-2.5 text-xs">
                <Sparkles className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <div className="leading-snug">
                  <span className="font-bold text-slate-700 block text-[11px] uppercase tracking-wider mb-0.5">
                    {tr('Flexible Treatment-Only Option', 'Elastyczna Opcja Samego Zabiegu', 'Option Soins Uniquement Flexible', 'Opción Flexible Solo Tratamiento')}
                  </span>
                  <span className="text-slate-600">
                    {tr(
                      `Ideal if you already have accommodation in Marrakech—or choose the Full Package for ${stayLabel}.`,
                      `Idealne, jeśli masz już nocleg w Marrakeszu — albo wybierz Pełny Pakiet (${stayLabel}).`,
                      `Idéal si vous avez déjà votre hébergement — ou choisissez le Forfait Complet (${stayLabel}).`,
                      `Ideal si ya tienes alojamiento en Marrakech — o elige el Paquete Completo (${stayLabel}).`
                    )}
                  </span>
                </div>
              </div>
            )}

            {/* Accommodation & Transfers Box */}
            {isStay ? (
              <div className="mt-3.5 p-3 rounded-xl text-xs space-y-1 bg-sky-50/50 text-slate-700 border border-sky-100/60">
                <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <Hotel className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>{loc.stayName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <Car className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>{loc.rideName}</span>
                </div>
              </div>
            ) : (
              <div className="mt-3.5 p-3 rounded-xl text-xs space-y-1 bg-slate-50 text-slate-600 border border-slate-200/70">
                <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <Hotel className="w-3.5 h-3.5 text-slate-400" />
                  <span>{tr('Self-Arranged Marrakech Stay', 'Własne Zakwaterowanie w Marrakeszu', 'Hébergement Organisé par Vos Soins', 'Alojamiento por Tu Cuenta')}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <Car className="w-3.5 h-3.5 text-slate-400" />
                  <span>{tr('Own accommodation & local clinic transfers', 'Własny hotel i dojazdy lokalne', 'Votre logement & trajets locaux', 'Tu propio alojamiento y traslados')}</span>
                </div>
              </div>
            )}

            {/* Feature List */}
            <ul className="mt-4 space-y-2 text-xs text-slate-600">
              {loc.perks.map((perk, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>{perk}</span>
                </li>
              ))}
              {!isStay && (
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>
                    {formatPrice(0)} {tr('upfront deposit required for your tailored quote', 'zaliczki wstępnej za indywidualną wycenę', 'd’acompte requis pour votre devis', 'de depósito inicial para tu presupuesto')}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Christmas WhatsApp CTA with Watercolor Gift Box */}
        <div className="px-4 sm:px-6 pb-5 pt-2 bg-gradient-to-t from-[#faf7ef] to-white border-t border-slate-100 space-y-2.5">
          <div className="relative pt-1">
            <img
              src="/images/christmas/gift_watercolored.png"
              alt="Christmas gift box"
              className="pointer-events-none select-none absolute -left-1.5 -bottom-1.5 w-10 sm:w-12 h-auto object-contain z-20 drop-shadow-[0_4px_8px_rgba(0,0,0,0.28)]"
            />
            <a
              href={getWhatsAppUrl(
                `Hello, I would like the Christmas Offer for the ${pkg.name} (${formatPrice(christmasOffer.christmasTotal)}, visit between 23 Dec 2026 – 31 Jan 2027, ${pkg.duration}) at Dent House Marrakech.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden w-full py-3 pl-10 sm:pl-14 pr-4 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#071830] via-[#102b4f] to-[#081a34] hover:from-[#0b2345] hover:via-[#153766] hover:to-[#0b2345] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0 fill-white/15" />
              <span>{t('packages.getQuoteWa')}</span>
            </a>
          </div>
          <Link
            to={`/consultation?treatment=${encodeURIComponent(treatmentParam)}&party=${pkg.partyType}&package=${encodeURIComponent(pkg.name)}`}
            className="block text-center text-[11px] font-semibold text-slate-600 hover:text-[#0284C7] transition-colors"
          >
            {t('packages.requestOnline')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border transition-all flex flex-col justify-between p-6 ${
        isStay
          ? seasonal.packages.showHolidayHighlight
            ? 'border-sky-300 bg-white shadow-sm hover:shadow-md ring-1 ring-amber-300/60'
            : 'border-sky-200 bg-white shadow-xs hover:shadow-md ring-1 ring-sky-100'
          : 'border-slate-200 bg-white shadow-xs hover:shadow-md'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                isStay ? 'text-[#0284C7] bg-sky-50' : 'text-slate-600 bg-slate-100'
              }`}
            >
              {loc.badge}
            </span>
            {isStay && seasonal.packages.showHolidayHighlight && seasonal.packages.holidayTag && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200/80">
                ★ {seasonal.packages.holidayTag}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            {pkg.partyType === 'solo'
              ? tr('1 Person', '1 Osoba', '1 Personne', '1 Persona')
              : pkg.partyType === 'duo'
              ? tr('2 People', '2 Osoby', '2 Personnes', '2 Personas')
              : tr('3 People', '3 Osoby', '3 Personnes', '3 Personas')}
          </span>
        </div>

        <h3 className="text-xl font-serif font-bold text-slate-900 mt-3">
          {loc.name}
        </h3>
        {loc.subtitle && (
          <p className="text-xs text-slate-500 font-medium mt-1">
            {loc.subtitle}
          </p>
        )}

        {/* Price Display + Quick Currency Selector */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t('packages.startingFrom')}
            </span>
            <div className="inline-flex items-center gap-1 bg-slate-100/90 p-0.5 rounded-lg border border-slate-200/80">
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code)}
                  title={`Show in ${c.code}`}
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                    currency === c.code
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-[#0284C7]'
                  }`}
                >
                  {c.symbol}
                </button>
              ))}
            </div>
          </div>
          {pkg.partyType === 'solo' ? (
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-slate-900 font-sans">
                  {formatFromMap(pkg.totalPrices)}
                </span>
                <span className="text-xs text-slate-500 font-medium">{t('packages.perPerson')}</span>
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">
                {tr(
                  'Guide for up to 20 teeth · Exact quote after photo review',
                  'Cena orientacyjna do 20 zębów · Dokładna wycena po zdjęciach',
                  'Tarif indicatif jusqu’à 20 dents · Devis exact après photos',
                  'Precio orientativo hasta 20 dientes · Presupuesto tras fotos'
                )}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-sans">
                  {formatFromMap(pkg.totalPrices)}
                </span>
                <span className="text-xs text-slate-600 font-bold">{t('packages.total')}</span>
                <span className="text-slate-300">·</span>
                <span className="text-xs font-semibold text-emerald-700">
                  {formatFromMap(pkg.perPersonPrices)} / {t('packages.perPerson')}
                </span>
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">
                {tr(
                  `Total for ${pkg.partyType === 'duo' ? '2' : '3'} patients (up to 20 teeth each)`,
                  `Łącznie dla ${pkg.partyType === 'duo' ? '2' : '3'} osób (do 20 zębów każda)`,
                  `Total pour ${pkg.partyType === 'duo' ? '2' : '3'} patients (jusqu’à 20 dents chacun)`,
                  `Total para ${pkg.partyType === 'duo' ? '2' : '3'} pacientes (hasta 20 dientes c/u)`
                )}
              </div>
            </div>
          )}
        </div>

        {/* Highlight Banner (Balanced across Standard & Full) */}
        {loc.upgradeNote ? (
          <div className="mt-3.5 p-3 rounded-xl bg-gradient-to-r from-sky-50 via-sky-50/80 to-white border border-sky-200/90 flex items-start gap-2.5 text-xs shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
            <div className="leading-snug">
              <span className="font-bold text-[#0284C7] block text-[11px] uppercase tracking-wider mb-0.5">
                {tr('★ All-Inclusive Full Package', '★ Pełny Pakiet All-Inclusive', '★ Forfait Tout-Inclus', '★ Paquete Todo Incluido')}
              </span>
              <span className="font-semibold text-slate-800">
                {loc.upgradeNote}
              </span>
              {seasonal.packages.showHolidayHighlight && seasonal.packages.holidayBonusText && (
                <span className="block mt-1 text-[11px] font-medium text-amber-800">
                  {seasonal.packages.holidayBonusText}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-3.5 p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-start gap-2.5 text-xs">
            <Sparkles className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <div className="leading-snug">
              <span className="font-bold text-slate-700 block text-[11px] uppercase tracking-wider mb-0.5">
                {tr('Flexible Treatment-Only Option', 'Elastyczna Opcja Samego Zabiegu', 'Option Soins Uniquement Flexible', 'Opción Flexible Solo Tratamiento')}
              </span>
              <span className="text-slate-600">
                {tr(
                  `Ideal if you already have accommodation in Marrakech—or choose the Full Package for ${stayLabel}.`,
                  `Idealne, jeśli masz już nocleg w Marrakeszu — albo wybierz Pełny Pakiet (${stayLabel}).`,
                  `Idéal si vous avez déjà votre hébergement — ou choisissez le Forfait Complet (${stayLabel}).`,
                  `Ideal si ya tienes alojamiento en Marrakech — o elige el Paquete Completo (${stayLabel}).`
                )}
              </span>
            </div>
          </div>
        )}

        {/* Accommodation & Transfers Box */}
        {isStay ? (
          <div className="mt-4 p-3 rounded-xl text-xs space-y-1 bg-sky-50/50 text-slate-700 border border-sky-100/60">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <Hotel className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{loc.stayName}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
              <Car className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{loc.rideName}</span>
            </div>
          </div>
        ) : (
          <div className="mt-4 p-3 rounded-xl text-xs space-y-1 bg-slate-50 text-slate-600 border border-slate-200/70">
            <div className="flex items-center gap-1.5 font-semibold text-slate-700">
              <Hotel className="w-3.5 h-3.5 text-slate-400" />
              <span>{tr('Self-Arranged Marrakech Stay', 'Własne Zakwaterowanie w Marrakeszu', 'Hébergement Organisé par Vos Soins', 'Alojamiento por Tu Cuenta')}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
              <Car className="w-3.5 h-3.5 text-slate-400" />
              <span>{tr('Own accommodation & local clinic transfers', 'Własny hotel i dojazdy lokalne', 'Votre logement & trajets locaux', 'Tu propio alojamiento y traslados')}</span>
            </div>
          </div>
        )}

        {/* Feature List */}
        <ul className="mt-4 space-y-2 text-xs text-slate-600">
          {loc.perks.map((perk, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
              <span>{perk}</span>
            </li>
          ))}
          {!isStay && (
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
              <span>
                {formatPrice(0)} {tr('upfront deposit required for your tailored quote', 'zaliczki wstępnej za indywidualną wycenę', 'd’acompte requis pour votre devis', 'de depósito inicial para tu presupuesto')}
              </span>
            </li>
          )}
        </ul>
      </div>

      {/* Booking Action */}
      <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
        <a
          href={getWhatsAppUrl(`Hello, I would like a tailored quote for the ${pkg.name} (${pkg.duration}) at Dent House Marrakech.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs ${
            isStay ? 'bg-[#0284C7] hover:bg-[#0369A1]' : 'bg-slate-900 hover:bg-slate-800'
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
          <span>{t('packages.getQuoteWa')}</span>
        </a>
        <Link
          to={`/consultation?treatment=${encodeURIComponent(treatmentParam)}&party=${pkg.partyType}&package=${encodeURIComponent(pkg.name)}`}
          className="block text-center text-[11px] font-semibold text-slate-500 hover:text-[#0284C7] transition-colors"
        >
          {t('packages.requestOnline')}
        </Link>
      </div>
    </div>
  );
};
