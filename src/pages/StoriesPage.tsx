import React from 'react';
import { getWhatsAppUrl, CLINIC_WHATSAPP_DISPLAY } from '../data/dentHouseData';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../contexts/LanguageContext';
import { CheckCircle, MessageCircle, ArrowRight, ShieldCheck, Sparkles, SlidersHorizontal } from 'lucide-react';

interface StoriesPageProps {
  onOpenConsultation: () => void;
}

export const StoriesPage: React.FC<StoriesPageProps> = () => {
  const { t, tr } = useLanguage();
  return (
    <div className="pt-6">
      <SEOHead routePath="/stories" />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center max-w-4xl">
        <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
          {t('stories.eyebrow')}
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 mt-2 tracking-tight">
          {t('stories.title')}
        </h1>
        <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
          {t('stories.subtitle')}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-16">
        {/* Section 1: Real Before & After Comparisons with Interactive Split Slider */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
                {tr('INTERACTIVE CLINICAL COMPARISONS', 'INTERAKTYWNE PORÓWNANIA KLINICZNE', 'COMPARATIFS CLINIQUES INTERACTIFS', 'COMPARATIVAS CLÍNICAS INTERACTIVAS')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
                {tr('Real Patient Before & After', 'Efekty Przed i Po Pacjentów', 'Avant / Après Réels de Patients', 'Antes y Después Reales')}
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-full font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{tr('Drag slider left/right to reveal full smile', 'Przesuń suwak, aby zobaczyć efekt końcowy', 'Glissez le curseur pour révéler le sourire', 'Desliza para revelar la sonrisa completa')}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Case 1: Composite Bonding Interactive Slider */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div className="p-4 sm:p-5 pb-0">
                <BeforeAfterSlider
                  beforeImage="/images/results/before2.webp"
                  afterImage="/images/results/after2.webp"
                  beforeAlt="Patient teeth before 20-tooth direct composite bonding in Marrakech showing diastema gap"
                  afterAlt="20-tooth direct composite bonding before and after smile makeover at Dent House Marrakech"
                  width={580}
                  height={345}
                  badge={tr('20 Composite Bondings', '20 Zębów · Bonding', '20 Facettes Composites', '20 Carillas Composite')}
                  aspectRatio="aspect-[16/9]"
                />

                <div className="pt-5 pb-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-serif font-bold text-slate-900">
                      {tr('Composite Bonding Natural Sculpt', 'Naturalne Modelowanie Composite Bonding', 'Sculpture Naturelle Composite Bonding', 'Esculpido Natural Composite Bonding')}
                    </h3>
                    <span className="text-xs font-semibold text-[#0284C7] bg-sky-50 px-2.5 py-1 rounded-md">
                      {tr('2 Night Luxury Stay', 'Pobyt 2 Noce', 'Séjour 2 Nuits', 'Estancia 2 Noches')}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {tr(
                      'Minimally invasive chairside sculpting directly over natural teeth. Closed the central diastema (gap) while preserving 100% of healthy enamel structure with natural micro-hybrid resin translucency.',
                      'Minimalnie inwazyjne modelowanie bezpośrednio na naturalnych zębach. Zamknięcie diastemy przy zachowaniu 100% zdrowego szkliwa i naturalnej przezierności.',
                      'Sculpture mini-invasive directement sur les dents naturelles. Fermeture du diastème tout en préservant 100% de l’émail sain.',
                      'Esculpido mínimamente invasivo directamente sobre dientes naturales. Cierre de diastema preservando el 100% del esmalte sano.'
                    )}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs text-slate-600">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{tr('Procedure', 'Zabieg', 'Procédure', 'Tratamiento')}</span>
                      <span className="font-semibold text-slate-800">{tr('20 Teeth Direct Resin Sculpt', '20 zębów · kompozyt bezpośredni', '20 dents · résine directe', '20 dientes · resina directa')}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{tr('Warranty & Checkup', 'Gwarancja i Kontrola', 'Garantie & Contrôle', 'Garantía y Revisión')}</span>
                      <span className="font-semibold text-emerald-700">{tr('1 Year + 6-Month Review', '1 rok + przegląd po 6 mies.', '1 an + contrôle à 6 mois', '1 año + revisión 6 meses')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-3">
                <a
                  href={getWhatsAppUrl("Hello, I saw your Composite Bonding before/after split case on the website and would like a free assessment for my smile.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#0284C7] hover:bg-[#0369A1] text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>{tr('Request Similar Case Assessment', 'Zamów Ocenę Podobnego Przypadku', 'Demander une Évaluation Similaire', 'Solicitar Valoración Similar')}</span>
                </a>
              </div>
            </div>

            {/* Case 2: Porcelain Veneers Interactive Slider */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div className="p-4 sm:p-5 pb-0">
                <BeforeAfterSlider
                  beforeImage="/images/results/before4.webp"
                  afterImage="/images/results/after4.webp"
                  beforeAlt="Patient teeth before 20 E.max porcelain veneers in Marrakech showing enamel wear and discoloration"
                  afterAlt="20-tooth handcrafted E.max porcelain veneers before and after smile makeover at Dent House Marrakech"
                  width={536}
                  height={340}
                  badge={tr('20 Porcelain Veneers', '20 Licówek Porcelanowych', '20 Facettes Porcelaine', '20 Carillas Porcelana')}
                  aspectRatio="aspect-[16/9]"
                />

                <div className="pt-5 pb-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-serif font-bold text-slate-900">
                      {tr('Porcelain Veneers Transformation', 'Metamorfoza Licówkami Porcelanowymi', 'Transformation par Facettes E.max', 'Transformación con Carillas E.max')}
                    </h3>
                    <span className="text-xs font-semibold text-[#0284C7] bg-sky-50 px-2.5 py-1 rounded-md">
                      {tr('4 Night Luxury Stay', 'Pobyt 4 Noce', 'Séjour 4 Nuits', 'Estancia 4 Noches')}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {tr(
                      'Patient presented with severe discoloration, erosion, and chipped edges. Handcrafted 20 ultra-thin lithium disilicate ceramic veneers with custom incisal translucency and natural light reflection.',
                      'Pacjent zgłosił się z silnymi przebarwieniami i starciem brzegów. Ręcznie wykonano 20 ultracienkich licówek ceramicznych E.max o naturalnej przezierności.',
                      'Le patient présentait une forte coloration et érosion. Réalisation artisanale de 20 facettes E.max ultra-fines à translucidité naturelle.',
                      'Paciente con decoloración severa y desgaste dental. Se elaboraron 20 carillas cerámicas E.max ultrafinas a mano con translucidez natural.'
                    )}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs text-slate-600">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{tr('Procedure', 'Zabieg', 'Procédure', 'Tratamiento')}</span>
                      <span className="font-semibold text-slate-800">{tr('20 Handcrafted E.max Ceramics', '20 ręcznych licówek E.max', '20 facettes céramiques E.max', '20 carillas cerámicas E.max')}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{tr('Longevity Guarantee', 'Gwarancja Trwałości', 'Garantie Durabilité', 'Garantía Durabilidad')}</span>
                      <span className="font-semibold text-emerald-700">{tr('5-Year Comprehensive', '5-letnia kompleksowa', '5 ans complète', '5 años integral')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-3">
                <a
                  href={getWhatsAppUrl("Hello, I saw your Porcelain Veneers before/after split case on the website and would like a free assessment for my smile.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>{tr('Request Similar Case Assessment', 'Zamów Ocenę Podobnego Przypadku', 'Demander une Évaluation Similaire', 'Solicitar Valoración Similar')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Authentic Patient Reviews & Feed */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
              {tr('PATIENT REVIEWS & EXPERIENCES', 'OPINIE I HISTORIE PACJENTÓW', 'AVIS & EXPÉRIENCES PATIENTS', 'OPINIONES Y EXPERIENCIAS')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
              {t('stories.reviewsTitle')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              {tr(
                'Authentic feedback and case journeys shared by patients following their cosmetic dental treatment in Marrakech.',
                'Autentyczne opinie i relacje pacjentów po leczeniu stomatologii estetycznej w Marrakeszu.',
                'Témoignages authentiques partagés par nos patients après leurs soins esthétiques à Marrakech.',
                'Comentarios auténticos compartidos por pacientes tras su tratamiento estético en Marrakech.'
              )}
            </p>
          </div>

          <GoogleReviewsSection showFilters={true} />
        </div>

        {/* Minimal WhatsApp Assessment Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white text-center max-w-4xl mx-auto shadow-xl">
          <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">
            {tr('FREE DIGITAL SMILE EVALUATION', 'BEZPŁATNA CYFROWA OCENA UŚMIECHU', 'ÉVALUATION DIGITALE GRATUITE', 'EVALUACIÓN DIGITAL GRATUITA')}
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold mt-2">
            {tr('Want to see how your teeth could look?', 'Chcesz zobaczyć, jak może wyglądać Twój uśmiech?', 'Envie de découvrir le potentiel de votre sourire ?', '¿Quieres ver cómo podría lucir tu sonrisa?')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-lg mx-auto">
            {tr(
              'Send a close-up photo of your teeth on WhatsApp. Our clinical team will assess suitability for Veneers or Composite Bonding within 2 hours.',
              'Wyślij zdjęcie zębów z bliska na WhatsApp. Nasz zespół oceni możliwości w ciągu 2 godzin.',
              'Envoyez une photo de vos dents sur WhatsApp. Notre équipe vous répond avec un avis clinique sous 2 heures.',
              'Envíanos una foto de tus dientes por WhatsApp. Nuestro equipo valorará tu caso en menos de 2 horas.'
            )}
          </p>
          <div className="mt-6">
            <a
              href={getWhatsAppUrl("Hello, I would like to request a free photo assessment for a smile transformation at Dent House Marrakech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] transition-all cursor-pointer shadow-md text-xs sm:text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>{tr('Send Photos on WhatsApp', 'Wyślij Zdjęcia na WhatsApp', 'Envoyer Photos sur WhatsApp', 'Enviar Fotos por WhatsApp')} ({CLINIC_WHATSAPP_DISPLAY})</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
