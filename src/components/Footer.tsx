import React from 'react';
import { Link } from 'react-router-dom';
import { DentHouseLogo } from './DentHouseLogo';
import { MessageCircle, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { getWhatsAppUrl, CLINIC_WHATSAPP_DISPLAY } from '../data/dentHouseData';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const { tr } = useLanguage();
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <DentHouseLogo theme="dark" size="md" />
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm mt-3">
              {tr(
                'Dent House Marrakech is a premier center of excellence for cosmetic dentistry, premium porcelain veneers, and 2-day smile transformations designed specifically for selective UK, Ireland, European & US patients.',
                'Dent House Marrakech to renomowane centrum stomatologii estetycznej, licówek porcelanowych oraz metamorfoz uśmiechu w 2 dni dla wymagających pacjentów z Wielkiej Brytanii, Irlandii, Europy i USA.',
                'Dent House Marrakech est un centre d’excellence en dentisterie esthétique, facettes en porcelaine et transformations du sourire en 2 jours conçu spécifiquement pour des patients exigeants du Royaume-Uni, d’Irlande, d’Europe et des États-Unis.',
                'Dent House Marrakech es un centro de excelencia en estética dental, carillas de porcelana y transformaciones de sonrisa en 2 días diseñado específicamente para pacientes exigentes de Reino Unido, Irlanda, Europa y EE. UU.'
              )}
            </p>
            <div className="pt-2 flex items-center gap-3 text-slate-300">
              <span className="flex items-center gap-1.5 text-[11px] font-medium">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                {tr(
                  '5-Year Veneers / 1-Year Bonding Warranty',
                  '5 lat gwarancji na licówki / 1 rok na bonding',
                  'Garantie 5 ans Facettes / 1 an Bonding',
                  'Garantía 5 años Carillas / 1 año Bonding'
                )}
              </span>

            </div>
          </div>

          {/* Treatments Col */}
          <div>
            <h4 className="text-slate-200 font-bold uppercase tracking-wider text-xs mb-3">
              {tr('Cosmetic Treatments', 'Zabiegi Estetyczne', 'Soins Esthétiques', 'Tratamientos Estéticos')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/treatments#composite-bonding" className="hover:text-white transition-colors">
                  {tr('Direct Composite Bonding (1-Yr Guarantee)', 'Direct Composite Bonding (1 rok gwarancji)', 'Composite Bonding Direct (Garantie 1 an)', 'Composite Bonding Directo (Garantía 1 año)')}
                </Link>
              </li>
              <li>
                <Link to="/treatments#emax-veneers" className="hover:text-white transition-colors">
                  {tr('E.max Porcelain Veneers (5-Yr Guarantee)', 'Licówki Porcelanowe E.max (5 lat gwarancji)', 'Facettes Porcelaine E.max (Garantie 5 ans)', 'Carillas Porcelana E.max (Garantía 5 años)')}
                </Link>
              </li>
              <li>
                <Link to="/treatments#comparison" className="hover:text-white transition-colors">
                  {tr('Zero-Drill Bonding vs. E.max (Safe Turkey Alternative)', 'Bonding bez szlifowania vs E.max (Bezpieczna alternatywa dla Turcji)', 'Bonding sans fraisage vs E.max (Alternative sûre à la Turquie)', 'Bonding sin tallado vs E.max (Alternativa segura a Turquía)')}
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-white transition-colors">
                  {tr('Diastema & Gap Closure', 'Zamykanie diastemy i przerw', 'Fermeture des espaces & diastèmes', 'Cierre de espacios y diastemas')}
                </Link>
              </li>
              <li>
                <Link to="/journey" className="hover:text-white transition-colors">
                  {tr('Bespoke Smile Design & Shade Matching', 'Indywidualne projektowanie uśmiechu', 'Design du sourire & teinte sur mesure', 'Diseño de sonrisa y tono a medida')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Packages & Experience Col */}
          <div>
            <h4 className="text-slate-200 font-bold uppercase tracking-wider text-xs mb-3">
              {tr('Packages & Experience', 'Pakiety i Pobyt', 'Forfaits & Séjour', 'Paquetes y Experiencia')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/packages" className="hover:text-white transition-colors">
                  {tr('All-Inclusive Packages (£ GBP / € EUR / $ USD)', 'Pakiety All-Inclusive (£ GBP / € EUR / $ USD)', 'Forfaits Tout-Inclus (£ GBP / € EUR / $ USD)', 'Paquetes Todo Incluido (£ GBP / € EUR / $ USD)')}
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-white transition-colors">
                  {tr('Instant Estimate & Stay Calculator', 'Kalkulator Wyceny i Pobytu', 'Calculateur d’Estimation & Séjour', 'Calculadora de Presupuesto y Estancia')}
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-white transition-colors">
                  {tr('Before & After Smile Stories', 'Efekty Przed i Po Pacjentów', 'Histoires & Sourires Avant / Après', 'Casos de Sonrisa Antes y Después')}
                </Link>
              </li>
              <li>
                <Link to="/journey" className="hover:text-white transition-colors">
                  {tr('UK, European & International Travel Hub (Direct Flights)', 'Podróż z UK, Europy i Świata (Bezpośrednie loty)', 'Hub Voyage UK, Europe & International (Vols directs)', 'Conexiones UK, Europa e Internacional (Vuelos directos)')}
                </Link>
              </li>
              <li>
                <Link to="/aftercare" className="hover:text-white transition-colors">
                  {tr('Aftercare Protocol & Night Guards', 'Opieka Pozabiegowa i Szyny Relaksacyjne', 'Protocole Après-Soins & Gouttières', 'Cuidados Posteriores y Férulas')}
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white transition-colors">
                  {tr('International Patient FAQs', 'Najczęstsze Pytania (FAQ)', 'Questions Fréquentes (FAQ)', 'Preguntas Frecuentes (FAQ)')}
                </Link>
              </li>
              <li>
                <Link to="/consultation" className="hover:text-white transition-colors text-slate-300 font-medium">
                  {tr('Book Consultation (Online Form)', 'Rezerwacja Konsultacji Online', 'Demander un Devis en Ligne', 'Solicitar Consulta Online')}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors text-sky-400 font-medium">
                  {tr('Privacy Policy & Cookie Disclosures', 'Polityka Prywatności i Cookies', 'Confidentialité & Cookies', 'Privacidad y Cookies')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-slate-200 font-bold uppercase tracking-wider text-xs mb-3">
              {tr('International Patient Desk', 'Międzynarodowe Biuro Pacjenta', 'Accueil Patients Internationaux', 'Atención Paciente Internacional')}
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {tr('Bd. Allal Al Fassi, Marrakech, Morocco', 'Bd. Allal Al Fassi, Marrakesz, Maroko', 'Bd. Allal Al Fassi, Marrakech, Maroc', 'Bd. Allal Al Fassi, Marrakech, Marruecos')}
                </span>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>{tr('Concierge WhatsApp:', 'Concierge WhatsApp:', 'Conciergerie WhatsApp :', 'Conserjería WhatsApp:')} {CLINIC_WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href="tel:+212789668454"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{tr('Direct Line:', 'Linia bezpośrednia:', 'Ligne directe :', 'Línea directa:')} {CLINIC_WHATSAPP_DISPLAY}</span>
              </a>
              <div className="pt-1 space-y-1 text-[11px] text-slate-400/90 leading-relaxed">
                <p>
                  {tr(
                    'Direct Flight Hubs: London • Manchester • Dublin • Paris • Warsaw • New York',
                    'Bezpośrednie loty: Londyn • Manchester • Dublin • Paryż • Warszawa • Nowy Jork',
                    'Vols directs : Londres • Manchester • Dublin • Paris • Varsovie • New York',
                    'Vuelos directos: Londres • Mánchester • Dublín • París • Varsovia • Nueva York'
                  )}
                </p>
                <p>
                  {tr(
                    'Fixed Package Quotes: £ GBP • € EUR • $ USD',
                    'Stałe ceny pakietów: £ GBP • € EUR • $ USD',
                    'Tarifs forfaitaires fixes : £ GBP • € EUR • $ USD',
                    'Presupuestos fijos: £ GBP • € EUR • $ USD'
                  )}
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={getWhatsAppUrl("Hello, I would like to request a free digital assessment at Dent House Marrakech.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 text-xs font-semibold rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white transition-colors cursor-pointer flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>{tr('Book Free Digital Assessment', 'Zamów Darmową Ocenę Zdjęć', 'Évaluation Digitale Gratuite', 'Solicitar Evaluación Gratuita')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Dent House Marrakech. {tr('All rights reserved.', 'Wszelkie prawa zastrzeżone.', 'Tous droits réservés.', 'Todos los derechos reservados.')}
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
            <span>{tr('Certified Premium Medical-Grade Materials', 'Certyfikowane Materiały Medyczne', 'Matériaux Médicaux Certifiés', 'Materiales Médicos Certificados')}</span>
            <span className="text-slate-700 hidden sm:inline">·</span>
            <span>{tr('Flights Arranged Independently', 'Loty we własnym zakresie', 'Vols réservés séparément', 'Vuelos organizados por separado')}</span>
            <span className="text-slate-700 hidden sm:inline">·</span>
            <Link to="/privacy" className="text-slate-300 hover:text-white underline underline-offset-2 transition-colors">
              {tr('Privacy & Cookie Policy', 'Prywatność i Cookies', 'Politique de Confidentialité', 'Política de Privacidad')}
            </Link>
            <span className="text-slate-700 hidden sm:inline">·</span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-cookie-banner'))}
              className="text-slate-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
            >
              {tr('Cookie Preferences', 'Ustawienia Cookies', 'Préférences Cookies', 'Preferencias de Cookies')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
