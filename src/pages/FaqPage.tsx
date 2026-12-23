import React from 'react';
import { FaqSection } from '../components/FaqSection';
import { MapPin, Phone, MessageCircle, Clock, ShieldCheck, Mail } from 'lucide-react';
import { CLINIC_WHATSAPP_DISPLAY, getWhatsAppUrl, FAQS } from '../data/dentHouseData';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import {
  SeasonalEditionPill,
  SeasonalEditorialCallout,
} from '../components/seasonal/SeasonalSubtleAccent';

interface FaqPageProps {
  onOpenConsultation: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onOpenConsultation }) => {
  const { t, tr } = useLanguage();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';
  return (
    <div className="pt-6">
      <SEOHead routePath="/faqs" />

      {/* Page Header */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ${
          isChristmas ? 'rounded-b-3xl bg-gradient-to-b from-[#fbf7ec]/85 to-white' : ''
        }`}
      >
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
              {t('faqs.eyebrow')}
            </span>
            {isChristmas && <SeasonalEditionPill />}
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 mt-2 tracking-tight">
            {t('faqs.title')}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {tr(
              'Everything international patients ask before flying to Marrakech: clinical safety, zero tooth shaving, certified materials, pricing, warranties, and travel logistics.',
              'Wszystko, o co pytają pacjenci przed wylotem do Marrakeszu: bezpieczeństwo, brak piłowania zębów, materiały, ceny, gwarancje i logistyka.',
              'Tout ce que demandent nos patients avant leur voyage à Marrakech : sécurité clinique, zéro meulage, matériaux, tarifs, garanties et logistique.',
              'Todo lo que preguntan los pacientes antes de viajar a Marrakech: seguridad clínica, cero tallado, materiales, precios, garantías y traslados.'
            )}
          </p>
        </div>

        {isChristmas && (
          <div className="mt-6">
            <SeasonalEditorialCallout
              compact={true}
              title={tr(
                'How does the Christmas Offer (23 Dec – 31 Jan) work?',
                'Jak działa Oferta Świąteczna (23 gru – 31 sty)?',
                'Comment fonctionne l’Offre de Noël (23 déc. – 31 janv.) ?',
                '¿Cómo funciona la Oferta de Navidad (23 dic – 31 ene)?'
              )}
              description={tr(
                'Christmas package reductions apply exclusively when both your booking confirmation and clinic treatment visit take place between 23 Dec 2026 and 31 Jan 2027. Original package rates apply for visits after 31 January 2027.',
                'Zniżki świąteczne obowiązują wyłącznie wtedy, gdy zarówno rezerwacja, jak i wizyta w klinice odbędą się między 23 gru 2026 a 31 sty 2027. Po 31 stycznia 2027 obowiązują ceny standardowe.',
                'Les réductions de Noël s’appliquent uniquement lorsque la réservation et les soins en clinique ont lieu entre le 23 déc. 2026 et le 31 janv. 2027. Les tarifs habituels s’appliquent après le 31 janvier 2027.',
                'Los descuentos navideños aplican únicamente cuando tanto la reserva como el tratamiento en clínica se realizan entre el 23 dic 2026 y el 31 ene 2027. Después rigen los precios estándar.'
              )}
              ctaLabel={tr('View Christmas Offers', 'Zobacz Oferty', 'Voir les Offres', 'Ver Ofertas')}
            />
          </div>
        )}
      </div>

      {/* Main FAQ Component */}
      <FaqSection onOpenConsultation={onOpenConsultation} />

      {/* Contact & Clinic Desk Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1: WhatsApp Concierge */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{tr('Direct WhatsApp Concierge', 'Concierge WhatsApp', 'Conciergerie WhatsApp Directe', 'Conserjería WhatsApp Directa')}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {tr('Fastest response within 2 hours. Send photos or voice notes directly to our clinical lead.', 'Odpowiedź w ciągu 2 godzin. Wyślij zdjęcia lub głosówkę bezpośrednio do zespołu.', 'Réponse rapide sous 2 heures. Envoyez vos photos ou notes vocales à l’équipe.', 'Respuesta rápida en 2 horas. Envía fotos o notas de voz a nuestro equipo.')}
                </p>
                <div className="mt-4 text-sm font-semibold text-slate-800">
                  {CLINIC_WHATSAPP_DISPLAY}
                </div>
              </div>
              <div className="mt-6">
                <a
                  href={getWhatsAppUrl("Hello, I have a specific question about treatments at Dent House Marrakech.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>{tr('Open WhatsApp', 'Otwórz WhatsApp', 'Ouvrir WhatsApp', 'Abrir WhatsApp')}</span>
                </a>
              </div>
            </div>

            {/* Box 2: Location */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#0284C7] flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{tr('Clinic Location', 'Lokalizacja Kliniki', 'Adresse de la Clinique', 'Ubicación de la Clínica')}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {tr('Modern clinic suites located on Bd. Allal Al Fassi with chauffeur service for all patient visits.', 'Nowoczesne gabinety przy Bd. Allal Al Fassi z usługą szofera na każdą wizytę.', 'Suites modernes situées Bd. Allal Al Fassi avec service chauffeur pour chaque visite.', 'Modernas instalaciones en Bd. Allal Al Fassi con servicio de chófer en cada visita.')}
                </p>
                <div className="mt-4 text-xs text-slate-700 leading-relaxed">
                  Bd. Allal Al Fassi<br />
                  Marrakech, Morocco
                </div>
              </div>
              <div className="mt-6 text-xs text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{tr('Certified Clinical & Hygiene Standards', 'Certyfikowane Standardy Higieny', 'Normes Cliniques & Hygiène Certifiées', 'Estándares Clínicos Certificados')}</span>
              </div>
            </div>

            {/* Box 3: Hours & Phone */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{tr('Clinic Hours & Calls', 'Godziny Otwarcia i Kontakt', 'Horaires & Téléphone', 'Horarios y Teléfono')}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {tr('Monday to Saturday: 09:00 - 19:00 (GMT+1)', 'Poniedziałek – Sobota: 09:00 - 19:00 (GMT+1)', 'Lundi au Samedi : 09h00 - 19h00 (GMT+1)', 'Lunes a Sábado: 09:00 - 19:00 (GMT+1)')}<br />
                  {tr('Closed Sundays for clinical deep-sterilization.', 'W niedziele zamknięte na sterylizację kliniczną.', 'Fermé le dimanche pour stérilisation clinique.', 'Cerrado domingos por esterilización profunda.')}
                </p>
                <div className="mt-4 text-xs text-slate-700">
                  <span className="font-semibold block">{tr('Reception Desk:', 'Recepcja:', 'Accueil :', 'Recepción:')}</span>
                  <a href="tel:+212789668454" className="hover:text-[#0284C7] transition-colors">
                    {CLINIC_WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="mt-6 space-y-2 text-xs text-slate-500">
                <p>{tr(
                  'International patient support available 7 days a week on WhatsApp — we can make exceptions for clients with specific needs or weekend schedules.',
                  'Wsparcie dla pacjentów 7 dni w tygodniu na WhatsApp — w szczególnych przypadkach możemy zorganizować wyjątkowe terminy, także w weekendy.',
                  'Support patients internationaux 7j/7 sur WhatsApp — des exceptions sont possibles pour les demandes particulières ou le week-end.',
                  'Soporte internacional 7 días por WhatsApp — podemos hacer excepciones para casos específicos o citas en fin de semana.'
                )}</p>
                <a
                  href={getWhatsAppUrl("Hello, I have an urgent or special-case appointment request for Dent House Marrakech (including Sunday/flexible scheduling).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#0284C7] hover:text-[#0369A1] hover:underline transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{t('faqs.specialCases')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
