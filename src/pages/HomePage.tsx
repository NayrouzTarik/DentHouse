import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { SEOHead } from '../components/SEOHead';
import { ProtectedImage } from '../components/ProtectedImage';
import { Check, ArrowRight, MessageCircle, Sparkles, Car, Plane } from 'lucide-react';
import { getWhatsAppUrl } from '../data/dentHouseData';
import { useLanguage } from '../contexts/LanguageContext';

interface HomePageProps {
  onOpenConsultation: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation }) => {
  const { t, tr } = useLanguage();
  const whyChooseUs = [
    {
      title: tr('Qualified Dental Professionals', 'Wykwalifikowani Lekarze Stomatolodzy', 'Chirurgiens-Dentistes Qualifiés', 'Odontólogos Especialistas Cualificados'),
      desc: tr(
        'Treatment led by Dr. Mouad and a team of registered cosmetic dentists, focused on natural, long-lasting results.',
        'Leczenie prowadzone przez dr Mouada oraz zespół zarejestrowanych stomatologów estetycznych, nastawione na naturalne i trwałe efekty.',
        'Des soins dirigés par le Dr Mouad et une équipe de dentistes esthétiques inscrits à l’Ordre, axés sur des résultats naturels et durables.',
        'Tratamientos dirigidos por el Dr. Mouad y un equipo de dentistas estéticos colegiados, centrados en resultados naturales y duraderos.'
      ),
    },
    {
      title: tr('Save up to 70% vs International Clinics', 'Oszczędź do 70% vs Kliniki w Europie i USA', 'Économisez jusqu’à 70% vs Cliniques Occidentales', 'Ahorra hasta un 70% vs Clínicas Privadas'),
      desc: tr(
        'Premium smile transformations at a fraction of comparable international private clinic prices.',
        'Metamorfozy uśmiechu klasy premium za ułamek cen w prywatnych klinikach w Europie i USA.',
        'Transformations dentaires haut de gamme à une fraction des tarifs privés internationaux.',
        'Transformaciones estéticas de primer nivel a una fracción de las tarifas privadas internacionales.'
      ),
    },
    {
      title: tr('Premium-Grade Materials', 'Certyfikowane Materiały Klasy Premium', 'Matériaux Esthétiques Haut de Gamme', 'Materiales Estéticos de Alta Gama'),
      desc: tr(
        'Carefully selected materials for beautiful, natural-looking smiles that last.',
        'Starannie dobrane materiały dla pięknego, naturalnego i trwałego uśmiechu.',
        'Matériaux sélectionnés avec soin pour des sourires naturels, harmonieux et durables.',
        'Materiales seleccionados cuidadosamente para sonrisas naturales, bonitas y duraderas.'
      ),
    },
    {
      title: tr('Seamless International Patient Experience', 'Kompleksowa Opieka Pacjenta z Zagranicy', 'Accueil Sur-Mesure pour Patients Internationaux', 'Experiencia Integral para Pacientes Internacionales'),
      desc: tr(
        'Personalised support from your first enquiry to your visit in Marrakech.',
        'Indywidualne wsparcie od pierwszego kontaktu aż po powrót z Marrakeszu.',
        'Accompagnement personnalisé dès votre première demande jusqu’à votre séjour à Marrakech.',
        'Atención personalizada desde tu primera consulta hasta tu regreso de Marrakech.'
      ),
    },
  ];

  const afterResultGallery = [
    {
      title: 'Composite Bonding',
      subtitle: tr('Natural Sculpt · 1 Visit', 'Naturalne Modelowanie · 1 Wizyta', 'Sculpture Naturelle · 1 Visite', 'Esculpido Natural · 1 Visita'),
      image: '/images/results/after2.webp',
      alt: 'Composite bonding smile makeover after result at Dent House Marrakech',
      width: 580,
      height: 345,
    },
    {
      title: 'E.max Veneers',
      subtitle: tr('Ceramic Harmony · 4 Nights', 'Harmonia Ceramiki · 4 Noce', 'Harmonie Céramique · 4 Nuits', 'Armonía Cerámica · 4 Noches'),
      image: '/images/results/after4.webp',
      alt: 'E.max porcelain veneers smile transformation at Dent House Marrakech',
      width: 536,
      height: 340,
    },
    {
      title: 'Composite Bonding',
      subtitle: tr('Zero Drilling · Gap Closure', 'Bez Szlifowania · Zamknięcie Przerw', 'Sans Fraisage · Diastème', 'Sin Tallado · Cierre de Espacios'),
      image: '/images/results/after1.webp',
      alt: '20-tooth direct composite bonding after smile makeover at Dent House Marrakech',
      width: 560,
      height: 315,
    },
    {
      title: 'E.max Porcelain',
      subtitle: tr('Natural Shade · BL2 Finish', 'Naturalny Odcień · BL2', 'Teinte Naturelle · Finition BL2', 'Tono Natural · Acabado BL2'),
      image: '/images/results/after3.webp',
      alt: 'Handcrafted E.max porcelain veneers smile makeover in Marrakech Morocco',
      width: 656,
      height: 391,
    },
  ];

  return (
    <div>
      <SEOHead routePath="/" />

      {/* 1. Hero Section */}
      <Hero
        onOpenConsultation={onOpenConsultation}
        onExplorePackages={() => { }}
      />

      {/* 2. Why Choose Us For Your Smile? (Exact user specification) */}
      <section className="py-10 sm:py-14 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
              {t('home.peaceOfMind')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1.5">
              {t('home.whyChooseTitle')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              {tr(
                'Whether you choose zero-drill direct composite bonding or handcrafted E.max porcelain veneers, our all-inclusive Marrakech dental packages and seamless international dental journey give you complete confidence from first flight to final reveal.',
                'Niezależnie od tego, czy wybierzesz nieinwazyjny bonding kompozytowy bez szlifowania, czy ręcznie wykonywane licówki porcelanowe E.max, nasze pakiety all-inclusive w Marrakeszu zapewniają pełen komfort od przylotu do efektu końcowego.',
                'Que vous choisissiez le composite bonding sans fraisage ou les facettes E.max artisanales, nos forfaits tout-inclus à Marrakech vous offrent sérénité du premier vol jusqu’au résultat final.',
                'Ya elijas composite bonding sin tallado o carillas artesanales E.max, nuestros paquetes todo incluido en Marrakech te brindan total tranquilidad desde tu vuelo hasta tu nueva sonrisa.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3.5"
              >
                <div className="w-7 h-7 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. Real Smile Transformations (4 Clean After-Result Cards -> Before/After in Smile Stories) */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
                {t('home.beforeAfterEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
                {t('home.beforeAfterTitle')}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-xl">
                {t('home.beforeAfterDesc')}
              </p>
            </div>
            <Link
              to="/stories"
              className="text-xs sm:text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] flex items-center gap-1.5 shrink-0"
            >
              <span>{t('home.seeAllStories')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {afterResultGallery.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-4/3 w-full overflow-hidden bg-slate-100">
                    <ProtectedImage
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-4 pb-2">
                    <h3 className="text-base font-serif font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2">
                  <Link
                    to="/stories"
                    className="w-full py-2 px-3 rounded-xl bg-sky-50 hover:bg-[#0284C7] text-[#0284C7] hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>{tr('See Before & After', 'Zobacz Przed i Po', 'Voir Avant & Après', 'Ver Antes y Después')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
            >
              <span>{t('home.viewStories')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3B. A Glimpse of Your Marrakech Journey */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
                {t('home.journeyEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
                {t('home.journeyTitle')}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-xl">
                {t('home.journeyDesc')}
              </p>
            </div>
            <Link
              to="/journey"
              className="text-xs sm:text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] flex items-center gap-1.5 shrink-0"
            >
              <span>{t('home.exploreJourney')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xl font-serif font-bold text-[#0284C7]/40">01</span>
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center">
                  <Car className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base font-bold text-slate-900">{t('home.j1Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('home.j1Desc')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xl font-serif font-bold text-[#0284C7]/40">02</span>
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base font-bold text-slate-900">{t('home.j2Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('home.j2Desc')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xl font-serif font-bold text-[#0284C7]/40">03</span>
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center">
                  <Plane className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base font-bold text-slate-900">{t('home.j3Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('home.j3Desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Minimal Bottom Conversion Banner */}
      <section className="py-10 sm:py-12 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <h2 className="text-xl sm:text-3xl font-serif font-bold">
            {t('home.ctaBannerTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {t('home.ctaBannerDesc')}
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl("Hello, I would like to request a free smile assessment and tailored quote at Dent House Marrakech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] transition-all cursor-pointer shadow-md text-xs sm:text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>{t('home.ctaWhatsapp')}</span>
            </a>
            <Link
              to="/consultation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-white/10 hover:bg-white/20 transition-all text-xs sm:text-sm border border-white/20"
            >
              <span>{t('home.ctaOnline')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/packages"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 transition-all text-xs sm:text-sm border border-slate-700"
            >
              <span>{t('home.ctaPackages')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
