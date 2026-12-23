import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Car, Sparkles, ShieldCheck, MapPin, MessageCircle, ArrowRight, CheckCircle2, Clock, UserCheck, Stethoscope, Award } from 'lucide-react';
import { getWhatsAppUrl } from '../data/dentHouseData';
import { SEOHead } from '../components/SEOHead';
import { ProtectedImage } from '../components/ProtectedImage';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import {
  SeasonalEditionPill,
  SeasonalEditorialCallout,
} from '../components/seasonal/SeasonalSubtleAccent';

interface JourneyPageProps {
  onOpenConsultation: () => void;
}

export const JourneyPage: React.FC<JourneyPageProps> = () => {
  const { t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';
  const journeySteps = [
    {
      step: '01',
      title: tr('Arrival & VIP Airport Transfer', 'Przylot i Transfer VIP z Lotniska', 'Arrivée & Transfert VIP Aéroport', 'Llegada y Traslado VIP Aeropuerto'),
      subtitle: tr('Day 1: Welcome to Marrakech', 'Dzień 1: Witamy w Marrakeszu', 'Jour 1 : Bienvenue à Marrakech', 'Día 1: Bienvenido a Marrakech'),
      desc: tr(
        'Your private chauffeur meets you at Marrakech Airport (RAK) terminal exit and drives you directly to your central city accommodation.',
        'Prywatny kierowca odbiera Cię z lotniska Marrakesz Menara (RAK) i zawozi bezpośrednio do apartamentu w centrum.',
        'Votre chauffeur privé vous accueille à la sortie du terminal (RAK) et vous conduit à votre résidence centrale.',
        'Nuestro chófer privado te recoge en la terminal de Marrakech (RAK) y te lleva directo a tu alojamiento.'
      ),
      icon: Car,
      tag: tr('Chauffeur Included', 'Szofer w Cenie', 'Chauffeur Inclus', 'Chófer Incluido'),
    },
    {
      step: '02',
      title: tr('Smile Design & Treatment', 'Projekt Uśmiechu i Zabieg', 'Design du Sourire & Soins', 'Diseño de Sonrisa y Tratamiento'),
      subtitle: tr('2 Nights (Bonding) or 4 Nights (E.max)', '2 Noce (Bonding) lub 4 Noce (E.max)', '2 Nuits (Bonding) ou 4 Nuits (E.max)', '2 Noches (Bonding) o 4 Noches (E.max)'),
      desc: tr(
        'Bespoke smile design, customized shade matching, and precision crafting. No endless appointments or unnecessary delays.',
        'Indywidualne projektowanie uśmiechu, dobór odcienia i precyzyjne wykonanie bez zbędnych opóźnień.',
        'Design sur mesure, teinte personnalisée et réalisation de précision sans attente inutile.',
        'Diseño de sonrisa a medida, ajuste de tono y ejecución precisa sin esperas innecesarias.'
      ),
      icon: Sparkles,
      tag: tr('2 or 4 Nights Luxury Stay', 'Pobyt 2 lub 4 Noce', 'Séjour Luxe 2 ou 4 Nuits', 'Estancia 2 o 4 Noches'),
    },
    {
      step: '03',
      title: tr('Smile Reveal & Safe Return', 'Finał i Bezpieczny Powrót', 'Révélation & Retour Serein', 'Resultado Final y Regreso Seguro'),
      subtitle: tr('Final Day: Departure', 'Ostatni Dzień: Powrót', 'Dernier Jour : Départ', 'Último Día: Regreso'),
      desc: tr(
        'Final bite check, high-gloss diamond polish, official clinical records handover, and private chauffeur transfer back to the airport.',
        'Końcowa kontrola zwarcia, polerowanie diamentowe, przekazanie dokumentacji i prywatny transfer na lotnisko.',
        'Vérification occlusale finale, polissage diamant, remise du dossier clinique et transfert privé vers l’aéroport.',
        'Ajuste final, pulido con diamante, entrega del historial clínico y traslado privado al aeropuerto.'
      ),
      icon: Plane,
      tag: tr('Aftercare & Guarantee', 'Opieka i Gwarancja', 'Suivi & Garantie', 'Cuidado y Garantía'),
    },
  ];

  const clinicStrengths = [
    {
      title: tr('Bespoke Smile Design & Shade Matching', 'Projekt Uśmiechu i Odcienia', 'Design & Teinte Sur Mesure', 'Diseño y Tono a Medida'),
      desc: tr(
        'Tailored smile planning and natural shade selection matched carefully to your facial symmetry and goals.',
        'Dopasowanie kształtu i naturalnego odcienia do symetrii Twojej twarzy.',
        'Planification et choix de teinte adaptés à la symétrie de votre visage.',
        'Planificación de sonrisa y tono adaptados a tus rasgos faciales.'
      ),
    },
    {
      title: tr('High-Grade Aesthetic Materials', 'Materiały Najwyższej Jakości', 'Matériaux Esthétiques Premium', 'Materiales Estéticos de Élite'),
      desc: tr(
        'Handcrafted E.max porcelain veneers and high-grade aesthetic composite resin chosen for durability and natural finish.',
        'Ręcznie robiona ceramika E.max oraz najwyższej klasy żywice kompozytowe.',
        'Facettes porcelaine E.max artisanales et résines composites haut de gamme.',
        'Carillas artesanales E.max y resina estética seleccionada por su durabilidad.'
      ),
    },
    {
      title: tr('Modern Clinical Suite', 'Nowoczesna Klinika', 'Clinique Moderne Équipée', 'Clínica Moderna'),
      desc: tr(
        'Modern, sterile clinical suite equipped with advanced dental technology, designed for patient comfort.',
        'Nowoczesne, sterylne gabinety zaprojektowane z myślą o komforcie pacjenta.',
        'Salles de soins stériles et modernes pensées pour votre confort.',
        'Gabinetes modernos y estériles diseñados para tu total comodidad.'
      ),
    },
    {
      title: tr('Dedicated International Team', 'Zespół Międzynarodowy', 'Équipe Dédiée Multilingue', 'Equipo Internacional Dedicado'),
      desc: tr(
        'Fluent English and French speaking dental specialists dedicated to your individual case.',
        'Zespół specjalistów biegle posługujący się językiem angielskim i francuskim.',
        'Spécialistes dentaires francophones et anglophones dédiés à votre séjour.',
        'Especialistas multilingües dedicados personalmente a tu caso.'
      ),
    },
  ];

  const realPhotos = [
    {
      src: '/images/cabinet/chauffeur.webp',
      width: 2048,
      height: 1143,
      title: 'VIP Mercedes Chauffeur Transfer',
      subtitle: 'Private airport meet & greet and direct clinic transfers in our Mercedes fleet',
      tag: 'Mercedes VIP Van',
    },
    {
      src: '/images/cabinet/docteur_patient.png',
      width: 886,
      height: 1600,
      title: 'Gentle, Comfortable Treatment',
      subtitle: 'Precision cosmetic care and gentle chairside treatment by our experienced team of aesthetic dentists',
      tag: 'Chairside Care',
      focalPoint: { x: 0.5, y: 0.45 },
    },
    {
      src: '/images/cabinet/cabinet.webp',
      width: 1500,
      height: 2000,
      title: 'High-Tech Treatment Operatory',
      subtitle: 'Surgically sterile environment with ergonomic dental suites and ambient lighting',
      tag: 'Clinical Excellence',
      focalPoint: { x: 0.5, y: 0.44 },
    },
    {
      src: '/images/cabinet/staying.webp',
      width: 2048,
      height: 1143,
      title: 'Central Marrakech Accommodation',
      subtitle: 'Curated premium stays in central Marrakech for optimal rest between visits',
      tag: 'Central Stay',
    },
  ];

  return (
    <div className="pt-6">
      <SEOHead routePath="/journey" />

      {/* Header */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center max-w-4xl ${
          isChristmas ? 'rounded-b-3xl bg-gradient-to-b from-[#fbf7ec]/85 to-white' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2 mb-1">
          <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
            {t('journey.eyebrow')}
          </span>
          {isChristmas && <SeasonalEditionPill />}
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 mt-1.5 tracking-tight">
          {t('journey.title')}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          {tr(
            'Everything coordinated around your flight arrival: VIP airport meet & greet, central Marrakech stays, and minimally invasive care by our team of doctors.',
            'Wszystko dopasowane do Twojego lotu: powitanie VIP na lotnisku, pobyt w centrum Marrakeszu oraz delikatne leczenie pod opieką naszego zespołu lekarzy.',
            'Tout est orchestré autour de votre vol : accueil VIP à l’aéroport, résidence centrale et soins doux par notre équipe de docteurs.',
            'Todo coordinado con tu vuelo: recogida VIP en el aeropuerto, estancia céntrica y tratamientos con nuestro equipo médico.'
          )}
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-14">
        {/* 1. Simple 3-Step Journey */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              {tr('How Your Trip Unfolds in 3 Simple Steps', 'Twój Wyjazd w 3 Prostych Krokach', 'Votre Séjour en 3 Étapes Simples', 'Tu Viaje en 3 Sencillos Pasos')}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {tr('Zero stress. Your dedicated chauffeur and clinical team handle every detail.', 'Zero stresu — nasz kierowca i zespół medyczny dbają o każdy szczegół.', 'Zéro stress. Votre chauffeur et notre équipe gèrent chaque détail.', 'Cero estrés. Nuestro chófer y equipo médico gestionan cada detalle.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journeySteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl bg-white border shadow-xs flex flex-col justify-between relative overflow-hidden ${
                    isChristmas ? 'border-[#e3d2ab]' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-2xl font-serif font-extrabold ${
                        isChristmas ? 'text-[#b68f3c]/70' : 'text-[#0284C7]/30'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isChristmas
                          ? 'bg-[#f8ecc4] text-[#4a3208] border border-[#d6b970]/60'
                          : 'bg-sky-50 text-[#0284C7]'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#0284C7] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                    <div className="text-xs font-semibold text-[#0284C7] mt-0.5">{item.subtitle}</div>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {isChristmas && (
            <div className="mt-6">
              <SeasonalEditorialCallout
                compact={true}
                title={tr(
                  'Winter Sun & Holiday Hospitality in Marrakech',
                  'Zimowe Słońce i Świąteczna Gościnność w Marrakeszu',
                  'Soleil d’Hiver & Hospitalité de Noël à Marrakech',
                  'Sol de Invierno y Hospitalidad Navideña en Marrakech'
                )}
                description={tr(
                  'Escape bleak winter weather with private Mercedes airport transfers and calm central Marrakech suites — holiday seasonal package savings apply to visits completed between 23 Dec 2026 and 31 Jan 2027.',
                  'Ucieknij przed zimą dzięki prywatnym transferom Mercedesem i komfortowym apartamentom w centrum Marrakeszu — świąteczne rabaty dotyczą wizyt między 23 gru 2026 a 31 sty 2027.',
                  'Échappez à l’hiver grâce à nos transferts privés en Mercedes et nos résidences calmes en centre-ville — les offres de Noël s’appliquent aux visites du 23 déc. 2026 au 31 janv. 2027.',
                  'Escapa del frío invierno con traslados privados en Mercedes y alojamientos tranquilos — los descuentos navideños aplican a visitas del 23 dic 2026 al 31 ene 2027.'
                )}
                ctaLabel={tr('Explore Christmas Packages', 'Zobacz Pakiety Świąteczne', 'Voir les Forfaits Noël', 'Ver Paquetes Navidad')}
              />
            </div>
          )}
        </div>

        {/* 2. Meet Our Team Section - Alternating Experience Showcase */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-widest font-sans">
              {tr('THE PEOPLE BEHIND YOUR SMILE', 'LUDZIE STOJĄCY ZA TWOIM UŚMIECHEM', 'L’ÉQUIPE DERRIÈRE VOTRE SOURIRE', 'EL EQUIPO DETRÁS DE TU SONRISA')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 mt-1.5 tracking-tight">
              {tr('Meet Our Team', 'Poznaj Nasz Zespół', 'Rencontrez Notre Équipe', 'Conoce a Nuestro Equipo')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              {tr(
                'From the moment you touch down in Marrakech, our dedicated transport team, expert cosmetic dentists, and multilingual coordinators look after every single detail of your journey.',
                'Od momentu lądowania w Marrakeszu nasz kierowca, stomatolodzy estetyczni oraz koordynatorzy dbają o każdy detal Twojej wizyty.',
                'Dès votre atterrissage à Marrakech, notre chauffeur VIP, nos dentistes esthétiques et coordinateurs s’occupent de tout.',
                'Desde que aterrizas en Marrakech, nuestro chófer, odontólogos y coordinadores cuidan cada detalle de tu visita.'
              )}
            </p>
          </div>

          <div className="space-y-8">
            {/* ROW 1: Text Left, Image Right - VIP Airport Transport & Black Van */}
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Text Left */}
              <div className="flex-1 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold uppercase tracking-wider">
                  <Car className="w-3.5 h-3.5" />
                  <span>Private Airport Chauffeur & Transfers</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-snug">
                  VIP Airport Meet & Greet in Our Black Van
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Your journey starts the second you step out of Marrakech Menara Airport (RAK). Your dedicated private chauffeur, Aymane, greets you directly at the terminal exit holding a personalized name board and assists with all luggage.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Travel in total comfort in our executive black VIP van with air conditioning, chilled water, and Wi-Fi. All roundtrip transfers between the airport, your central hotel, and the clinic are fully coordinated and included in every stay package.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Airport Terminal Meet & Greet</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Executive Black Mercedes Fleet</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>All Clinic Transfers Included</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Zero Local Navigation Stress</span>
                  </div>
                </div>
              </div>

              {/* Image Right */}
              <div className="w-full lg:w-1/2 shrink-0">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-4/3 sm:aspect-16/10 group">
                  <ProtectedImage
                    src="/images/cabinet/chauffeur.webp"
                    alt="Private Chauffeur with Black VIP Van at Marrakech Airport"
                    width={2048}
                    height={1143}
                    className="group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    blurOnFocusLoss={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none z-10" />
                  <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between text-white text-xs pointer-events-none">
                    <span className="font-semibold bg-slate-950/60 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      Marrakech Menara Airport (RAK)
                    </span>
                    <span className="text-[11px] font-bold text-sky-300 bg-slate-950/60 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      Executive Black Van
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ROW 2: Image Left, Text Right - The Clinic & Cosmetic Dentist */}
            <div className="p-6 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
              {/* Text Right */}
              <div className="flex-1 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-[#0284C7] text-xs font-bold uppercase tracking-wider">
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Cosmetic Dentists & Advanced Clinic</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-snug">
                  Master Cosmetic Dentists & Precision Digital Suites
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {tr(
                    'Our team of cosmetic dental surgeons specializes in minimally invasive smile transformations tailored to your unique facial features and natural tooth anatomy.',
                    'Nasz zespół lekarzy stomatologii estetycznej specjalizuje się w minimalnie inwazyjnych metamorfozach uśmiechu dopasowanych do anatomii Twoich zębów i twarzy.',
                    'Notre équipe de chirurgiens-dentistes esthétiques est spécialisée dans les transformations douces adaptées à vos traits et à l’anatomie de vos dents.',
                    'Nuestro equipo de doctores en odontología estética se especializa en transformaciones mínimamente invasivas adaptadas a tus rasgos faciales.'
                  )}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {tr(
                    'Inside our modern operatory, we use bespoke smile design and shade matching to map your bite and proportions with precision. Experience gentle, comfortable treatment and high-grade aesthetic materials.',
                    'W naszym nowoczesnym gabinecie projektujemy uśmiech i dobieramy odcień z wysoką precyzją, zapewniając delikatne, komfortowe leczenie i najwyższej jakości materiały.',
                    'Dans nos salles de soins modernes, nous concevons votre sourire avec précision tout en garantissant un traitement doux et confortable.',
                    'En nuestras modernas clínicas diseñamos tu sonrisa con precisión, ofreciendo un tratamiento suave, cómodo y con materiales estéticos de alta calidad.'
                  )}
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Specialist Cosmetic Dentists</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Bespoke Smile Design</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Gentle, Comfortable Treatment</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Natural Micro-Shade Layering</span>
                  </div>
                </div>
              </div>

              {/* Image Left */}
              <div className="w-full lg:w-1/2 shrink-0">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-4/3 sm:aspect-16/10 group">
                  <ProtectedImage
                    src="/images/cabinet/docteur_patient.png"
                    alt="Cosmetic dentist performing gentle, comfortable chairside treatment at Dent House Marrakech"
                    width={886}
                    height={1600}
                    focalPoint={{ x: 0.5, y: 0.45 }}
                    className="group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    blurOnFocusLoss={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none z-10" />
                  <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between text-white text-xs pointer-events-none">
                    <span className="font-semibold bg-slate-950/60 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      Gentle, Comfortable Treatment
                    </span>
                    <span className="text-[11px] font-bold text-sky-300 bg-slate-950/60 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      Cosmetic Dental Team
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ROW 3: Text Left, Image Right - The Reception with Official Logo */}
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Text Left */}
              <div className="flex-1 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold uppercase tracking-wider">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Welcome & International Concierge</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-snug">
                  Warm Patient Reception & Multilingual Coordination
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Step into our modern, tranquil clinic in the heart of Marrakech. Our welcoming patient lounge is designed to give you a relaxing, stress-free setting from your initial consultation through your final smile reveal.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our international coordinators speak fluent English and French, staying by your side to answer questions, guide your treatment steps, and coordinate aftercare guarantees. We treat every visitor with authentic Moroccan hospitality.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Fluent English & French Team</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Personal Care Coordinator</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Relaxing Patient Lounge</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Modern & Relaxing Setting</span>
                  </div>
                </div>
              </div>

              {/* Image Right - Reception with Logo */}
              <div className="w-full lg:w-1/2 shrink-0">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-4/3 sm:aspect-16/10 group">
                  <ProtectedImage
                    src="/images/cabinet/reception_denthouse.png"
                    alt="Dent House Marrakech Clinic Reception with Official 3D Logo"
                    width={1086}
                    height={1448}
                    focalPoint={{ x: 0.5, y: 0.35 }}
                    className="group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    blurOnFocusLoss={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none z-10" />
                  <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between text-white text-xs pointer-events-none">
                    <span className="font-semibold bg-slate-950/60 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      Dent House Marrakech Reception
                    </span>
                    <span className="text-[11px] font-bold text-sky-300 bg-slate-950/60 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      Official Clinic
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Real Behind-the-Scenes Photo Gallery (Mercedes Van, Clinic, Consultation) */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
              CLINIC &amp; TRANSFERS
            </span>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mt-1">
              {tr('Clinic & Transfer Photos', 'Zdjęcia Kliniki i Transferów VIP', 'Photos Clinique & Transferts', 'Fotos de la Clínica y Traslados')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Inside look at our Mercedes VIP fleet, digital consult rooms, and treatment operatories.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {realPhotos.map((photo, i) => (
              <div
                key={i}
                className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-slate-100 relative">
                  <ProtectedImage
                    src={photo.src}
                    alt={`${photo.title} — Dent House Marrakech cosmetic dentistry`}
                    width={photo.width}
                    height={photo.height}
                    focalPoint={'focalPoint' in photo ? photo.focalPoint : undefined}
                    className="group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    blurOnFocusLoss={true}
                  />
                  <div className="absolute top-2.5 right-2.5 z-20 bg-slate-950/70 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md pointer-events-none">
                    {photo.tag}
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {photo.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. The Clinic & Technology Strengths */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Photo */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-md aspect-4/3 bg-slate-200 relative group">
              <ProtectedImage
                src="/images/cabinet/cabinet.webp"
                alt="Dent House Marrakech Modern Clinic Suite on Bd. Allal Al Fassi"
                width={1500}
                height={2000}
                focalPoint={{ x: 0.5, y: 0.44 }}
                showWatermark={true}
                className="group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                decoding="async"
                blurOnFocusLoss={true}
              />
              <div className="absolute bottom-3 left-3 right-3 z-20 bg-slate-950/80 backdrop-blur-xs text-white p-2.5 rounded-xl text-xs flex items-center justify-between pointer-events-none">
                <span className="font-semibold">Modern Clinical Suite</span>
                <span className="text-sky-300 font-bold">Marrakech</span>
              </div>
            </div>

            {/* 4 Clean Strengths */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
                  CLINICAL EXCELLENCE
                </span>
                <h2 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                  World-Class Standards & Digital Care
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  We combine European digital dental technology with genuine Moroccan hospitality.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {clinicStrengths.map((s, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    <h4 className="text-xs font-bold text-slate-900">{s.title}</h4>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4B. Clinical Team & Standards (E-E-A-T Authority) */}
        <section className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200/70">
                <Award className="w-3.5 h-3.5" />
                <span>Verified Clinical Governance &amp; E-E-A-T Standards</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                {tr('Our Team of Doctors & Clinical Standards in Marrakech', 'Nasz Zespół Lekarzy i Standardy Kliniczne w Marrakeszu', 'Notre Équipe Médicale & Standards Cliniques à Marrakech', 'Nuestro Equipo Médico y Estándares Clínicos en Marrakech')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {tr(
                  'Your care is delivered by our team of licensed cosmetic dental surgeons registered with the Ordre National des Médecins Dentistes du Maroc at Dent House. Every smile makeover follows conservative principles that protect healthy tooth structure and deliver a natural result. Before you travel, we confirm the dentist assigned to your treatment.',
                  'Twoim leczeniem zajmuje się nasz zespół licencjonowanych lekarzy stomatologii estetycznej zarejestrowanych w Ordre National des Médecins Dentistes du Maroc w klinice Dent House. Każda metamorfoza uśmiechu opiera się na zasadach ochrony zdrowej struktury zęba. Przed podróżą potwierdzamy lekarza prowadzącego Twój zabieg.',
                  'Vos soins sont assurés par notre équipe de chirurgiens-dentistes esthétiques diplômés, inscrits à l’Ordre National des Médecins Dentistes du Maroc chez Dent House. Chaque soin respecte la structure saine de vos dents pour un rendu naturel. Avant votre voyage, nous vous confirmons le praticien qui vous prendra en charge.',
                  'Tu tratamiento está a cargo de nuestro equipo de odontólogos estéticos colegiados en la Ordre National des Médecins Dentistes du Maroc en Dent House. Cada diseño de sonrisa protege la estructura dental sana para lograr un resultado natural. Antes de viajar, te confirmamos qué doctor realizará tu tratamiento.'
                )}
              </p>
            </div>
            <div className="shrink-0 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-1.5 w-full sm:w-auto sm:min-w-[240px]">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <MapPin className="w-4 h-4 text-[#0284C7] shrink-0" />
                <span>Clinic Address</span>
              </div>
              <p className="text-slate-600">Bd. Allal Al Fassi, Marrakech, Morocco</p>
              <p className="text-[11px] text-emerald-700 font-semibold pt-1">
                15 mins from Marrakech Menara Airport (RAK)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Strict International Hygiene</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Strict international hygiene and clinical standards, individually sealed sterile instruments opened chairside, and rigorous cross-infection control protocols.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-xs uppercase tracking-wider">
                <Stethoscope className="w-4 h-4" />
                <span>Premium Aesthetic Materials</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Exclusively <strong>handcrafted E.max porcelain veneers</strong>, <strong>high-grade aesthetic composite resin</strong>, and <strong>bespoke smile design &amp; shade matching</strong>.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-xs uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>{tr('Enamel Preservation Approach', 'Ochrona Zdrowego Szkliwa', 'Préservation de l’Émail Sain', 'Preservación del Esmalte Sano')}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {tr(
                  'We protect healthy enamel: direct bonding needs no enamel drilling, and E.max veneers use minimal preparation.',
                  'Chronimy zdrowe szkliwo: bonding bezpośredni nie wymaga wiercenia, a licówki E.max wykorzystują minimalną preparację.',
                  'Nous préservons l’émail sain : le composite bonding ne nécessite aucun fraisage et les facettes E.max recourent à une préparation minimale.',
                  'Protegemos el esmalte sano: el composite bonding no requiere taladrado y las carillas E.max utilizan preparación mínima.'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* 5. Flight & Travel Assistance (Crisp Banner) */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-sky-400 text-xs font-bold uppercase">
              <Plane className="w-4 h-4" />
              <span>Easy Worldwide Connections to Marrakech</span>
            </div>
            <h3 className="text-xl font-serif font-bold">
              {t('journey.flightsTitle')}
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              {t('journey.flightsDesc')}
            </p>
          </div>

          <a
            href={getWhatsAppUrl("Hello, I would like to check available appointment dates and travel advice for Marrakech.")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#0284C7] hover:bg-[#0369A1] text-white flex items-center gap-2 shadow-xs transition-all whitespace-nowrap cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>{tr('Check Travel Dates on WhatsApp', 'Sprawdź Terminy na WhatsApp', 'Vérifier les Dates sur WhatsApp', 'Consultar Fechas en WhatsApp')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
