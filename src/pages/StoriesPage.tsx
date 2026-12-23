import React from 'react';
import { getWhatsAppUrl, CLINIC_WHATSAPP_DISPLAY } from '../data/dentHouseData';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ProtectedImage } from '../components/ProtectedImage';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import {
  SeasonalEditionPill,
  SeasonalEditorialCallout,
} from '../components/seasonal/SeasonalSubtleAccent';
import { MessageCircle, ArrowRight, SlidersHorizontal } from 'lucide-react';

interface StoriesPageProps {
  onOpenConsultation: () => void;
}

export const StoriesPage: React.FC<StoriesPageProps> = () => {
  const { t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';

  const beforeAfterCases = [
    {
      beforeImage: '/images/results/ba1-before.webp',
      afterImage: '/images/results/ba1-after.webp',
      beforeAlt: 'Patient teeth before full-arch smile contouring in Marrakech',
      afterAlt: 'Balanced Smile Contouring before and after transformation at Dent House Marrakech',
      width: 1024,
      height: 576,
      badge: tr('Before & After', 'Przed i Po', 'Avant & Après', 'Antes y Después'),
      title: tr(
        'Balanced Smile Contouring',
        'Spójny Kontur i Odcień',
        'Contour Uniforme & Éclat',
        'Contorno Uniforme y Tono Claro'
      ),
      desc: tr(
        'Full upper and lower aesthetic restoration bringing uniform bright shade, crisp incisal edges, and balanced lateral proportions.',
        'Pełna odbudowa estetyczna obu łuków zapewniająca jednolity jasny odcień i zrównoważone proporcje.',
        'Restauration esthétique complète des deux arcades offrant une teinte lumineuse uniforme et des bords harmonieux.',
        'Restauración estética completa superior e inferior con tono uniforme y proporciones equilibradas.'
      ),
      waMessage:
        'Hello, I saw your Balanced Smile Contouring before/after case on the website and would like a free assessment for my smile.',
    },
    {
      beforeImage: '/images/results/ba2-before.webp',
      afterImage: '/images/results/ba2-after.webp',
      beforeAlt: 'Patient smile before cosmetic gap closure and symmetry restoration in Marrakech',
      afterAlt: 'Bright Natural Symmetry before and after transformation at Dent House Marrakech',
      width: 1024,
      height: 576,
      badge: tr('Before & After', 'Przed i Po', 'Avant & Après', 'Antes y Después'),
      title: tr(
        'Bright Natural Symmetry',
        'Naturalna Symetria Uśmiechu',
        'Symétrie & Éclat Naturel',
        'Simetría y Luminosidad Natural'
      ),
      desc: tr(
        'Symmetrical arch reconstruction harmonizing lateral spacing, balanced tooth height, and luminous natural enamel polish.',
        'Symetryczna odbudowa łuku zamykająca lukę i wyrównująca linię uśmiechu z naturalnym połyskiem szkliwa.',
        'Reconstruction symétrique harmonisant l’espace latéral, la hauteur des dents et l’éclat naturel de l’émail.',
        'Reconstrucción simétrica que armoniza el espacio lateral, la altura dental y el brillo natural del esmalte.'
      ),
      waMessage:
        'Hello, I saw your Bright Natural Symmetry before/after case on the website and would like a free assessment for my smile.',
    },
  ];

  const clinicalResultsGallery = [
    {
      title: tr('Full-Arch Shade Harmony', 'Harmonia Łuku Zębowego', 'Harmonie Complète des Arcades', 'Armonía Total de Arcadas'),
      subtitle: tr('Upper & lower contour balance', 'Symetria i spójny kontur obu łuków', 'Équilibre des contours haut & bas', 'Equilibrio superior e inferior'),
      image: '/images/results/after-new-1.webp',
      alt: 'Full-arch cosmetic smile result at Dent House Marrakech',
    },
    {
      title: tr('Luminous Lip-Frame Aesthetics', 'Zbalansowana Linia Uśmiechu', 'Sourire Lumineux & Proportions', 'Línea de Sonrisa Equilibrada'),
      subtitle: tr('Facial harmony & soft translucency', 'Harmonia z rysami twarzy i przezierność', 'Harmonie faciale & translucidité douce', 'Armonía facial y translucidez suave'),
      image: '/images/results/after-new-3.webp',
      alt: 'Luminous cosmetic smile makeover at Dent House Marrakech',
    },
    {
      title: tr('Refined Tooth Proportions', 'Dopracowane Proporcje i Odcień', 'Proportions Affinées & Teinte Naturelle', 'Proporción y Tono Refinados'),
      subtitle: tr('Natural micro-texture & alignment', 'Naturalna mikrotekstura i wyrównanie', 'Micro-texture naturelle & alignement', 'Microtextura natural y alineación'),
      image: '/images/results/after-new-4.webp',
      alt: 'Refined smile proportions result at Dent House Marrakech',
    },
    {
      title: tr('Complete Bite & Surface Finish', 'Pełna Estetyka Łuku i Połysk', 'Finition Haute Brillance & Alignement', 'Acabado Brillante y Alineación'),
      subtitle: tr('Bilateral arch symmetry & high polish', 'Symetria boczna i wykończenie na wysoki połysk', 'Symétrie bilatérale & poli brillant', 'Simetría bilateral y pulido brillante'),
      image: '/images/results/after-new-5.webp',
      alt: 'Bilateral full-arch polished smile result at Dent House Marrakech',
    },
  ];
  return (
    <div className="pt-6">
      <SEOHead routePath="/stories" />

      {/* Header */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center max-w-4xl ${
          isChristmas ? 'rounded-b-3xl bg-gradient-to-b from-[#fbf7ec]/85 to-white' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2 mb-1">
          <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
            {t('stories.eyebrow')}
          </span>
          {isChristmas && <SeasonalEditionPill />}
        </div>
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
                {tr('Patient Before & After', 'Efekty Przed i Po Pacjentów', 'Avant / Après Patients', 'Antes y Después de Pacientes')}
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-full font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{tr('Drag slider left/right to reveal full smile', 'Przesuń suwak, aby zobaczyć efekt końcowy', 'Glissez le curseur pour révéler le sourire', 'Desliza para revelar la sonrisa completa')}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {beforeAfterCases.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="p-4 sm:p-5 pb-0">
                  <BeforeAfterSlider
                    beforeImage={item.beforeImage}
                    afterImage={item.afterImage}
                    beforeAlt={item.beforeAlt}
                    afterAlt={item.afterAlt}
                    width={item.width}
                    height={item.height}
                    badge={item.badge}
                    aspectRatio="aspect-[16/9]"
                  />

                  <div className="pt-5 pb-2">
                    <h3 className="text-xl font-serif font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 pt-3">
                  <a
                    href={getWhatsAppUrl(item.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#0284C7] hover:bg-[#0369A1] text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                    <span>{tr('Request Similar Case Assessment', 'Zamów Ocenę Podobnego Przypadku', 'Demander une Évaluation Similaire', 'Solicitar Valoración Similar')}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Completed Smile Results Gallery */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
              {tr('CLINICAL RESULTS GALLERY', 'GALERIA EFEKTÓW KLINICZNYCH', 'GALERIE DE RÉSULTATS CLINIQUES', 'GALERÍA DE RESULTADOS CLÍNICOS')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
              {tr('Completed Smile Transformations', 'Ukończone Metamorfozy Uśmiechu', 'Transformations de Sourire Réalisées', 'Transformaciones de Sonrisa Completadas')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {clinicalResultsGallery.map((item, idx) => (
              <div
                key={idx}
                className={`group rounded-2xl border bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${
                  isChristmas ? 'border-[#e5dec9]' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="aspect-[16/15] w-full overflow-hidden bg-slate-100">
                    <ProtectedImage
                      src={item.image}
                      alt={item.alt}
                      width={932}
                      height={878}
                      showWatermark={false}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-serif font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Authentic Patient Reviews & Feed */}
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

        {/* Seasonal Holiday Invitation above Bottom Assessment Banner (Christmas Mode only) */}
        {isChristmas && (
          <SeasonalEditorialCallout
            showGift={true}
            title={tr(
              'New Year, New Smile in Marrakech',
              'Nowy Rok, Nowy Uśmiech w Marrakeszu',
              'Nouvelle Année, Nouveau Sourire à Marrakech',
              'Año Nuevo, Nueva Sonrisa en Marrakech'
            )}
            description={tr(
              'Visiting Marrakech between 23 Dec 2026 and 31 Jan 2027? Seasonal Christmas savings are open when both booking and clinic treatment take place within this period.',
              'Planujesz pobyt w Marrakeszu między 23 gru 2026 a 31 sty 2027? Skorzystaj ze świątecznych rabatów przy rezerwacji i wizycie w tym terminie.',
              'Vous venez à Marrakech entre le 23 déc. 2026 et le 31 janv. 2027 ? Nos avantages de Noël s’appliquent si la réservation et les soins ont lieu durant cette période.',
              '¿Viajas a Marrakech entre el 23 dic 2026 y el 31 ene 2027? Aprovecha los precios navideños realizando tu reserva y visita dentro de estas fechas.'
            )}
            ctaLabel={tr('See Christmas Packages', 'Zobacz Pakiety Świąteczne', 'Voir les Forfaits Noël', 'Ver Paquetes Navidad')}
          />
        )}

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
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all cursor-pointer shadow-md text-xs sm:text-sm ${
                isChristmas
                  ? 'bg-[#0a1c36] hover:bg-[#132f54] border border-amber-300/35'
                  : 'bg-[#0284C7] hover:bg-[#0369A1]'
              }`}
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
