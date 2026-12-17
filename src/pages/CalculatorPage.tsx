import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PlanCalculator } from '../components/PlanCalculator';
import { SEOHead } from '../components/SEOHead';
import { BONDING_PACKAGES, EMAX_PACKAGES } from '../data/dentHouseData';
import { useCurrency } from '../contexts/CurrencyContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Calendar, Users, Car, ArrowRight } from 'lucide-react';

interface CalculatorPageProps {
  onOpenConsultationWithPlan: (plan: any) => void;
  activeTreatmentId: string;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onOpenConsultationWithPlan,
  activeTreatmentId,
}) => {
  const [searchParams] = useSearchParams();
  const queryTreatment = searchParams.get('treatment');
  const initialTreatment =
    queryTreatment === 'bonding' || queryTreatment === 'veneers'
      ? queryTreatment
      : activeTreatmentId;

  const { t, tr } = useLanguage();
  const { formatFromMap } = useCurrency();

  return (
    <div className="pt-6">
      <SEOHead routePath="/calculator" />

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
            {t('calc.eyebrow')} · GBP (£) · EUR (€) · USD ($) · PLN (zł)
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 mt-2 tracking-tight">
            {tr(
              'Composite Bonding & E.max Veneers Cost Calculator',
              'Kalkulator Kosztów: Composite Bonding i Licówki E.max',
              'Calculateur de Tarifs : Composite Bonding & Facettes E.max',
              'Calculadora de Precios: Composite Bonding y Carillas E.max'
            )}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t('calc.subtitle')}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 text-[#0284C7]">
              <Calendar className="w-4 h-4" />
              {tr('2 or 4 Nights Luxury Stay (Extra nights 50% OFF)', '2 lub 4 Noce Pobytu (Dodatkowe noce -50%)', 'Séjour Luxe 2 ou 4 Nuits (Nuits suppl. -50%)', 'Estancia 2 o 4 Noches (Noches extra -50%)')}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800">
              <Users className="w-4 h-4" />
              {tr('Group Savings: Duo & Trio Packages', 'Zniżki Grupowe: Pakiety Duo i Trio', 'Économies Groupe : Forfaits Duo & Trio', 'Ahorro en Grupo: Paquetes Dúo y Trío')}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">
              <Car className="w-4 h-4 text-[#0284C7]" />
              {tr('Private Chauffeur Transfers Included', 'Prywatne Transfery z Szoferem w Cenie', 'Transferts Chauffeur Privé Inclus', 'Traslados Privados con Chófer Incluidos')}
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {tr(
              'Switch between GBP (£), EUR (€), USD ($), and PLN (zł) below. Payment is accepted in GBP, EUR, USD, PLN, or MAD.',
              'Przełączaj walutę (GBP, EUR, USD, PLN) poniżej. Płatność akceptowana w GBP, EUR, USD, PLN lub MAD.',
              'Changez de devise ci-dessous (GBP, EUR, USD, PLN). Paiement accepté en GBP, EUR, USD, PLN ou MAD.',
              'Cambia de moneda abajo (GBP, EUR, USD, PLN). Pagos aceptados en GBP, EUR, USD, PLN o MAD.'
            )}
          </p>
        </div>
      </div>

      {/* Standalone 5-Step Custom Plan Calculator */}
      <PlanCalculator
        onOpenConsultationWithPlan={onOpenConsultationWithPlan}
        initialTreatmentId={initialTreatment}
        hideHeader={true}
      />

      {/* Crawlable Package Breakdown Guide for International Patients */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-100">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          What Is Included in Solo, Duo &amp; Trio Marrakech Packages?
        </h2>
        <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Every starting estimate calculated above reflects transparent guide pricing at Dent House Marrakech with zero hidden laboratory surcharges—and your final tailored quote is confirmed free after clinical review. Whether you select{' '}
            <Link to="/treatments#composite-bonding" className="text-[#0284C7] font-semibold hover:underline">
              20-tooth Composite Bonding
            </Link>{' '}
            (starting from {formatFromMap(BONDING_PACKAGES[0].totalPrices)} treatment-only or from{' '}
            {formatFromMap(BONDING_PACKAGES[1].totalPrices)} with a 2-night central stay) or{' '}
            <Link to="/treatments#emax-veneers" className="text-[#0284C7] font-semibold hover:underline">
              E.max Veneers
            </Link>{' '}
            (starting from {formatFromMap(EMAX_PACKAGES[0].totalPrices)} for treatment only, or from{' '}
            {formatFromMap(EMAX_PACKAGES[1].totalPrices)} for the full all-inclusive package with a 4-night luxury stay &amp; VIP transfers), your clinical fee covers bespoke smile design, shade matching, and high-grade aesthetic materials.
          </p>
          <p>
            Patients travelling with a partner or friends unlock automatic group savings: our <strong>Solo packages</strong> include a private central Marrakech suite and round-trip Mercedes airport and clinic chauffeur transfers, while <strong>Duo packages (2 patients)</strong> apply an instant <strong>15% discount</strong> on treatment fees and <strong>Trio packages (3 patients)</strong> apply a <strong>20% group discount</strong> alongside shared multi-room accommodation. Flights from Europe, the UK, the USA, and international hubs are booked independently to let you pick the best fares.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0284C7] hover:underline"
          >
            <span>Compare all packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <span className="text-slate-300">·</span>
          <Link
            to="/journey"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#0284C7]"
          >
            <span>Explore your Marrakech dental journey</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
