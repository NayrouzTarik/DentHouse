import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getWhatsAppUrl, CLINIC_WHATSAPP_DISPLAY } from '../data/dentHouseData';
import { SEOHead } from '../components/SEOHead';
import { ProtectedPdfModal, type DossierId } from '../components/ProtectedPdfModal';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import { SeasonalEditionPill } from '../components/seasonal/SeasonalSubtleAccent';
import {
  ShieldCheck,
  Sparkles,
  MessageCircle,
  ArrowRight,
  Clock,
  HelpCircle,
  Microscope,
  FileText,
} from 'lucide-react';

interface TreatmentsPageProps {
  onOpenConsultation: () => void;
  onSelectTreatmentForCalculator: (treatmentId: string) => void;
}

export const TreatmentsPage: React.FC<TreatmentsPageProps> = () => {
  const { t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';
  const [openPdf, setOpenPdf] = useState<DossierId | null>(null);
  const comparisonRows = [
    {
      feature: tr('Aesthetic Material', 'Materiał Estetyczny', 'Matériau Esthétique', 'Material Estético'),
      bonding: tr(
        'High-grade aesthetic composite resin layered chairside',
        'Wysokiej klasy żywica kompozytowa nakładana warstwowo',
        'Résine composite esthétique haute qualité stratifiée au fauteuil',
        'Resina compuesta estética de alta gama estratificada en consulta'
      ),
      veneers: tr(
        'Handcrafted E.max porcelain veneers (medical-grade ceramic)',
        'Ręcznie tworzone licówki porcelanowe E.max (ceramika medyczna)',
        'Facettes en porcelaine E.max façonnées à la main (céramique médicale)',
        'Carillas artesanales de porcelana E.max (cerámica grado médico)'
      ),
    },
    {
      feature: tr('Smile Design & Planning', 'Projekt Uśmiechu', 'Design du Sourire', 'Diseño de Sonrisa'),
      bonding: tr(
        'Bespoke smile design, proportion mapping & natural shade matching',
        'Indywidualny projekt proporcji i dobór naturalnego odcienia',
        'Design du sourire sur mesure, proportions et teinte naturelle',
        'Diseño personalizado, proporciones y ajuste de tono natural'
      ),
      veneers: tr(
        'Bespoke smile design, shade matching & custom master lab crafting',
        'Projekt uśmiechu, dobór odcienia oraz mistrzowska praca laboratorium',
        'Design sur mesure, teinte naturelle et céramique de laboratoire',
        'Diseño a medida, ajuste de tono y elaboración en laboratorio maestro'
      ),
    },
    {
      feature: tr('Tooth Preparation', 'Preparacja Zębów', 'Préparation Dentaire', 'Preparación Dental'),
      bonding: tr(
        'Zero drilling of healthy natural enamel (non-invasive)',
        'Zero wiercenia i szlifowania zdrowego szkliwa (bezbolesne)',
        'Zéro fraisage de l’émail naturel sain (non invasif)',
        'Cero tallado del esmalte natural sano (no invasivo)'
      ),
      veneers: tr(
        'Conservative sub-0.3 mm enamel prep (never shaved pegs)',
        'Konserwatywna preparacja poniżej 0,3 mm (nigdy agresywne piłowanie)',
        'Préparation ultra-conservatrice < 0,3 mm (jamais de dents taillées)',
        'Preparación conservadora < 0,3 mm (nunca tallado agresivo)'
      ),
    },
    {
      feature: tr('Marrakech Stay Length', 'Czas Pobytu w Marrakeszu', 'Durée du Séjour', 'Duración de Estancia'),
      bonding: tr(
        '1 clinical visit · 2-night luxury stay (or treatment only)',
        '1 wizyta kliniczna · 2-nocny pobyt (lub sam zabieg)',
        '1 séance clinique · séjour 2 nuits (ou soins seuls)',
        '1 visita clínica · estancia de 2 noches (o solo tratamiento)'
      ),
      veneers: tr(
        '4-night luxury stay for master ceramic layering & try-in',
        '4-nocny pobyt na precyzyjną ceramikę i przymiarkę',
        'Séjour 4 nuits pour céramique artisanale & essayage',
        'Estancia de 4 noches para cerámica artesanal y prueba'
      ),
    },
    {
      feature: tr('Expected Durability', 'Trwałość Efektu', 'Durabilité Attendue', 'Durabilidad Esperada'),
      bonding: tr(
        '5–7 years (100% chairside repairable & re-polishable)',
        '5–7 lat (w 100% naprawialny i polerowany w gabinecie)',
        '5 à 7 ans (100% réparable et repolissable au fauteuil)',
        '5–7 años (100% reparable y pulible en consulta)'
      ),
      veneers: tr(
        '10–15 years (100% stain-resistant medical ceramic)',
        '10–15 lat (w 100% odporna na przebarwienia ceramika)',
        '10 à 15 ans (céramique médicale 100% résistante aux taches)',
        '10–15 años (cerámica médica 100% resistente a manchas)'
      ),
    },
    {
      feature: tr('Written Clinical Warranty', 'Pisemna Gwarancja', 'Garantie Écrite', 'Garantía Clínica'),
      bonding: tr(
        '1-year full warranty + complimentary 6-month check-up',
        'Roczna pełna gwarancja + darmowy przegląd po 6 miesiącach',
        'Garantie complète 1 an + contrôle offert à 6 mois',
        'Garantía completa de 1 año + revisión gratis a los 6 meses'
      ),
      veneers: tr(
        '5-year comprehensive ceramic replacement warranty',
        '5-letnia kompleksowa gwarancja wymiany ceramiki',
        'Garantie remplacement complète 5 ans sur la céramique',
        'Garantía integral de 5 años en cerámica'
      ),
    },
  ];

  return (
    <div className="pt-6">
      <SEOHead routePath="/treatments" />

      {/* Page Header */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center max-w-4xl ${
          isChristmas ? 'rounded-b-3xl bg-gradient-to-b from-[#fbf7ec]/85 to-white' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2 mb-1">
          <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
            {t('treatments.eyebrow')}
          </span>
          {isChristmas && <SeasonalEditionPill />}
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 mt-2 tracking-tight">
          {t('treatments.title')}
        </h1>
        <p className="mt-3 text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
          {t('treatments.subtitle')}
        </p>

        {/* Quick Section Anchor Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold">
          <a
            href="#composite-bonding"
            className="px-3.5 py-1.5 rounded-full bg-sky-50 text-[#0284C7] border border-sky-200 hover:bg-sky-100 transition-colors"
          >
            Composite Bonding
          </a>
          <a
            href="#emax-veneers"
            className="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200 transition-colors"
          >
            E.max Veneers
          </a>
          <a
            href="#comparison"
            className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors"
          >
            {tr('Bonding vs. E.max Comparison Table', 'Tabela Porównawcza: Bonding vs. E.max', 'Tableau Comparatif Bonding vs. E.max', 'Tabla Comparativa Bonding vs. E.max')}
          </a>
        </div>
      </div>

      {/* Main Treatments Cards — Both Permanently Rendered in DOM */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Composite Bonding */}
          <section
            id="composite-bonding"
            className="scroll-mt-24 rounded-2xl border-2 border-[#0284C7] bg-gradient-to-b from-sky-50/40 via-white to-white p-8 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0284C7] text-white">
                  {tr('Minimally Invasive Glow', 'Bez Inwazyjnego Szlifowania', 'Soin Ultra-Doux Sans Fraisage', 'Estética Mínimamente Invasiva')}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {isChristmas && (
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#f8ecc4] text-[#4a3208] border border-[#d6b970]/70">
                      Christmas Offer · 23 Dec – 31 Jan
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {tr('1 Visit · Direct Sculpt', '1 Wizyta · Modelowanie', '1 Séance · Sculpture Directe', '1 Visita · Esculpido Directo')}
                  </span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-4 leading-tight">
                Composite Bonding
              </h2>
              <div className="flex items-center gap-2 mt-1.5 text-xs font-semibold text-[#0284C7]">
                <Clock className="w-3.5 h-3.5" />
                <span>{tr('1 Clinical Visit · 2 Night Luxury Stay', '1 Wizyta · 2 Noce Pobytu', '1 Séance · Séjour 2 Nuits', '1 Visita · Estancia 2 Noches')}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">{tr('High-Grade Aesthetic Composite Resin', 'Wysokiej klasy kompozyt estetyczny', 'Résine composite esthétique premium', 'Resina compuesta estética de alta gama')}</span>
              </div>

              {/* Concise Explanation of Treatment */}
              <div className="mt-4 text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                <p>
                  {tr(
                    'Our cosmetic dentists hand-sculpt high-grade aesthetic composite resin directly onto your natural teeth to close gaps (diastemas), smooth chipped edges, and harmonize colour and symmetry in a single chairside session.',
                    'Nasi lekarze ręcznie nakładają wysokiej klasy kompozyt estetyczny na naturalne zęby, zamykając przerwy, wygładzając ukruszenia i wyrównując kolor oraz symetrię w trakcie jednej wizyty.',
                    'Nos dentistes esthétiques sculptent à la main une résine composite premium directement sur vos dents naturelles pour combler les écarts et harmoniser la teinte et la symétrie en une seule séance.',
                    'Nuestros odontólogos esculpen a mano resina compuesta estética directamente sobre tus dientes naturales para cerrar espacios, suavizar bordes y armonizar color y simetría en una sola visita.'
                  )}
                </p>
                <p>
                  {tr(
                    'Because there is zero drilling or shaving of healthy tooth enamel, your natural teeth remain 100% intact. Guided by bespoke smile design & shade matching, your full transformation finishes cleanly during a relaxing 2-night Marrakech stay.',
                    'Ponieważ nie ma żadnego wiercenia ani piłowania zdrowego szkliwa, Twoje naturalne zęby pozostają w 100% nienaruszone. Cała metamorfoza kończy się w trakcie spokojnego 2-nocnego pobytu w Marrakeszu.',
                    'Comme il n’y a aucun fraisage de l’émail sain, vos dents naturelles restent intactes à 100%. Guidée par notre design du sourire, votre transformation se termine lors d’un séjour détente de 2 nuits à Marrakech.',
                    'Al no existir ningún taladrado ni desgaste del esmalte sano, tus dientes naturales permanecen intactos al 100%. Toda tu transformación finaliza durante una cómoda estancia de 2 noches en Marrakech.'
                  )}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 pt-6 border-t border-slate-100 space-y-2.5">
              <button
                type="button"
                onClick={() => setOpenPdf('composite')}
                className="w-full py-2.5 px-4 rounded-xl bg-sky-50/70 hover:bg-sky-100/80 text-slate-900 border border-sky-200 transition-all flex items-center justify-between gap-3 group cursor-pointer text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <span className="text-xs font-bold truncate">
                    {tr(
                      'Clinical Material Dossier · IPS Empress® Direct',
                      'Dokumentacja Materiałowa · IPS Empress® Direct',
                      'Dossier Matériaux · IPS Empress® Direct',
                      'Dossier de Materiales · IPS Empress® Direct'
                    )}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0284C7] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>{tr('Open PDF', 'Otwórz PDF', 'Ouvrir PDF', 'Ver PDF')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/packages"
                  className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs transition-all flex items-center justify-center gap-2 ${
                    isChristmas ? 'bg-[#0a1c36] hover:bg-[#132f54]' : 'bg-[#0284C7] hover:bg-[#0369A1]'
                  }`}
                >
                  <span>{t('treatments.checkPackages')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl("Hello, I would like a free photo assessment and tailored quote for Composite Bonding at Dent House Marrakech.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:text-[#0284C7] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#0284C7]" />
                  <span>{t('treatments.askWhatsapp')}</span>
                </a>
              </div>
              <Link
                to="/consultation?treatment=Composite%20Bonding%20(Up%20to%2020%20Teeth)"
                className="block text-center text-xs font-semibold text-slate-600 hover:text-[#0284C7] transition-colors pt-1"
              >
                {t('treatments.onlineQuote')}
              </Link>
            </div>
          </section>

          {/* Card 2: E.max Veneers */}
          <section
            id="emax-veneers"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-800">
                  {tr('Top Choice Worldwide', 'Wybór Numer 1 na Świecie', 'Choix N°1 International', 'Opción Favorita Internacional')}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {isChristmas && (
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#f8ecc4] text-[#4a3208] border border-[#d6b970]/70">
                      Christmas Offer · 23 Dec – 31 Jan
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {tr('E.max Porcelain', 'Porcelana E.max', 'Porcelaine E.max', 'Porcelana E.max')}
                  </span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-4 leading-tight">
                E.max Veneers
              </h2>
              <div className="flex items-center gap-2 mt-1.5 text-xs font-semibold text-[#0284C7]">
                <Clock className="w-3.5 h-3.5" />
                <span>{tr('4 Night Luxury Stay', '4 Noce Luksusowego Pobytu', 'Séjour Luxe 4 Nuits', 'Estancia de Lujo 4 Noches')}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">{tr('Handcrafted E.max Ceramic Shields', 'Ręcznie wykonane licówki E.max', 'Facettes céramiques E.max artisanales', 'Carillas cerámicas E.max artesanales')}</span>
              </div>

              {/* Concise Explanation of Treatment */}
              <div className="mt-4 text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                <p>
                  {tr(
                    'Individually hand-layered handcrafted E.max porcelain veneers replicate the subtle incisal translucency, natural surface texture, and lifelike light reflection of healthy tooth enamel.',
                    'Indywidualnie tworzone licówki porcelanowe E.max wiernie odwzorowują naturalną przezierność brzegów siecznych, fakturę szkliwa oraz naturalne odbicie światła.',
                    'Façonnées à la main couche par couche, nos facettes en porcelaine E.max reproduisent la translucidité naturelle et la texture d’un émail sain.',
                    'Nuestras carillas de porcelana E.max elaboradas a mano replican la translucidez incisal, textura natural y brillo real de un esmalte dental sano.'
                  )}
                </p>
                <p>
                  {tr(
                    'Planned through bespoke smile design & shade matching and bonded using conservative sub-0.3 mm enamel-only preparation, E.max porcelain veneers deliver 10–15 years of strength and 100% stain resistance against coffee, tea, and red wine.',
                    'Planowane z precyzyjnym doborem koloru i mocowane przy minimalnej preparacji poniżej 0,3 mm, licówki E.max gwarantują 10–15 lat trwałości oraz 100% odporności na przebarwienia po kawie, herbacie i winie.',
                    'Conçues avec une préparation minimale inférieure à 0,3 mm, nos facettes E.max offrent 10 à 15 ans de durabilité et une résistance totale aux taches (café, thé, vin).',
                    'Diseñadas a medida con preparación mínima (< 0,3 mm), las carillas E.max ofrecen 10–15 años de resistencia y protección total frente a manchas de café, té o vino.'
                  )}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 pt-6 border-t border-slate-100 space-y-2.5">
              <button
                type="button"
                onClick={() => setOpenPdf('emax')}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 transition-all flex items-center justify-between gap-3 group cursor-pointer text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <span className="text-xs font-bold truncate">
                    {tr(
                      'Clinical Material Dossier · IPS e.max® Ceramic',
                      'Dokumentacja Materiałowa · Ceramika IPS e.max®',
                      'Dossier Matériaux · Céramique IPS e.max®',
                      'Dossier de Materiales · Cerámica IPS e.max®'
                    )}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0284C7] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>{tr('Open PDF', 'Otwórz PDF', 'Ouvrir PDF', 'Ver PDF')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/packages"
                  className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs transition-all flex items-center justify-center gap-2 ${
                    isChristmas ? 'bg-[#0a1c36] hover:bg-[#132f54]' : 'bg-slate-900 hover:bg-slate-800'
                  }`}
                >
                  <span>{t('treatments.checkPackages')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl("Hello, I would like a free photo assessment and tailored quote for E.max Veneers at Dent House Marrakech.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:text-[#0284C7] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#0284C7]" />
                  <span>{t('treatments.askWhatsapp')}</span>
                </a>
              </div>
              <Link
                to="/consultation?treatment=E.max%20Porcelain%20Veneers%20(Set%20of%2020%20Teeth)"
                className="block text-center text-xs font-semibold text-slate-600 hover:text-[#0284C7] transition-colors pt-1"
              >
                {t('treatments.onlineQuote')}
              </Link>
            </div>
          </section>
        </div>

        {/* Full Clinical Comparison Table */}
        <section id="comparison" className="scroll-mt-24 mt-14">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
              <Microscope className="w-4 h-4" />
              <span>{tr('SIDE-BY-SIDE CLINICAL SPECIFICATIONS', 'PORÓWNANIE KLINICZNE', 'SPÉCIFICATIONS CLINIQUES', 'ESPECIFICACIONES CLÍNICAS')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1.5">
              {t('treatments.compareTitle')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              {t('treatments.compareDesc')}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-4 px-5 font-semibold w-1/4">{tr('Clinical Factor', 'Kryterium Kliniczne', 'Critère Clinique', 'Criterio Clínico')}</th>
                  <th className="py-4 px-5 font-semibold text-sky-300 w-[37.5%]">
                    Composite Bonding
                  </th>
                  <th className="py-4 px-5 font-semibold text-emerald-300 w-[37.5%]">
                    E.max Veneers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                    <th scope="row" className="py-3.5 px-5 font-bold text-slate-900 align-top">
                      {row.feature}
                    </th>
                    <td className="py-3.5 px-5 text-slate-700 align-top leading-relaxed">
                      {row.bonding}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 align-top leading-relaxed">
                      {row.veneers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Contextual Internal Links Strip */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/packages"
              className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 hover:border-[#0284C7] transition-all flex items-center justify-between gap-3 group"
            >
              <div>
                <div className="text-xs font-bold text-[#0284C7] uppercase">{tr('All-Inclusive Packages', 'Pakiety All-Inclusive', 'Forfaits Tout-Inclus', 'Paquetes Todo Incluido')}</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {tr('View detailed package options', 'Zobacz szczegóły pakietów', 'Voir le détail des forfaits', 'Ver opciones de paquetes')}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0284C7] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/aftercare"
              className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 hover:border-emerald-500 transition-all flex items-center justify-between gap-3 group"
            >
              <div>
                <div className="text-xs font-bold text-emerald-700 uppercase">{tr('1-Yr & 5-Yr Guarantees', 'Gwarancja 1 rok i 5 lat', 'Garanties 1 an & 5 ans', 'Garantías 1 y 5 años')}</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {tr('Read our international warranty & aftercare', 'Przeczytaj warunki gwarancji i opieki', 'Voir notre garantie & suivi international', 'Leer garantía y cuidado posterior')}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-700 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/stories"
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-400 transition-all flex items-center justify-between gap-3 group"
            >
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase">{tr('Clinical Results', 'Efekty Kliniczne', 'Résultats Cliniques', 'Resultados Clínicos')}</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {tr('See patient before & afters', 'Zobacz metamorfozy Przed i Po', 'Voir les résultats Avant / Après', 'Ver resultados Antes y Después')}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-700 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </section>

        {/* Action Prompt: Ask questions directly to help choose */}
        <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>{tr('Not sure which treatment is best for your teeth?', 'Nie wiesz, który zabieg będzie najlepszy?', 'Vous hésitez entre les deux traitements ?', '¿No sabes qué tratamiento elegir?')}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold">
              {tr('Send us a photo on WhatsApp for a personalized recommendation.', 'Wyślij nam zdjęcie na WhatsApp, a dobierzemy indywidualny plan.', 'Envoyez-nous une photo sur WhatsApp pour un avis personnalisé.', 'Envíanos una foto por WhatsApp para recibir una recomendación personal.')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              {tr(
                'Every smile is unique. Our team of doctors will assess your enamel, alignment, and goals, then explain the best approach without any sales pressure.',
                'Każdy uśmiech jest wyjątkowy. Nasz zespół lekarzy oceni Twoje szkliwo oraz cele estetyczne i doradzi bez żadnej presji.',
                'Chaque sourire est unique. Notre équipe de docteurs évalue votre émail et vos objectifs sans aucun engagement.',
                'Cada sonrisa es única. Nuestro equipo médico valorará tu esmalte y objetivos sin ningún compromiso.'
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={getWhatsAppUrl("Hello, I would like to send photos of my teeth and ask your dentists which treatment is best for me.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-[#0284C7] hover:bg-[#0369A1] text-white flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>{tr('Send Photos on WhatsApp', 'Wyślij zdjęcia na WhatsApp', 'Envoyer Photos sur WhatsApp', 'Enviar Fotos por WhatsApp')} ({CLINIC_WHATSAPP_DISPLAY})</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/consultation"
              className="px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center gap-2 transition-all whitespace-nowrap"
            >
              <span>{tr('Request Quote Online', 'Poproś o wycenę online', 'Demander un devis en ligne', 'Solicitar presupuesto online')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Strict Protected Read-Only PDF Viewer */}
      <ProtectedPdfModal
        isOpen={openPdf !== null}
        initialDossier={openPdf ?? 'composite'}
        onClose={() => setOpenPdf(null)}
      />
    </div>
  );
};
