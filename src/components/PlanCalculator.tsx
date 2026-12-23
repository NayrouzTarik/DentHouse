import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TREATMENTS,
  EXTRAS_OPTIONS,
  BONDING_PACKAGES,
  EMAX_PACKAGES,
  EXTRA_NIGHT_PRICES,
  getWhatsAppUrl,
} from '../data/dentHouseData';
import { useCurrency, CURRENCIES, formatCurrencyAmount } from '../contexts/CurrencyContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import { getChristmasPackagePricing } from '../config/christmasOffers';
import { getTranslatedExtra, getTranslatedPackageSummary, trPackageText } from '../contexts/siteLocales';
import {
  Users,
  Sparkles,
  Car,
  Check,
  ArrowRight,
  MessageCircle,
  Coins,
} from 'lucide-react';

interface PlanCalculatorProps {
  onOpenConsultationWithPlan?: (planDetails: any) => void;
  initialTreatmentId?: string;
  hideHeader?: boolean;
}

export const PlanCalculator: React.FC<PlanCalculatorProps> = ({
  onOpenConsultationWithPlan,
  initialTreatmentId = 'bonding',
  hideHeader = false,
}) => {
  const [treatmentId, setTreatmentId] = useState<'bonding' | 'veneers'>(
    initialTreatmentId === 'veneers' ? 'veneers' : 'bonding'
  );
  const [partyType, setPartyType] = useState<'solo' | 'duo' | 'trio'>('solo');
  const [packageTier, setPackageTier] = useState<'standard' | 'full'>('full');
  const [extraNights, setExtraNights] = useState<number>(0);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  const { currency, setCurrency, formatPrice } = useCurrency();
  const { lang, t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';

  const partyCount = partyType === 'solo' ? 1 : partyType === 'duo' ? 2 : 3;
  const isBonding = treatmentId === 'bonding';
  const isFullPackage = packageTier === 'full';
  const tierType = isFullPackage ? 'with_stay' : 'treatment_only';

  const selectedTreatment = TREATMENTS.find((tItem) => tItem.id === treatmentId) || TREATMENTS[0];
  const packageList = isBonding ? BONDING_PACKAGES : EMAX_PACKAGES;

  const findPackage = (pType: 'solo' | 'duo' | 'trio', tier: 'treatment_only' | 'with_stay') =>
    packageList.find((p) => p.partyType === pType && p.tierType === tier) || packageList[0];

  const activeStdPkg = findPackage(partyType, 'treatment_only');
  const activeFullPkg = findPackage(partyType, 'with_stay');
  const activePkg = isFullPackage ? activeFullPkg : activeStdPkg;
  const activeChristmasOffer = isChristmas
    ? getChristmasPackagePricing(activePkg, currency)
    : null;

  const baseNights = isBonding ? 2 : 4;
  const totalNights = isFullPackage ? baseNights + extraNights : 0;

  // Exact currency-matched package prices
  const basePackageTotal = activePkg.totalPrices[currency];
  const stdPerPerson = activeStdPkg.perPersonPrices[currency];
  const fullPerPerson = activeFullPkg.perPersonPrices[currency];
  const stdTotal = activeStdPkg.totalPrices[currency];
  const fullTotal = activeFullPkg.totalPrices[currency];

  const extraNightRate = EXTRA_NIGHT_PRICES[currency];
  const extraNightsTotal = isFullPackage ? extraNights * extraNightRate : 0;

  const totalExtrasCost = selectedExtras.reduce((sum, extraId) => {
    const extra = EXTRAS_OPTIONS.find((e) => e.id === extraId);
    if (!extra) return sum;
    return sum + extra.prices[currency] * partyCount;
  }, 0);

  const grandTotal = basePackageTotal + extraNightsTotal + totalExtrasCost;
  const perPersonPrice =
    partyCount === 1 ? grandTotal : Math.ceil(grandTotal / partyCount);

  // Solo baseline comparison for group savings
  const soloEquivalentTotal = findPackage('solo', tierType).totalPrices[currency] * partyCount;
  const groupSavings = Math.max(0, soloEquivalentTotal - basePackageTotal);

  const upgradeDelta = Math.max(0, fullTotal - stdTotal);

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildWhatsAppPlanMessage = () => {
    const extrasNames = selectedExtras
      .map((id) => EXTRAS_OPTIONS.find((e) => e.id === id)?.name)
      .filter(Boolean) as string[];

    const partyText =
      partyType === 'solo'
        ? 'Solo (1 patient)'
        : partyType === 'duo'
        ? 'Duo (2 patients)'
        : 'Trio (3 patients)';

    const stayText = isFullPackage
      ? `${totalNights} Nights Luxury Stay in Marrakech + Private Airport & Clinic Chauffeur Transfers Included`
      : 'Treatment Only · Self-arranged accommodation & transport';

    return [
      'Hello Dent House Marrakech, I configured my starting smile plan on your website calculator:',
      '',
      `• Package: ${activePkg.name}`,
      `• Treatment: ${selectedTreatment.name} (Up to 20 teeth per person)`,
      `• Party Size: ${partyText}`,
      `• Inclusions: ${stayText}`,
      extrasNames.length > 0 ? `• Excursions: ${extrasNames.join(', ')}` : '',
      `• Currency: ${currency}`,
      `• Starting Guide Estimate: ${formatPrice(perPersonPrice)} / person (Est. Total: ${formatPrice(grandTotal)})`,
      '',
      'Could you please review my smile photos and send my exact tailored quote & available dates?',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleBookCurrentPlan = () => {
    const extrasNames = selectedExtras
      .map((id) => EXTRAS_OPTIONS.find((e) => e.id === id)?.name)
      .filter(Boolean) as string[];

    const summary = {
      party: partyType,
      partyCount,
      treatment: selectedTreatment.name,
      packageType: activePkg.name,
      nights: totalNights,
      currency,
      perPersonPrice,
      formattedPerPerson: formatCurrencyAmount(perPersonPrice, currency),
      grandTotal,
      formattedTotal: formatCurrencyAmount(grandTotal, currency),
      extras: extrasNames,
      warranty: selectedTreatment.warranty,
    };
    if (onOpenConsultationWithPlan) {
      onOpenConsultationWithPlan(summary);
    }
  };

  const soloTierPkg = findPackage('solo', tierType);
  const duoTierPkg = findPackage('duo', tierType);
  const trioTierPkg = findPackage('trio', tierType);

  const activeStdLoc = getTranslatedPackageSummary(lang, activeStdPkg);
  const activeFullLoc = getTranslatedPackageSummary(lang, activeFullPkg);
  const activePkgLoc = getTranslatedPackageSummary(lang, activePkg);
  const warrantyLabel = isBonding
    ? tr('1-Year Warranty', 'Roczna Gwarancja', 'Garantie 1 An', 'Garantía 1 Año')
    : tr('5-Year Comprehensive Warranty', '5-Letnia Pełna Gwarancja', 'Garantie Complète 5 Ans', 'Garantía Integral 5 Años');

  return (
    <section id="packages" className="pt-6 pb-24 lg:py-10 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Prominent Currency Bar */}
        <div className={`flex flex-col lg:flex-row ${hideHeader ? 'lg:items-center justify-between' : 'lg:items-end justify-between'} gap-4 sm:gap-6`}>
          {hideHeader ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
                {t('calc.title')}
              </span>
              <span className="w-8 h-px bg-[#0284C7]/40 hidden sm:inline-block" />
            </div>
          ) : (
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
                  {t('calc.eyebrow')}
                </span>
                <span className="w-8 h-px bg-[#0284C7]/40" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
                {t('calc.title')}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                {t('calc.subtitle')}
              </p>
            </div>
          )}

          {/* Currency Switcher */}
          <div className="bg-sky-50/80 border border-sky-200/80 rounded-2xl p-1.5 inline-flex flex-wrap items-center gap-1 sm:gap-1.5 self-start lg:self-end max-w-full shadow-2xs">
            <span className="text-xs font-bold text-slate-700 px-2 flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{tr('Currency:', 'Waluta:', 'Devise :', 'Moneda:')}</span>
            </span>
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setCurrency(c.code)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currency === c.code
                    ? 'bg-[#0284C7] text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-[#0284C7] border border-slate-200/70'
                }`}
              >
                {c.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Step Custom Plan Builder */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Steps Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Plan C Seasonal Clarity Card (Matches Steps Column Width — Only shown in Christmas Mode) */}
            {isChristmas && (
              <div className="relative rounded-2xl border border-[#d6c294] bg-gradient-to-br from-[#ede3cf]/90 via-[#f8f3e7] to-[#f3ead6] px-4 sm:px-6 pt-4 sm:pt-5 pb-5 shadow-sm overflow-hidden">
                {/* Subtle snowfall + twinkling stars */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
                  {[
                    { left: '14%', size: 2.5, duration: '11s', delay: '0s' },
                    { left: '38%', size: 3, duration: '13s', delay: '2s' },
                    { left: '66%', size: 2.5, duration: '10.5s', delay: '1.2s' },
                    { left: '84%', size: 3, duration: '12.5s', delay: '2.8s' },
                  ].map((flake, idx) => (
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
                  {[
                    { top: '16%', left: '72%', size: 8, delay: '0s' },
                    { top: '34%', left: '92%', size: 7, delay: '0.8s' },
                  ].map((star, idx) => (
                    <svg
                      key={idx}
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="dh-star-pulse absolute text-amber-400/80 drop-shadow-[0_0_4px_rgba(245,158,11,0.45)]"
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

                {/* Whisper-soft snow wave along bottom */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1200 40"
                  preserveAspectRatio="none"
                  className="pointer-events-none select-none absolute bottom-0 inset-x-0 w-full h-4 z-10 opacity-95"
                >
                  <path
                    d="M0,24 C180,8 360,32 540,18 C720,4 920,30 1080,14 C1140,8 1175,12 1200,18 L1200,40 L0,40 Z"
                    fill="#ffffff"
                  />
                </svg>

                <div className="relative z-20 flex items-end justify-between gap-3 sm:gap-5">
                  <div className="space-y-2.5 flex-1 min-w-0">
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
                        <svg viewBox="0 0 16 16" aria-hidden="true" className="w-3 h-3 shrink-0 text-[#2b5b3b]" fill="currentColor">
                          <path d="M8 1.2L4.2 6h2.1L3.2 10.2h2.4L2.8 13.5h4.4V15h1.6v-1.5h4.4l-2.8-3.3h2.4L9.7 6h2.1L8 1.2z" />
                        </svg>
                        <span className="text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.08em] leading-none whitespace-nowrap">
                          CHRISTMAS OFFER · 23 DEC – 31 JAN
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-serif font-bold text-slate-900 leading-snug">
                        {tr(
                          'Calculator estimates reflect standard year-round pricing',
                          'Kalkulator pokazuje standardowe ceny całoroczne',
                          'Le calculateur affiche les tarifs standards à l’année',
                          'La calculadora muestra tarifas estándar todo el año'
                        )}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {tr(
                          'Visiting Marrakech between 23 Dec 2026 and 31 Jan 2027? Seasonal Christmas savings apply when both booking and clinic treatment take place within this period — original prices apply after 31 January 2027.',
                          'Odwiedzasz Marrakesz między 23 gru 2026 a 31 sty 2027? Świąteczne zniżki obowiązują wyłącznie dla rezerwacji i leczenia w tym terminie — po 31 stycznia 2027 obowiązują ceny standardowe.',
                          'Vous venez à Marrakech entre le 23 déc. 2026 et le 31 janv. 2027 ? Les tarifs de Noël s’appliquent si la réservation et les soins ont lieu durant cette période — les tarifs habituels s’appliquent ensuite.',
                          '¿Visitas Marrakech entre el 23 dic 2026 y el 31 ene 2027? Los descuentos navideños aplican solo si reserva y tratamiento se realizan en esas fechas — después rige el precio habitual.'
                        )}
                      </p>
                    </div>

                    <div className="pt-0.5 flex flex-wrap items-center gap-3">
                      <Link
                        to="/packages"
                        className="relative inline-flex items-center justify-center gap-2 pl-10 pr-4 py-2.5 rounded-xl bg-gradient-to-r from-[#071830] via-[#102b4f] to-[#081a34] hover:from-[#0b2345] hover:via-[#153766] hover:to-[#0b2345] text-white text-xs font-bold shadow-md transition-all whitespace-nowrap border border-amber-300/25"
                      >
                        <img
                          src="/images/christmas/gift_watercolored.png"
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none select-none absolute -left-1.5 -bottom-1 w-9 h-auto object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.35)]"
                        />
                        <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        <span>{tr('View Christmas Offers', 'Zobacz Oferty Świąteczne', 'Voir les Offres de Noël', 'Ver Ofertas de Navidad')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Toothbrush Elf neatly framed on the right snow bank */}
                  <img
                    src="/images/christmas/elf-toothbrush.png"
                    alt="Festive dental elf with candy-cane toothbrush"
                    className="pointer-events-none select-none w-20 sm:w-28 md:w-32 h-auto -mb-3 sm:-mb-4 scale-[1.08] origin-bottom object-contain shrink-0 drop-shadow-[0_6px_10px_rgba(15,23,42,0.2)]"
                  />
                </div>
              </div>
            )}

            {/* STEP 1: Select Treatment */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {t('calc.step1')}
                  </h3>
                </div>
                <span className="text-xs text-slate-500">
                  {tr('Up to 20 teeth / person', 'Do 20 zębów / os.', 'Jusqu’à 20 dents / pers.', 'Hasta 20 dientes / pers.')}
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Composite Bonding Option */}
                <button
                  type="button"
                  onClick={() => {
                    setTreatmentId('bonding');
                    setExtraNights(0);
                  }}
                  className={`relative p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isBonding
                      ? 'border-[#0284C7] bg-sky-50/50 ring-2 ring-[#0284C7]/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-bold text-slate-900">
                        Composite Bonding
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isBonding
                            ? 'bg-[#0284C7] text-white'
                            : 'border border-slate-300 bg-white text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    </div>
                    <div className="mt-1 inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {tr('Zero Drilling · 1 Visit', 'Bez Szlifowania · 1 Wizyta', 'Sans Fraisage · 1 Visite', 'Sin Tallado · 1 Visita')}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500 leading-snug">
                      {tr('Natural resin sculpting · Approx. 2–3 hrs', 'Naturalne modelowanie żywicy · ok. 2–3 godz.', 'Sculpture résine naturelle · env. 2–3 h', 'Esculpido natural de resina · aprox. 2–3 h')}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1 text-xs">
                    <div className="flex items-baseline justify-between">
                      <span className="text-slate-500">{tr('Treatment only:', 'Sam zabieg:', 'Soins seuls :', 'Solo tratamiento:')}</span>
                      <span className="font-extrabold text-slate-900 text-sm">
                        {formatPrice(BONDING_PACKAGES[0].totalPrices[currency])}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between text-[11px]">
                      <span className="text-slate-500">{tr('Full package (2 nights + transfers):', 'Pełny pakiet (2 noce + transfery):', 'Forfait complet (2 nuits + transferts) :', 'Paquete completo (2 noches + traslados):')}</span>
                      <span className="font-bold text-[#0284C7]">
                        {formatPrice(BONDING_PACKAGES[1].totalPrices[currency])}
                      </span>
                    </div>
                  </div>
                </button>

                {/* E.max Veneers Option */}
                <button
                  type="button"
                  onClick={() => {
                    setTreatmentId('veneers');
                    setExtraNights(0);
                  }}
                  className={`relative p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    !isBonding
                      ? 'border-[#0284C7] bg-sky-50/50 ring-2 ring-[#0284C7]/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-bold text-slate-900">
                        E.max Veneers
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          !isBonding
                            ? 'bg-[#0284C7] text-white'
                            : 'border border-slate-300 bg-white text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    </div>
                    <div className="mt-1 inline-block text-[10px] font-bold text-[#0284C7] bg-sky-100 px-2 py-0.5 rounded-full">
                      {tr('5-Yr Warranty · Porcelain', '5 Lat Gwarancji · Porcelana', 'Garantie 5 Ans · Porcelaine', 'Garantía 5 Años · Porcelana')}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500 leading-snug">
                      {tr('Handcrafted ceramic shields · 10–15 yr lifespan', 'Ręczna ceramika E.max · trwałość 10–15 lat', 'Céramique artisanale · durée 10 à 15 ans', 'Cerámica artesanal · duración 10–15 años')}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1 text-xs">
                    <div className="flex items-baseline justify-between">
                      <span className="text-slate-500">{tr('Treatment only:', 'Sam zabieg:', 'Soins seuls :', 'Solo tratamiento:')}</span>
                      <span className="font-extrabold text-slate-900 text-sm">
                        {formatPrice(EMAX_PACKAGES[0].totalPrices[currency])}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between text-[11px]">
                      <span className="text-slate-500">{tr('Full package (4 nights + transfers):', 'Pełny pakiet (4 noce + transfery):', 'Forfait complet (4 nuits + transferts) :', 'Paquete completo (4 noches + traslados):')}</span>
                      <span className="font-bold text-[#0284C7]">
                        {formatPrice(EMAX_PACKAGES[1].totalPrices[currency])}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* STEP 2: Who is coming? (Party Size) */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {t('calc.step2')}
                  </h3>
                </div>
                <span className="text-xs text-slate-500 hidden sm:inline">
                  {tr('Group rates unlock lower per-person pricing', 'Pakiety grupowe obniżają cenę za osobę', 'Les tarifs groupe réduisent le prix par personne', 'Tarifas grupales reducen el precio por persona')}
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Solo */}
                <button
                  type="button"
                  onClick={() => setPartyType('solo')}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    partyType === 'solo'
                      ? 'border-[#0284C7] bg-sky-50/50 ring-2 ring-[#0284C7]/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      Solo
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                        partyType === 'solo'
                          ? 'bg-[#0284C7] text-white'
                          : 'border border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{tr('1 patient', '1 pacjent', '1 patient', '1 paciente')}</p>
                  <div className="mt-2 text-xs font-bold text-slate-800">
                    {tr('From', 'Od', 'Dès', 'Desde')} {formatPrice(soloTierPkg.perPersonPrices[currency])}{' '}
                    <span className="text-[10px] font-medium text-slate-500">
                      ({isFullPackage ? tr('Full Package', 'Pełny Pakiet', 'Forfait Complet', 'Paquete Completo') : tr('Treatment Only', 'Sam Zabieg', 'Soins Seuls', 'Solo Tratamiento')})
                    </span>
                  </div>
                </button>

                {/* Duo */}
                <button
                  type="button"
                  onClick={() => setPartyType('duo')}
                  className={`relative p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    partyType === 'duo'
                      ? 'border-[#0284C7] bg-sky-50/50 ring-2 ring-[#0284C7]/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="absolute -top-2.5 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                    {isBonding ? tr('Duo Rate', 'Cena Duo', 'Tarif Duo', 'Tarifa Dúo') : tr('15% Off', '-15% Taniej', '-15% Offert', '15% Dto.')}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#0284C7]" />
                      Duo
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                        partyType === 'duo'
                          ? 'bg-[#0284C7] text-white'
                          : 'border border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{tr('2 patients', '2 pacjentów', '2 patients', '2 pacientes')}</p>
                  <div className="mt-2 text-xs text-emerald-700 font-bold">
                    {tr('From', 'Od', 'Dès', 'Desde')} {formatPrice(duoTierPkg.perPersonPrices[currency])}/{tr('pers', 'os.', 'pers.', 'pers.')}{' '}
                    <span className="text-[10px] font-medium text-slate-500">
                      ({isFullPackage ? tr('Full', 'Pełny', 'Complet', 'Completo') : tr('Std', 'Std', 'Std', 'Est.')})
                    </span>
                  </div>
                </button>

                {/* Trio */}
                <button
                  type="button"
                  onClick={() => setPartyType('trio')}
                  className={`relative p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    partyType === 'trio'
                      ? 'border-[#0284C7] bg-sky-50/50 ring-2 ring-[#0284C7]/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="absolute -top-2.5 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                    {isBonding ? tr('Trio Rate', 'Cena Trio', 'Tarif Trio', 'Tarifa Trío') : tr('20% Off', '-20% Taniej', '-20% Offert', '20% Dto.')}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#0284C7]" />
                      Trio
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                        partyType === 'trio'
                          ? 'bg-[#0284C7] text-white'
                          : 'border border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{tr('3 patients', '3 pacjentów', '3 patients', '3 pacientes')}</p>
                  <div className="mt-2 text-xs text-emerald-700 font-bold">
                    {tr('From', 'Od', 'Dès', 'Desde')} {formatPrice(trioTierPkg.perPersonPrices[currency])}/{tr('pers', 'os.', 'pers.', 'pers.')}{' '}
                    <span className="text-[10px] font-medium text-slate-500">
                      ({isFullPackage ? tr('Full', 'Pełny', 'Complet', 'Completo') : tr('Std', 'Std', 'Std', 'Est.')})
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* STEP 3: Choose Package Tier (Stay + Private Chauffeur Included) */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {t('calc.step3')}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {tr(
                      `Treatment only or with ${baseNights}-night luxury stay & VIP chauffeur transfers`,
                      `Sam zabieg lub pełny pakiet z ${baseNights}-nocnym pobytem i transferami VIP`,
                      `Soins seuls ou forfait complet avec séjour ${baseNights} nuits & transferts VIP`,
                      `Solo tratamiento o paquete completo con estancia ${baseNights} noches y traslados VIP`
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
                {/* 1. Standard Package (Treatment Only) */}
                <button
                  type="button"
                  onClick={() => setPackageTier('standard')}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    !isFullPackage
                      ? 'border-[#0284C7] bg-sky-50/40 ring-2 ring-[#0284C7]/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                        {tr('TREATMENT ONLY · STANDARD', 'TYLKO ZABIEG · STANDARD', 'SOINS SEULS · STANDARD', 'SOLO TRATAMIENTO · ESTÁNDAR')}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          !isFullPackage
                            ? 'bg-[#0284C7] text-white'
                            : 'border border-slate-300 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    </div>

                    <h4 className="text-base font-serif font-bold text-slate-900 mt-2.5">
                      {activeStdLoc.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {activeStdLoc.subtitle}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>
                          {isBonding
                            ? tr('Composite Bonding (Up to 20 Teeth)', 'Composite Bonding (do 20 zębów)', 'Composite Bonding (jusqu’à 20 dents)', 'Composite Bonding (hasta 20 dientes)')
                            : tr('E.max Veneers (Up to 20 Teeth)', 'Licówki E.max (do 20 zębów)', 'Facettes E.max (jusqu’à 20 dents)', 'Carillas E.max (hasta 20 dientes)')}
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>{warrantyLabel}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>{tr('Self-arranged hotel & clinic transport', 'Własny hotel i dojazd do kliniki', 'Hébergement & trajets par vos soins', 'Alojamiento y traslados por tu cuenta')}</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-baseline justify-between">
                    <span className="text-xs text-slate-500">{tr('From:', 'Od:', 'Dès :', 'Desde:')}</span>
                    <div className="text-right">
                      <span className="text-lg font-bold text-slate-900">
                        {formatPrice(stdPerPerson)}
                      </span>
                      <span className="text-xs text-slate-500 font-medium"> / {t('packages.perPerson')}</span>
                      {partyCount > 1 && (
                        <div className="text-[11px] font-semibold text-slate-600">
                          {t('packages.total')}: {formatPrice(stdTotal)}
                        </div>
                      )}
                    </div>
                  </div>
                </button>

                {/* 2. Full Package (With Luxury Stay & Transfers) */}
                <button
                  type="button"
                  onClick={() => setPackageTier('full')}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between relative ${
                    isFullPackage
                      ? 'border-[#0284C7] bg-sky-50/50 ring-2 ring-[#0284C7]/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="absolute -top-2.5 left-4 bg-[#0284C7] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
                    ★ ALL-INCLUSIVE
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284C7] bg-sky-100 px-2.5 py-1 rounded-md">
                        {tr('FULL PACKAGE', 'PEŁNY PAKIET', 'FORFAIT COMPLET', 'PAQUETE COMPLETO')} · {baseNights} {tr('NIGHTS', 'NOCE', 'NUITS', 'NOCHES')}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          isFullPackage
                            ? 'bg-[#0284C7] text-white'
                            : 'border border-slate-300 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    </div>

                    <h4 className="text-base font-serif font-bold text-slate-900 mt-2.5">
                      {activeFullLoc.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {tr(
                        `${baseNights} nights luxury stay & private transfers included`,
                        `${baseNights} noce pobytu w Marrakeszu i prywatny szofer w cenie`,
                        `Séjour ${baseNights} nuits & transferts chauffeur privés inclus`,
                        `Estancia de lujo ${baseNights} noches y traslados privados incluidos`
                      )}
                    </p>

                    <div className="mt-3 p-2.5 rounded-lg bg-sky-100/70 border border-sky-200 text-xs text-[#0284C7] flex items-start gap-2">
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                      <div className="leading-tight font-medium">
                        {upgradeDelta > 0
                          ? tr(
                              `From +${formatPrice(upgradeDelta)} total vs Standard — ${baseNights}-night stay & VIP chauffeur transfers handled end-to-end.`,
                              `Od +${formatPrice(upgradeDelta)} vs Standard — ${baseNights}-nocny pobyt i transfery VIP w cenie.`,
                              `Dès +${formatPrice(upgradeDelta)} vs Standard — séjour ${baseNights} nuits & chauffeur VIP inclus.`,
                              `Desde +${formatPrice(upgradeDelta)} vs Estándar — estancia ${baseNights} noches y chófer VIP incluidos.`
                            )
                          : trPackageText(lang, '4 Nights Luxury Stay in Marrakech Included')}
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>{baseNights} {tr('Nights Luxury Stay in Marrakech', 'Noce Luksusowego Pobytu w Marrakeszu', 'Nuits Séjour Luxe à Marrakech', 'Noches de Estancia en Marrakech')}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Car className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>{tr('Airport & Clinic Chauffeur Transfers Included', 'Transfery Lotnisko–Klinika z Szoferem w Cenie', 'Chauffeur Privé Aéroport & Clinique Inclus', 'Chófer Privado Aeropuerto y Clínica Incluido')}</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-baseline justify-between">
                    <span className="text-xs text-slate-500">{tr('From:', 'Od:', 'Dès :', 'Desde:')}</span>
                    <div className="text-right">
                      <span className="text-lg font-bold text-[#0284C7]">
                        {formatPrice(fullPerPerson)}
                      </span>
                      <span className="text-xs text-slate-500 font-medium"> / {t('packages.perPerson')}</span>
                      {partyCount > 1 && (
                        <div className="text-[11px] font-semibold text-slate-600">
                          {t('packages.total')}: {formatPrice(fullTotal)}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              </div>

              {/* Extra Nights selector if Full Package is selected */}
              {isFullPackage && (
                <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-slate-800">
                      {tr('Want to extend your Marrakech stay?', 'Chcesz przedłużyć pobyt w Marrakeszu?', 'Prolonger votre séjour à Marrakech ?', '¿Quieres ampliar tu estancia en Marrakech?')}
                    </span>
                    <span className="text-slate-500">
                      {baseNights} {tr('nights included', 'noce w cenie', 'nuits incluses', 'noches incluidas')} · {tr('Extra nights 50% OFF', 'Dodatkowe noce -50%', 'Nuits suppl. -50%', 'Noches extra -50%')} ({formatPrice(extraNightRate)}/{tr('night', 'noc', 'nuit', 'noche')})
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((extra) => {
                      const active = extraNights === extra;
                      return (
                        <button
                          key={extra}
                          type="button"
                          onClick={() => setExtraNights(extra)}
                          className={`py-2 px-3 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#0284C7] bg-white ring-2 ring-[#0284C7]/15 text-slate-900 shadow-2xs'
                              : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          <div className="font-bold text-slate-900">
                            {baseNights + extra} {tr('Nights', 'Nocy', 'Nuits', 'Noches')}
                          </div>
                          <div className={`text-[11px] font-semibold ${active ? 'text-[#0284C7]' : 'text-slate-500'}`}>
                            {extra === 0 ? tr('Included', 'W cenie', 'Inclus', 'Incluido') : `+${formatPrice(extraNightRate * extra)}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* STEP 4: Tours & Excursions (Optional) */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    4
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {t('calc.step5')}
                  </h3>
                </div>
                <span className="text-xs text-slate-500">{tr('Optional', 'Opcjonalnie', 'En option', 'Opcional')}</span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {EXTRAS_OPTIONS.map((e) => {
                  const isSelected = selectedExtras.includes(e.id);
                  const extraLoc = getTranslatedExtra(lang, e);
                  return (
                    <div
                      key={e.id}
                      onClick={() => toggleExtra(e.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#0284C7] bg-sky-50/40 ring-2 ring-[#0284C7]/20'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900">
                            {extraLoc.name}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-[#0284C7] text-white'
                                : 'border border-slate-300 bg-white text-transparent'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        </div>
                        <p className="mt-1 text-[10px] text-slate-500 leading-snug">
                          {extraLoc.description}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-800">
                        {tr('From', 'Od', 'Dès', 'Desde')} +{formatPrice(e.prices[currency])} / {t('packages.perPerson')}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Summary Column (5 Cols — Dark Luxury Concierge Card) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div
              className={`rounded-2xl text-white p-5 sm:p-6 shadow-2xl border relative overflow-hidden ${
                isChristmas
                  ? 'bg-gradient-to-b from-[#091b35] via-[#0d2240] to-slate-900 border-[#d6c294]/45'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-[#0284C7]/25 rounded-full blur-3xl pointer-events-none" />
              {isChristmas && (
                <>
                  <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="dh-star-pulse pointer-events-none absolute top-4 right-28 w-2.5 h-2.5 text-amber-300/70"
                  >
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
                  </svg>
                </>
              )}

              {/* Header + Inline Currency Switch */}
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4 relative z-10">
                <div>
                  <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest block">
                    {activePkgLoc.name}
                  </span>
                  <h4 className="text-xl font-serif font-bold text-white mt-0.5">
                    {selectedTreatment.name}
                  </h4>
                </div>
                <div className="inline-flex items-center gap-0.5 bg-white/10 p-0.5 rounded-lg border border-white/15 shrink-0">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrency(c.code)}
                      title={`Switch to ${c.code}`}
                      className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                        currency === c.code
                          ? 'bg-[#0284C7] text-white shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {c.symbol}
                    </button>
                  ))}
                </div>
              </div>

              {/* Per-Person Big Price */}
              <div className="mt-4 text-center p-5 rounded-xl bg-white/5 border border-white/10 relative z-10">
                <div className="text-xs text-slate-300 font-medium">
                  {isFullPackage ? t('calc.summaryFull') : t('calc.summaryStd')}
                </div>
                <span className="mt-1 inline-block text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  {t('packages.startingFrom')}
                </span>
                <div className="mt-0.5 flex items-baseline justify-center gap-1.5">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white font-sans tracking-tight">
                    {formatPrice(perPersonPrice)}
                  </span>
                  <span className="text-xs text-slate-300 font-medium">/ {t('packages.perPerson')}</span>
                </div>
                {partyCount > 1 && (
                  <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-white font-bold">
                    <span>
                      {tr(`Group Total (${partyCount} people):`, `Łącznie dla grupy (${partyCount} os.):`, `Total groupe (${partyCount} pers.) :`, `Total grupo (${partyCount} pers.):`)} {formatPrice(grandTotal)}
                    </span>
                  </div>
                )}
                <p className="mt-2.5 text-[11px] text-slate-400">
                  {tr(
                    'Guide estimate only — exact tailored quote confirmed free within 2 hours after photo review.',
                    'Cena orientacyjna — dokładną wycenę potwierdzamy bezpłatnie w 2 godziny po obejrzeniu zdjęć.',
                    'Estimation indicative — devis exact confirmé gratuitement sous 2h après examen de vos photos.',
                    'Estimación orientativa — presupuesto exacto confirmado gratis en 2 horas tras revisar tus fotos.'
                  )}
                </p>
              </div>

              {/* Group Savings Badge (Only when Duo or Trio is chosen) */}
              {partyCount > 1 && groupSavings > 0 && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-between text-xs relative z-10">
                  <span className="font-bold text-emerald-200">
                    {tr(`Group Advantage vs ${partyCount}× Solo:`, `Oszczędność grupowa vs ${partyCount}× Solo:`, `Avantage groupe vs ${partyCount}× Solo :`, `Ahorro grupal vs ${partyCount}× Solo:`)}
                  </span>
                  <span className="font-extrabold text-emerald-300">
                    {tr('Save', 'Oszczędzasz', 'Économie', 'Ahorra')} {formatPrice(groupSavings)}
                  </span>
                </div>
              )}

              {/* Plan C Seasonal Christmas Invite Inside Summary Card (Only in Christmas Mode) */}
              {isChristmas && activeChristmasOffer && (
                <div className="mt-3.5 p-3.5 rounded-xl bg-gradient-to-r from-[#162a4b] via-[#122441] to-[#1a2b46] border border-[#d6c294]/45 text-[11px] leading-snug relative z-10 flex items-start gap-3 shadow-xs">
                  <img
                    src="/images/christmas/gift_watercolored.png"
                    alt="Christmas gift"
                    className="pointer-events-none select-none w-9 h-9 object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                  />
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-extrabold uppercase tracking-wider text-amber-300 text-[10px]">
                        ★ Christmas Visit (23 Dec – 31 Jan)
                      </span>
                      <span className="font-extrabold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-full text-[10px] shrink-0">
                        Save {formatPrice(activeChristmasOffer.savingsAmount)}
                      </span>
                    </div>
                    <p className="text-slate-200/95">
                      {tr(
                        `For clinic visits completed between 23 Dec 2026 – 31 Jan 2027, this base package is ${formatPrice(activeChristmasOffer.christmasTotal)} on `,
                        `Dla wizyt zrealizowanych między 23 gru 2026 a 31 sty 2027 ten pakiet bazowy kosztuje ${formatPrice(activeChristmasOffer.christmasTotal)} w zakładce `,
                        `Pour une visite effectuée entre le 23 déc. 2026 et le 31 janv. 2027, ce forfait de base passe à ${formatPrice(activeChristmasOffer.christmasTotal)} sur `,
                        `Para visitas realizadas entre el 23 dic 2026 y el 31 ene 2027, este paquete base es de ${formatPrice(activeChristmasOffer.christmasTotal)} en `
                      )}
                      <Link to="/packages" className="font-bold text-amber-300 hover:text-amber-200 underline">
                        Packages →
                      </Link>
                      {tr(
                        ' (regular rates above apply after 31 Jan).',
                        ' (po 31 sty obowiązują powyższe ceny standardowe).',
                        ' (après le 31 janv., les tarifs standards ci-dessus s’appliquent).',
                        ' (después del 31 ene aplican las tarifas estándar).'
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* Summary Items breakdown */}
              <div className="mt-5 space-y-2.5 text-xs text-slate-300 relative z-10">
                <div className="flex items-center justify-between">
                  <span>
                    {tr('Dental Treatment', 'Leczenie Stomatologiczne', 'Soins Dentaires', 'Tratamiento Dental')} ({partyCount}{' '}
                    {partyCount === 1 ? tr('person', 'os.', 'pers.', 'pers.') : tr('people', 'os.', 'pers.', 'pers.')}):
                  </span>
                  <span className="font-semibold text-white">
                    {formatPrice(stdTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span>
                    {isFullPackage
                      ? `${baseNights} ${tr('Nights Stay & VIP Transfers', 'Noce Pobytu i Transfery VIP', 'Nuits Séjour & Transferts VIP', 'Noches Estancia y Traslados VIP')}:`
                      : tr('Stay & Airport Transfers:', 'Pobyt i Transfery Lotniskowe:', 'Séjour & Transferts Aéroport :', 'Estancia y Traslados Aeropuerto:')}
                  </span>
                  <span className={`font-semibold ${isFullPackage ? 'text-sky-300' : 'text-slate-400'}`}>
                    {isFullPackage
                      ? `+${formatPrice(upgradeDelta)}`
                      : tr('Not included', 'Brak w pakiecie', 'Non inclus', 'No incluido')}
                  </span>
                </div>

                {isFullPackage && extraNights > 0 && (
                  <div className="flex items-center justify-between text-sky-300 font-semibold">
                    <span>{tr('Extra Stay', 'Dodatkowe noce', 'Nuits suppl.', 'Noches extra')} ({extraNights} {extraNights === 1 ? tr('night', 'noc', 'nuit', 'noche') : tr('nights', 'noce', 'nuits', 'noches')}):</span>
                    <span>+{formatPrice(extraNightsTotal)}</span>
                  </div>
                )}

                {selectedExtras.length > 0 && (
                  <div className="flex items-center justify-between">
                    <span>{tr('Selected Excursions:', 'Wybrane wycieczki:', 'Excursions choisies :', 'Excursiones elegidas:')}</span>
                    <span className="font-semibold text-white">
                      +{formatPrice(totalExtrasCost)}
                    </span>
                  </div>
                )}

                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-white font-bold">
                  <span>{tr('Estimated Total:', 'Szacowany Koszt Całkowity:', 'Total Estimé :', 'Total Estimado:')}</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              {/* Guarantee Strip */}
              <div className="mt-5 pt-4 border-t border-white/10 space-y-1.5 text-[11px] text-slate-300 relative z-10">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span className="font-semibold text-white">{tr('Warranty:', 'Gwarancja:', 'Garantie :', 'Garantía:')}</span>
                  <span>{warrantyLabel}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{formatPrice(0)} {tr('upfront deposit required for your tailored quote', 'zaliczki za przygotowanie wyceny', 'd’acompte requis pour votre devis', 'de depósito inicial para tu presupuesto')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{tr('Subject to dentist’s clinical assessment · Flights excluded', 'Wymaga oceny lekarza · Loty we własnym zakresie', 'Sous réserve d’examen clinique · Vols non inclus', 'Sujeto a valoración médica · Vuelos no incluidos')}</span>
                </div>
              </div>

              {/* Primary Action Buttons */}
              <div className="mt-6 space-y-2.5 relative z-10">
                <a
                  href={getWhatsAppUrl(buildWhatsAppPlanMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>{t('calc.sendWa')}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  to={`/consultation?treatment=${encodeURIComponent(
                    isBonding ? 'Composite Bonding (Up to 20 Teeth)' : 'E.max Porcelain Veneers (Set of 20 Teeth)'
                  )}&party=${partyType}&package=${encodeURIComponent(activePkg.name)}&estimate=${encodeURIComponent(formatPrice(perPersonPrice))}`}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>{t('calc.requestOnline')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {onOpenConsultationWithPlan && (
                  <button
                    type="button"
                    onClick={handleBookCurrentPlan}
                    className="w-full py-1 px-3 text-[11px] font-medium text-slate-400 hover:text-white transition-colors text-center cursor-pointer"
                  >
                    {tr('Preview or edit WhatsApp note first', 'Podgląd wiadomości WhatsApp', 'Aperçu ou édition du message WhatsApp', 'Ver o editar mensaje de WhatsApp')}
                  </button>
                )}

                <p className="mt-1 text-center text-[11px] text-slate-400">
                  {tr('Direct reply within 2 hours · GBP, EUR, USD, PLN, or MAD accepted', 'Odpowiedź w 2 godz. · Akceptujemy GBP, EUR, USD, PLN i MAD', 'Réponse sous 2h · GBP, EUR, USD, PLN ou MAD acceptés', 'Respuesta en 2h · Aceptamos GBP, EUR, USD, PLN y MAD')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Sticky Bottom Summary Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-4 py-3 shadow-2xl">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400 block truncate">
              {t('packages.startingFrom')} · {partyType.toUpperCase()}
            </span>
            <div className="flex items-baseline gap-1 text-white">
              <span className="text-lg font-extrabold font-sans">
                {formatPrice(perPersonPrice)}
              </span>
              <span className="text-[11px] text-slate-300">/ {t('packages.perPerson')}</span>
            </div>
          </div>
          <a
            href={getWhatsAppUrl(buildWhatsAppPlanMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>{tr('Get Exact Quote', 'Odbierz Wycenę', 'Obtenir Devis', 'Obtener Presupuesto')}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
