import React from 'react';
import { Check, X, ShieldCheck, Sparkles, MessageCircle, ArrowRight, Award, CalendarCheck, Clock, FileText } from 'lucide-react';
import { getWhatsAppUrl } from '../data/dentHouseData';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import { SeasonalEditionPill } from '../components/seasonal/SeasonalSubtleAccent';

interface AftercarePageProps {
  onOpenConsultation: () => void;
}

export const AftercarePage: React.FC<AftercarePageProps> = () => {
  const { t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';
  return (
    <div className="pt-6">
      <SEOHead routePath="/aftercare" />

      {/* Page Header */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center max-w-4xl ${
          isChristmas ? 'rounded-b-3xl bg-gradient-to-b from-[#fbf7ec]/85 to-white' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2 mb-1">
          <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
            {t('aftercare.eyebrow')}
          </span>
          {isChristmas && <SeasonalEditionPill />}
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 mt-2 tracking-tight">
          {t('aftercare.title')}
        </h1>
        <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
          {tr(
            'Complete warranty protection and our International Peace of Mind Protocol—so you know exactly how your smile is supported once you fly home.',
            'Pełna ochrona gwarancyjna oraz międzynarodowy protokół opieki — abyś dokładnie wiedział, jak wspieramy Twój uśmiech po powrocie do domu.',
            'Protection complète par garantie et Protocole Sérénité International — pour savoir exactement comment votre sourire est suivi après votre retour.',
            'Protección completa de garantía y Protocolo Internacional de Tranquilidad — para saber cómo cuidamos tu sonrisa tras volver a casa.'
          )}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-16">
        {/* INTERNATIONAL PEACE OF MIND PROTOCOL */}
        <section className="rounded-3xl bg-slate-900 text-white p-7 sm:p-10 shadow-lg border border-slate-800">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-400">
              <ShieldCheck className="w-4 h-4" />
              <span>{tr('AFTER YOU FLY HOME', 'PO POWROCIE DO DOMU', 'APRÈS VOTRE RETOUR', 'TRAS TU REGRESO A CASA')}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold mt-2">
              {t('aftercare.protocolTitle')}
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {tr(
                'The number one concern international dental tourism patients ask is: "What happens if I need a check-up or touch-up once I am back home?" Every Dent House Marrakech patient is protected by four concrete safeguards:',
                'Najczęstsze pytanie pacjentów brzmi: „Co jeśli będę potrzebować kontroli lub poprawki po powrocie?” Każdy pacjent Dent House Marrakech objęty jest czterema konkretnymi zabezpieczeniami:',
                'La question la plus fréquente de nos patients internationaux est : « Que se passe-t-il si j’ai besoin d’un contrôle après mon retour ? » Chaque patient bénéficie de quatre garanties concrètes :',
                'La duda más habitual de los pacientes internacionales es: «¿Qué pasa si necesito una revisión al volver a casa?» Cada paciente cuenta con cuatro garantías concretas:'
              )}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-sky-400 font-bold uppercase tracking-wider text-[11px]">01 · Composite</div>
              <div className="font-bold text-white text-sm">{tr('1-Year Composite Warranty', 'Roczna Gwarancja Composite', 'Garantie Composite 1 An', 'Garantía Composite 1 Año')}</div>
              <p className="text-slate-300 leading-relaxed">
                {tr(
                  'Full 12-month coverage on all high-grade aesthetic composite resin direct bonding restorations.',
                  'Pełna 12-miesięczna ochrona na wszystkie wypełnienia i licówki kompozytowe.',
                  'Couverture complète de 12 mois sur toutes nos restaurations en résine composite esthétique.',
                  'Cobertura total de 12 meses en todas las restauraciones de resina compuesta estética.'
                )}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-sky-400 font-bold uppercase tracking-wider text-[11px]">02 · {tr('Porcelain', 'Porcelana', 'Porcelaine', 'Porcelana')}</div>
              <div className="font-bold text-white text-sm">{tr('5-Year E.max Warranty', '5-Letnia Gwarancja E.max', 'Garantie E.max 5 Ans', 'Garantía E.max 5 Años')}</div>
              <p className="text-slate-300 leading-relaxed">
                {tr(
                  '5-year replacement guarantee covering handcrafted E.max porcelain veneers.',
                  '5-letnia gwarancja wymiany na ręcznie wykonywane licówki porcelanowe E.max.',
                  'Garantie de remplacement 5 ans couvrant nos facettes porcelaine E.max artisanales.',
                  'Garantía de reemplazo de 5 años para nuestras carillas artesanales de porcelana E.max.'
                )}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-emerald-400 font-bold uppercase tracking-wider text-[11px]">03 · {tr('Polish', 'Polerowanie', 'Polissage', 'Pulido')}</div>
              <div className="font-bold text-white text-sm">{tr('Free 6-Month Review', 'Darmowy Przegląd po 6 Mies.', 'Contrôle Offert à 6 Mois', 'Revisión Gratis a los 6 Meses')}</div>
              <p className="text-slate-300 leading-relaxed">
                {tr(
                  'Complimentary 6-month bite assessment and diamond-paste re-polish to keep composite gloss like day one.',
                  'Bezpłatna kontrola zwarcia i polerowanie pastą diamentową dla zachowania blasku kompozytu.',
                  'Contrôle occlusal et repolissage diamant offert après 6 mois pour préserver l’éclat initial.',
                  'Revisión oclusal y repulido con pasta de diamante gratis a los 6 meses.'
                )}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-sky-400 font-bold uppercase tracking-wider text-[11px]">04 · {tr('Direct Line', 'Bezpośredni Kontakt', 'Ligne Directe', 'Línea Directa')}</div>
              <div className="font-bold text-white text-sm">{tr('WhatsApp Clinician Support', 'Wsparcie Lekarza WhatsApp', 'Support Clinique WhatsApp', 'Soporte Clínico WhatsApp')}</div>
              <p className="text-slate-300 leading-relaxed">
                {tr(
                  'Direct 7-day WhatsApp access to our team of doctors for photo check-ins, bite questions, or priority appointments.',
                  'Bezpośredni dostęp 7 dni w tygodniu do naszego zespołu lekarzy na WhatsApp w sprawie kontroli lub wizyt.',
                  'Accès WhatsApp 7j/7 à notre équipe de docteurs pour contrôles photo et rendez-vous prioritaires.',
                  'Acceso WhatsApp los 7 días a nuestro equipo médico para seguimiento fotográfico y citas prioritarias.'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* OFFICIAL WARRANTIES SECTION (Dedicated & Front-and-Center) */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
              {tr('PEACE OF MIND GUARANTEE', 'GWARANCJA SPOKOJU', 'GARANTIE SÉRÉNITÉ', 'GARANTÍA DE TRANQUILIDAD')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
              {tr('Official Dent House Warranties', 'Oficjalne Gwarancje Dent House', 'Garanties Officielles Dent House', 'Garantías Oficiales Dent House')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              {tr(
                'Clear, written guarantees backed by international laboratory certificates and digital handover files.',
                'Przejrzyste pisemne gwarancje poparte międzynarodowymi certyfikatami laboratorium oraz dokumentacją cyfrową.',
                'Garanties écrites claires appuyées par des certificats de laboratoire et dossiers cliniques numériques.',
                'Garantías escritas claras respaldadas por certificados de laboratorio e historial digital.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* E.max 5-Year Warranty Card */}
            <div className="rounded-2xl border-2 border-[#0284C7] bg-gradient-to-b from-sky-50/60 to-white p-7 sm:p-8 shadow-md relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between pb-4 border-b border-sky-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shadow-xs">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-slate-900">
                        E.max Porcelain Veneers
                      </h3>
                      <span className="text-xs text-slate-500">{tr('Medical-Grade Ceramic Shields (4 Night Luxury Stay)', 'Ceramika Medyczna (Pobyt 4 Noce)', 'Céramique Médicale (Séjour 4 Nuits)', 'Cerámica Grado Médico (Estancia 4 Noches)')}</span>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-[#0284C7] bg-sky-100/80 px-3 py-1.5 rounded-full border border-sky-200">
                    {tr('5-Year Warranty', 'Gwarancja 5 Lat', 'Garantie 5 Ans', 'Garantía 5 Años')}
                  </span>
                </div>

                <div className="mt-6 space-y-3.5 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">{tr('5-Year Comprehensive Replacement Guarantee:', '5-Letnia Gwarancja Wymiany:', 'Garantie Remplacement Complète 5 Ans :', 'Garantía Integral de Reemplazo 5 Años:')}</strong>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tr(
                          'If an E.max ceramic veneer chips, cracks, or debonds under normal biting conditions, we replace or repair it free of charge under warranty.',
                          'Jeśli licówka E.max pęknie, odpryskuje lub odklei się przy normalnym użytkowaniu, wymieniamy lub naprawiamy ją bezpłatnie w ramach gwarancji.',
                          'Si une facette E.max s’écaille, se fissure ou se décolle en usage normal, nous la remplaçons gratuitement sous garantie.',
                          'Si una carilla E.max se fractura o despega en condiciones normales, la reemplazamos o reparamos sin coste.'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">{tr('Official Laboratory Certificate of Authenticity:', 'Certyfikat Autentyczności Laboratorium:', 'Certificat Officiel d’Authenticité Laboratoire :', 'Certificado Oficial de Autenticidad:')}</strong>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tr(
                          'You receive certified laboratory documentation confirming genuine medical-grade E.max lithium disilicate, including exact ceramic ingot codes and shade registrations.',
                          'Otrzymujesz dokumentację potwierdzającą oryginalny dwukrzemian litu E.max z dokładnymi kodami ceramiki i odcienia.',
                          'Vous recevez le certificat attestant l’authenticité E.max avec références céramiques et code teinte exact.',
                          'Recibes documentación certificada del disilicato de litio E.max original y códigos exactos de tono.'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">{tr('Expected Lifespan: 10 to 15 Years:', 'Trwałość: 10 do 15 Lat:', 'Durée de Vie Estimée : 10 à 15 Ans :', 'Vida Útil Esperada: 10 a 15 Años:')}</strong>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tr(
                          'E.max lithium disilicate has a clinically established lifespan of 10 to 15 years with proper oral hygiene and regular dental checkups. It is non-porous and highly stain-resistant against coffee, red wine, and everyday foods.',
                          'Ceramika E.max zachowuje trwałość przez 10–15 lat przy prawidłowej higienie oraz jest w pełni odporna na przebarwienia po kawie i winie.',
                          'La céramique E.max offre 10 à 15 ans de tenue avec une bonne hygiène et résiste totalement au café, thé et vin rouge.',
                          'El disilicato E.max ofrece 10 a 15 años de duración y alta resistencia frente a manchas de café o vino.'
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-sky-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{tr('Certified by Dent House Marrakech', 'Certyfikat Dent House Marrakech', 'Certifié par Dent House Marrakech', 'Certificado por Dent House Marrakech')}</span>
                <a
                  href={getWhatsAppUrl("Hello, I would like to ask about the 5-Year E.max Porcelain Veneers warranty terms.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#0284C7] hover:underline flex items-center gap-1"
                >
                  <span>{tr('Ask on WhatsApp', 'Zapytaj na WhatsApp', 'Demander sur WhatsApp', 'Consultar en WhatsApp')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Composite Bonding 1-Year Warranty & 6-Month Checkup Card */}
            <div className="rounded-2xl border-2 border-emerald-300 bg-gradient-to-b from-emerald-50/50 to-white p-7 sm:p-8 shadow-md relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between pb-4 border-b border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-xs">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-slate-900">
                        Composite Bonding
                      </h3>
                      <span className="text-xs text-slate-500">{tr('Direct Chairside Aesthetic Sculpting (2 Night Luxury Stay)', 'Modelowanie Estetyczne (Pobyt 2 Noce)', 'Sculpture Directe au Fauteuil (Séjour 2 Nuits)', 'Esculpido Estético Directo (Estancia 2 Noches)')}</span>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-200">
                    {tr('1-Year Warranty', 'Gwarancja 1 Rok', 'Garantie 1 An', 'Garantía 1 Año')}
                  </span>
                </div>

                <div className="mt-6 space-y-3.5 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">{tr('1-Year Full Coverage Guarantee:', 'Roczna Pełna Ochrona:', 'Garantie Complète 1 An :', 'Garantía Completa 1 Año:')}</strong>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tr(
                          'Covers any edge irregularities, resin adjustments, or bonding touch-ups within your first full year.',
                          'Obejmuje wszelkie drobne korekty brzegów i poprawki kompozytu w pierwszym roku.',
                          'Couvre toute retouche de bord, ajustement de résine ou réparation durant la première année.',
                          'Cubre ajustes de bordes, retoques de resina o mantenimiento durante todo el primer año.'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CalendarCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">{tr('Complimentary 6-Month Check-Up & Diamond Polish:', 'Darmowy Przegląd i Polerowanie po 6 Miesiącach:', 'Contrôle & Polissage Diamant Offert à 6 Mois :', 'Revisión y Pulido Diamante Gratis a los 6 Meses:')}</strong>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tr(
                          'Free 6-month checkup appointment to review your bite, polish the resin surface with diamond paste, and restore that day-one high gloss shine.',
                          'Bezpłatna wizyta po 6 miesiącach obejmująca kontrolę zwarcia i polerowanie pastą diamentową dla przywrócenia blasku.',
                          'Rendez-vous offert à 6 mois pour contrôler l’occlusion et polir la résine à la pâte diamant.',
                          'Cita gratuita a los 6 meses para revisar la mordida y pulir la resina con pasta de diamante.'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">{tr('100% Chairside Repairable:', 'W 100% Naprawialny w Gabinecie:', '100% Réparable au Fauteuil :', '100% Reparable en Consulta:')}</strong>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tr(
                          'Because composite is shaped directly over natural enamel with zero drilling, it can be adjusted, re-polished, or refreshed in minutes.',
                          'Ponieważ kompozyt nakładany jest bez szlifowania szkliwa, można go łatwo skorygować lub odświeżyć w kilka minut.',
                          'Façonné sans fraisage sur l’émail naturel, le composite peut être ajusté ou repoli en quelques minutes.',
                          'Al aplicarse sin tallar el esmalte natural, el composite se puede ajustar o repulir en pocos minutos.'
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{tr('Free 6-Month Check-Up Included', 'Darmowy Przegląd po 6 Mies. w Cenie', 'Contrôle 6 Mois Inclus Offert', 'Revisión 6 Meses Gratis Incluida')}</span>
                <a
                  href={getWhatsAppUrl("Hello, I would like to ask about the 1-Year Composite Bonding warranty and 6-month check-up.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  <span>{tr('Ask on WhatsApp', 'Zapytaj na WhatsApp', 'Demander sur WhatsApp', 'Consultar en WhatsApp')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* DOs and DON'Ts Section */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
              {tr('DAILY AFTERCARE GUIDELINES', 'CODZIENNA PIELĘGNACJA', 'CONSEILS D’ENTRETIEN QUOTIDIEN', 'GUÍA DE CUIDADO DIARIO')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
              {tr('Essential DOs & DON\'Ts', 'Najważniejsze Zasady Pielęgnacji', 'Les Essentiels : À Faire / À Éviter', 'Qué Hacer y Qué Evitar')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              {tr('Simple daily habits to protect your warranty, avoid coffee stains, and prevent chipping.', 'Proste nawyki chroniące gwarancję i zapobiegające przebarwieniom oraz ukruszeniom.', 'Des gestes simples au quotidien pour protéger votre garantie et éviter taches ou éclats.', 'Hábitos diarios sencillos para proteger tu garantía y evitar manchas o fracturas.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* DOs Card */}
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/30 p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-950">
                    {tr('What You MUST Do', 'Co Warto Robić', 'Ce Qu’il Faut Faire', 'Lo Que DEBES Hacer')}
                  </h3>
                  <span className="text-xs text-emerald-700">{tr('Best practices for smile preservation', 'Dobre praktyki ochrony uśmiechu', 'Bonnes pratiques de préservation', 'Buenas prácticas para tu sonrisa')}</span>
                </div>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✓</span>
                  <div>
                    <strong className="text-slate-900">{tr('The "Water Swish" Rule (Post-Coffee):', 'Płukanie Wodą po Kawie:', 'Règle du « Rinçage à l’Eau » :', 'Enjuague con Agua (Tras Café/Té):')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Whenever you drink coffee, black tea, or red wine, swish your mouth with still water immediately to flush staining tannins.',
                        'Po kawie, czarnej herbacie lub czerwonym winie przepłucz usta niegazowaną wodą, aby usunąć barwniki.',
                        'Après café, thé noir ou vin rouge, rincez immédiatement à l’eau claire pour éliminer les tanins colorants.',
                        'Tras beber café, té o vino tinto, enjuágate con agua para arrastrar los pigmentos antes de que manchen.'
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✓</span>
                  <div>
                    <strong className="text-slate-900">{tr('Use Non-Abrasive Toothpaste (RDA < 70):', 'Delikatna Pasta (RDA < 70):', 'Dentifrice Doux Non-Abrasif (RDA < 70) :', 'Pasta Dental No Abrasiva (RDA < 70):')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Use a gentle fluoride gel toothpaste and a soft-bristled toothbrush to preserve high-gloss glaze.',
                        'Używaj łagodnej pasty żelowej i miękkiej szczoteczki, aby zachować połysk ceramiki i kompozytu.',
                        'Utilisez un gel dentifrice doux fluoré et une brosse souple afin de préserver la brillance.',
                        'Usa pasta suave en gel y cepillo blando para proteger el brillo de la cerámica y el composite.'
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✓</span>
                  <div>
                    <strong className="text-slate-900">{tr('Wear a Nightguard if You Clench or Grind:', 'Szyna Nocna przy Bruksizmie:', 'Portez une Gouttière Nocturne si Besoin :', 'Usa Férula Nocturna si Apretas los Dientes:')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Nighttime clenching exerts high pressure; a custom nightguard protects both bonding and veneers.',
                        'Nocne zaciskanie zębów generuje duże siły — szyna chroni bonding i licówki przed mikropęknięciami.',
                        'Une gouttière sur mesure protège efficacement vos facettes et composites contre les tensions nocturnes.',
                        'Una férula nocturna a medida protege carillas y composite frente al apretamiento nocturno.'
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✓</span>
                  <div>
                    <strong className="text-slate-900">{tr('Attend Your Free 6-Month Check-Up:', 'Bezpłatna Kontrola po 6 Miesiącach:', 'Contrôle Offert à 6 Mois :', 'Acude a Tu Revisión Gratis a los 6 Meses:')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Composite Bonding patients receive a complimentary 6-month review and diamond paste polish at Dent House.',
                        'Pacjenci po bondingu korzystają z darmowego przeglądu i polerowania diamentowego w Dent House.',
                        'Les patients en composite bénéficient d’un contrôle et polissage diamant offert à 6 mois.',
                        'Los pacientes de bonding reciben revisión y pulido con pasta de diamante gratis a los 6 meses.'
                      )}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* DON'Ts Card */}
            <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/30 p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <X className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-rose-950">
                    {tr('What You MUST Avoid', 'Czego Unikać', 'Ce Qu’il Faut Éviter', 'Lo Que DEBES Evitar')}
                  </h3>
                  <span className="text-xs text-rose-700">{tr('Habits that risk chipping or staining', 'Nawyki grożące ukruszeniem lub przebarwieniem', 'Habitudes risquant d’abîmer ou tacher', 'Hábitos que pueden manchar o fracturar')}</span>
                </div>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✗</span>
                  <div>
                    <strong className="text-slate-900">{tr("DON'T Brush Immediately After Coffee or Acid:", 'Nie Myj Zębów Zaraz Po Kawie:', 'Ne Brossez Pas Juste Après un Acide :', 'NO Cepilles Justo Después de Café o Ácidos:')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Wait 25–30 minutes for saliva to remineralize after acidic drinks, or simply rinse with still water first.',
                        'Odczekaj 25–30 minut po kwaśnych napojach przed szczotkowaniem — wcześniej przepłucz wodą.',
                        'Attendez 25 à 30 minutes après une boisson acide ou rincez d’abord simplement à l’eau claire.',
                        'Espera 25–30 minutos tras bebidas ácidas antes de cepillarte, o enjuágate antes con agua.'
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✗</span>
                  <div>
                    <strong className="text-slate-900">{tr("DON'T Bite Hard Objects or Ice Cubes:", 'Nie Gryź Twardych Przedmiotów i Lodu:', 'Ne Mordez Pas d’Objets Durs ou Glaçons :', 'NO Muerdas Objetos Duros ni Hielo:')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Never bite directly into ice, hard nutshells, or non-food items like pens and bottle caps.',
                        'Nigdy nie rozgryzaj kostek lodu, twardych łupin orzechów ani nie otwieraj opakowań zębami.',
                        'Évitez de croquer glaçons, coquilles dures ou objets rigides (stylos, bouchons).',
                        'No muerdas hielo, cáscaras duras ni objetos como bolígrafos o tapones.'
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✗</span>
                  <div>
                    <strong className="text-slate-900">{tr("DON'T Use Harsh Whitening Powders or Charcoal:", 'Unikaj Proszków Ściernych i Węgla:', 'Évitez Poudres Abrasives & Charbon :', 'NO Uses Polvos Blanqueadores ni Carbón:')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Abrasive charcoal powders strip smooth glaze and trap future stains.',
                        'Ścierne proszki węglowe rysują gładką powierzchnię, co przyspiesza osadzanie osadu.',
                        'Les poudres au charbon abrasives rayent la surface lisse et fixent les futures taches.',
                        'Los polvos abrasivos rayan la superficie lisa y facilitan futuras manchas.'
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">✗</span>
                  <div>
                    <strong className="text-slate-900">{tr("DON'T Use Teeth as Tools:", 'Nie Używaj Zębów Jako Narzędzi:', 'N’Utilisez Pas Vos Dents Comme Outils :', 'NO Uses los Dientes Como Herramientas:')}</strong>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {tr(
                        'Avoid tearing open plastic packaging, clothes tags, or tape with your front aesthetic teeth.',
                        'Nie rozrywaj plastikowych opakowań ani metek przednimi zębami.',
                        'Évitez de déchirer emballages plastiques ou étiquettes avec vos dents de devant.',
                        'Evita abrir envases o cortar etiquetas con los dientes frontales.'
                      )}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* International Digital Handover Pack */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#0284C7]">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {tr('COMPLETE INTERNATIONAL HANDOVER PACK', 'PEŁNA CYFROWA DOKUMENTACJA', 'DOSSIER CLINIQUE INTERNATIONAL COMPLET', 'HISTORIAL CLÍNICO INTERNACIONAL COMPLETO')}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                {tr('You leave Marrakech with registered medical records.', 'Opuszczasz Marrakesz z pełną dokumentacją medyczną.', 'Vous quittez Marrakech avec votre dossier médical complet.', 'Regresas de Marrakech con tu historial médico completo.')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                {tr(
                  'Before your departure transfer, we provide you with digital clinical documentation — including shade details, bespoke treatment summary, and warranty certificates — so any dentist worldwide has your complete dental history.',
                  'Przed wylotem przekazujemy cyfrową dokumentację z kodami odcieni, opisem zabiegu i certyfikatem gwarancyjnym dla każdego stomatologa na świecie.',
                  'Avant votre départ, nous vous remettons votre dossier numérique complet (teinte, protocole, certificats de garantie) utilisable par tout dentiste dans le monde.',
                  'Antes de tu regreso te entregamos tu historial digital con códigos de tono y certificados de garantía válidos ante cualquier dentista del mundo.'
                )}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={getWhatsAppUrl("Hello, I would like to ask a question regarding your warranty and aftercare policy.")}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 py-3 px-5 rounded-xl text-xs sm:text-sm font-bold text-white transition-all shadow-xs ${
                  isChristmas ? 'bg-[#0a1c36] hover:bg-[#132f54]' : 'bg-[#0284C7] hover:bg-[#0369A1]'
                }`}
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>{tr('Ask Clinical Team on WhatsApp', 'Zapytaj Zespół na WhatsApp', 'Contacter l’Équipe sur WhatsApp', 'Consultar por WhatsApp')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
