import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MapPin,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Lock,
  ArrowRight,
  Send,
  Loader2,
  ChevronDown,
} from 'lucide-react';
import {
  CLINIC_WHATSAPP_DISPLAY,
  CLINIC_PHONE_DISPLAY,
  CLINIC_WHATSAPP_NUMBER,
  getWhatsAppUrl,
  GOOGLE_SHEET_LEAD_WEBHOOK_URL,
} from '../data/dentHouseData';
import {
  trackGenerateLead,
  trackGoogleAdsConversion,
  setEnhancedConversionUserData,
} from '../utils/analytics';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../contexts/LanguageContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { useSeasonalTheme } from '../config/seasonalTheme';
import {
  SeasonalEditionPill,
  SeasonalEditorialCallout,
} from '../components/seasonal/SeasonalSubtleAccent';

interface ConsultationPageProps {
  onOpenConsultation?: () => void;
}

export const ConsultationPage: React.FC<ConsultationPageProps> = () => {
  const { t, tr } = useLanguage();
  const { formatPrice } = useCurrency();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';
  const [searchParams] = useSearchParams();
  const initialTreatmentParam = searchParams.get('treatment') || '';
  const initialPartyParam = searchParams.get('party') || '';
  const initialPackageParam = searchParams.get('package') || '';
  const initialEstimateParam = searchParams.get('estimate') || '';

  const validTreatments = [
    'Composite Bonding (Up to 20 Teeth)',
    'E.max Porcelain Veneers (Set of 20 Teeth)',
    'Both / Compare Bonding & Veneers',
    'Custom treatment',
  ];

  const mappedTreatment = validTreatments.includes(initialTreatmentParam)
    ? initialTreatmentParam
    : '';

  const mappedPatients =
    initialPartyParam === 'duo'
      ? '2 (Duo - 15% discount)'
      : initialPartyParam === 'trio'
        ? '3 (Trio - 20% discount)'
        : '1 (Solo)';

  const prefilledNote = initialPackageParam
    ? `Package interest: ${initialPackageParam}${initialEstimateParam ? ` (Starting guide: From ${initialEstimateParam}/person)` : ''}. Please confirm my exact tailored quote and available dates.`
    : '';

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    treatment: mappedTreatment,
    travelDates: '',
    patients: mappedPatients,
    message: prefilledNote,
    consent: false,
  });

  useEffect(() => {
    if (mappedTreatment || initialPackageParam || initialPartyParam) {
      setFormData((prev) => ({
        ...prev,
        treatment: mappedTreatment || prev.treatment,
        patients: initialPartyParam ? mappedPatients : prev.patients,
        message: prefilledNote || prev.message,
      }));
    }
  }, [mappedTreatment, initialPackageParam, initialPartyParam, mappedPatients, prefilledNote]);

  const formLoadedAtRef = useRef<number>(Date.now());
  const [honeypot, setHoneypot] = useState('');
  const [customTreatment, setCustomTreatment] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (name === 'treatment' && value !== 'Custom treatment') {
        setCustomTreatment('');
      }
    }
  };

  const finalTreatmentName =
    formData.treatment === 'Custom treatment'
      ? customTreatment.trim()
        ? `Custom: ${customTreatment.trim()}`
        : ''
      : formData.treatment;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Silent bot trap: honeypot filled or automated sub-second submission
    if (honeypot.trim() !== '' || Date.now() - formLoadedAtRef.current < 800) {
      setStatus('success');
      return;
    }

    // Brief per-session cooldown to prevent rapid-fire repeat spam (stores timestamp only, no PII)
    try {
      const lastSubmitRaw = sessionStorage.getItem('denthouse_last_submit_at');
      if (lastSubmitRaw && Date.now() - Number(lastSubmitRaw) < 30_000) {
        setErrorMessage(
          tr(
            'Your enquiry was just received. Please wait 30 seconds before submitting another request.',
            'Twoje zgłoszenie zostało już wysłane. Odczekaj 30 sekund przed wysłaniem kolejnego.',
            'Votre demande vient d’être envoyée. Merci de patienter 30 secondes avant un nouvel envoi.',
            'Tu solicitud ya ha sido enviada. Espera 30 segundos antes de enviar otra.'
          )
        );
        return;
      }
    } catch {
      // sessionStorage unavailable
    }

    if (!formData.fullName.trim() || !formData.phone.trim() || !finalTreatmentName) {
      setErrorMessage(
        tr(
          'Please fill in your name, phone number, and select or specify your treatment.',
          'Wpisz imię i nazwisko, numer telefonu oraz wybierz zabieg.',
          'Veuillez renseigner votre nom, téléphone et traitement souhaité.',
          'Por favor, indica tu nombre, teléfono y el tratamiento de interés.'
        )
      );
      return;
    }

    if (formData.phone.replace(/\D/g, '').length < 6) {
      setErrorMessage(
        tr(
          'Please enter a valid WhatsApp or phone number with country code.',
          'Podaj prawidłowy numer telefonu lub WhatsApp z kodem kraju.',
          'Veuillez saisir un numéro de téléphone ou WhatsApp valide.',
          'Por favor, introduce un número de teléfono o WhatsApp válido.'
        )
      );
      return;
    }

    if (!formData.consent) {
      setErrorMessage(
        tr(
          'Please confirm your consent to process your enquiry details.',
          'Potwierdź zgodę na przetwarzanie danych w celu kontaktu.',
          'Veuillez confirmer votre consentement pour traiter votre demande.',
          'Por favor, confirma tu consentimiento para procesar tu solicitud.'
        )
      );
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const submissionPayload = {
      timestamp: new Date().toISOString(),
      formattedDate: new Date().toLocaleString('en-GB', { timeZone: 'Africa/Casablanca' }),
      fullName: formData.fullName.trim().slice(0, 120),
      phone: formData.phone.trim().slice(0, 40),
      email: formData.email.trim().slice(0, 160),
      treatment: finalTreatmentName.slice(0, 160),
      travelDates: formData.travelDates.trim().slice(0, 100),
      patients: formData.patients,
      message: formData.message.trim().slice(0, 2000),
      consent: formData.consent ? 'Yes' : 'No',
      source: 'consultation_page',
    };

    // 1. Attach Enhanced Conversions first-party data & track analytics / Google Ads conversions
    try {
      setEnhancedConversionUserData({
        email: formData.email,
        phone: formData.phone,
        fullName: formData.fullName,
      });
      trackGenerateLead({
        leadMethod: 'form_submission',
        formName: 'consultation_form',
        treatmentInterest: finalTreatmentName,
      });
      trackGoogleAdsConversion();
    } catch {
      // Fail-safe tracking
    }

    // 2. Send to Google Sheets webhook (Google Apps Script Web App)
    if (GOOGLE_SHEET_LEAD_WEBHOOK_URL && GOOGLE_SHEET_LEAD_WEBHOOK_URL.startsWith('http')) {
      try {
        await fetch(GOOGLE_SHEET_LEAD_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors', // Google Apps Script web apps redirect with 302
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(submissionPayload),
        });
      } catch (err) {
        console.warn('Google Sheet webhook network error:', err);
      }
    }

    try {
      sessionStorage.setItem('denthouse_last_submit_at', String(Date.now()));
    } catch {
      // sessionStorage unavailable
    }

    setStatus('success');
  };

  const whatsappFollowUpText = `Hi Dent House Marrakech, I just submitted a consultation enquiry on your website:
• Name: ${formData.fullName}
• Treatment: ${finalTreatmentName || 'Consultation'}
• Travel: ${formData.travelDates || 'Flexible'}

I would like to share photos of my smile for a clinical assessment.`;

  return (
    <>
      <SEOHead routePath="/consultation" />

      <div className="bg-[#FAF8F5] min-h-screen py-12 sm:py-16 md:py-20 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="max-w-3xl mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
                {t('consultation.eyebrow')}
              </span>
              {isChristmas && <SeasonalEditionPill />}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              {t('consultation.title')}
            </h1>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {tr(
                "Tell us what you're looking for and receive your personalised smile plan and exact tailored quote in GBP, EUR, USD, or PLN within 2 hours — with zero deposit and zero obligation.",
                'Opisz nam swoje oczekiwania i odbierz spersonalizowany plan oraz dokładną wycenę (GBP, EUR, USD, PLN) w ciągu 2 godzin — bez zaliczki i zobowiązań.',
                'Décrivez-nous vos attentes et recevez votre plan personnalisé et votre devis exact (GBP, EUR, USD, PLN) sous 2 heures — sans acompte ni engagement.',
                'Cuéntanos lo que buscas y recibe tu plan personalizado y presupuesto exacto (GBP, EUR, USD o PLN) en menos de 2 horas — sin depósito ni compromiso.'
              )}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{formatPrice(0)} {tr('deposit to get assessed', 'zaliczki za ocenę', 'd’acompte pour votre avis', 'depósito por valoración')}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{tr('Direct reply within 2 hours', 'Odpowiedź w ciągu 2 godzin', 'Réponse directe sous 2 heures', 'Respuesta directa en 2 horas')}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{tr('30-day direct clinic quote lock', 'Gwarancja ceny przez 30 dni', 'Tarif garanti 30 jours', 'Presupuesto garantizado 30 días')}</span>
              </span>
            </div>
          </div>

          {isChristmas && (
            <div className="mb-8">
              <SeasonalEditorialCallout
                compact={true}
                showGift={true}
                title={tr(
                  'Planning a Marrakech clinic visit between 23 Dec – 31 Jan?',
                  'Planujesz wizytę w klinice między 23 gru a 31 sty?',
                  'Visite prévue entre le 23 déc. et le 31 janv. ?',
                  '¿Planeas tu visita entre el 23 dic y el 31 ene?'
                )}
                description={tr(
                  'Mention your travel dates below — seasonal Christmas pricing applies automatically to visits completed between 23 Dec 2026 and 31 Jan 2027 (regular rates apply afterwards).',
                  'Podaj datę podróży poniżej — ceny świąteczne naliczamy automatycznie dla wizyt między 23 gru 2026 a 31 sty 2027 (po tym terminie obowiązują ceny regularne).',
                  'Indiquez vos dates ci-dessous : nos tarifs de Noël s’appliquent automatiquement aux visites effectuées du 23 déc. 2026 au 31 janv. 2027.',
                  'Indica tus fechas abajo: los precios navideños se aplican automáticamente a visitas realizadas del 23 dic 2026 al 31 ene 2027.'
                )}
                ctaLabel={tr('View Christmas Offers', 'Zobacz Oferty', 'Voir les Offres', 'Ver Ofertas')}
              />
            </div>
          )}

          {/* Main Grid: Form Left (7 cols on lg), Clinic Details Right (5 cols on lg) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Form Card */}
            <div
              className={`lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border ${
                isChristmas ? 'border-[#e3d2ab]' : 'border-slate-200/80'
              }`}
            >
              {status === 'success' ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-slate-900">
                      Thank you, {formData.fullName}!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Your consultation enquiry has been safely received. Our patient concierge will review your details and reach out within 2 hours.
                    </p>
                  </div>

                  <div className="p-4 bg-sky-50/70 border border-sky-100 rounded-2xl max-w-md mx-auto text-left text-xs text-slate-700 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-sky-900">
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      <span>Optional: Send photos on WhatsApp for quicker assessment</span>
                    </div>
                    <p className="text-slate-600">
                      If you have close-up photos of your smile or dental records, sending them on WhatsApp allows our team of doctors to prepare your preliminary plan faster.
                    </p>
                    <a
                      href={getWhatsAppUrl(whatsappFollowUpText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium rounded-full shadow-xs transition-colors"
                    >
                      <span>Open WhatsApp with my details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        formLoadedAtRef.current = Date.now();
                        setHoneypot('');
                        setErrorMessage('');
                        setStatus('idle');
                        setCustomTreatment('');
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          treatment: '',
                          travelDates: '',
                          patients: '1 (Solo)',
                          message: '',
                          consent: false,
                        });
                      }}
                      className="text-xs text-slate-500 hover:text-slate-800 underline transition-colors"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 relative">
                  {/* Anti-spam honeypot field — invisible to real patients */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
                  >
                    <label htmlFor="companyWebsite">Leave this field empty</label>
                    <input
                      id="companyWebsite"
                      type="text"
                      name="companyWebsite"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                      {errorMessage}
                    </div>
                  )}

                  {/* Row 1: Full name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {tr('Full name *', 'Imię i nazwisko *', 'Nom complet *', 'Nombre completo *')}
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        required
                        maxLength={120}
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {tr('WhatsApp or phone *', 'WhatsApp lub telefon *', 'WhatsApp ou téléphone *', 'WhatsApp o teléfono *')}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        required
                        maxLength={40}
                        placeholder="+48 / +33 / +44 ..."
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email & Treatment */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {tr('Email (optional)', 'Email (opcjonalnie)', 'E-mail (optionnel)', 'Correo electrónico (opcional)')}
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        maxLength={160}
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="treatment" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {tr('Treatment of interest *', 'Wybierz zabieg *', 'Traitement souhaité *', 'Tratamiento de interés *')}
                      </label>
                      <div className="relative">
                        <select
                          id="treatment"
                          name="treatment"
                          required
                          value={formData.treatment}
                          onChange={handleChange}
                          className="w-full appearance-none px-3.5 py-2.5 pr-10 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors bg-white cursor-pointer"
                        >
                          <option value="">Select...</option>
                          <option value="Composite Bonding (Up to 20 Teeth)">Direct Composite Bonding (Up to 20 Teeth)</option>
                          <option value="E.max Porcelain Veneers (Set of 20 Teeth)">Handcrafted E.max Porcelain Veneers (Set of 20 Teeth)</option>
                          <option value="Both / Compare Bonding & Veneers">Both / Compare Bonding &amp; Veneers</option>
                          <option value="Custom treatment">Custom treatment (specify below)...</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>

                      {formData.treatment === 'Custom treatment' && (
                        <div className="mt-2.5 animate-in fade-in duration-200">
                          <label htmlFor="customTreatment" className="block text-[11px] font-semibold text-sky-800 mb-1">
                            Type your custom treatment *
                          </label>
                          <input
                            id="customTreatment"
                            type="text"
                            required
                            placeholder="e.g. 8 upper veneers, dental implants, gap closure, whitening..."
                            value={customTreatment}
                            onChange={(e) => setCustomTreatment(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-sky-300 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors bg-sky-50/20 placeholder:text-slate-400"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Travel Dates & Patients */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="travelDates" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {tr('Preferred travel dates (optional)', 'Planowany termin przylotu (opcjonalnie)', 'Dates de séjour souhaitées (optionnel)', 'Fechas de viaje aproximadas (opcional)')}
                      </label>
                      <input
                        id="travelDates"
                        type="text"
                        name="travelDates"
                        maxLength={100}
                        placeholder={tr('e.g. mid-March', 'np. połowa marca', 'ex. mi-mars', 'ej. mediados de marzo')}
                        value={formData.travelDates}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="patients" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {tr('Number of patients', 'Liczba pacjentów', 'Nombre de patients', 'Número de pacientes')}
                      </label>
                      <div className="relative">
                        <select
                          id="patients"
                          name="patients"
                          value={formData.patients}
                          onChange={handleChange}
                          className="w-full appearance-none px-3.5 py-2.5 pr-10 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors bg-white cursor-pointer"
                        >
                          <option value="1 (Solo)">1 (Solo)</option>
                          <option value="2 (Duo - 15% discount)">2 (Duo - 15% discount)</option>
                          <option value="3 (Trio - 20% discount)">3 (Trio - 20% discount)</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Your message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {tr('Your message (optional)', 'Twoja wiadomość (opcjonalnie)', 'Votre message (optionnel)', 'Tu mensaje (opcional)')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={2000}
                      placeholder={tr("Tell us what you'd like to change about your smile.", 'Opowiedz nam, co chciałbyś poprawić w swoim uśmiechu.', 'Dites-nous ce que vous souhaitez améliorer dans votre sourire.', 'Cuéntanos qué te gustaría mejorar de tu sonrisa.')}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 transition-colors placeholder:text-slate-400 resize-y"
                    />
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      {tr(
                        "Please don't upload photos here — send them securely on WhatsApp after submitting.",
                        'Nie dodawaj tutaj zdjęć — wyślij je bezpiecznie na WhatsApp po wysłaniu formularza.',
                        'N’importez pas vos photos ici — envoyez-les sur WhatsApp après l’envoi.',
                        'No subas fotos aquí — envíalas de forma segura por WhatsApp después.'
                      )}
                    </p>
                  </div>

                  {/* Row 5: Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="consent"
                        required
                        checked={formData.consent}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 rounded text-slate-900 border-slate-300 focus:ring-slate-900 cursor-pointer"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        {tr(
                          'I consent to Dent House Marrakech processing my details, including any health information I share, to respond to my enquiry, as described in the',
                          'Wyrażam zgodę na przetwarzanie moich danych przez Dent House Marrakech w celu udzielenia odpowiedzi zgodnie z',
                          'J’accepte que Dent House Marrakech traite mes données pour répondre à ma demande conformément à la',
                          'Consiento que Dent House Marrakech procese mis datos para responder a mi consulta según la'
                        )}{' '}
                        <Link to="/privacy" className="text-slate-900 underline hover:text-[#0284C7]">
                          {tr('Privacy Policy', 'Polityką Prywatności', 'Politique de Confidentialité', 'Política de Privacidad')}
                        </Link>
                        .
                      </span>
                    </label>
                  </div>

                  {/* Row 6: Submit Button & WhatsApp Inline Link */}
                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className={`inline-flex items-center justify-center gap-2 px-7 py-3 disabled:bg-slate-400 text-white font-medium text-sm rounded-full shadow-xs transition-all cursor-pointer active:scale-95 ${
                        isChristmas ? 'bg-[#0a1c36] hover:bg-[#132f54]' : 'bg-slate-900 hover:bg-slate-800'
                      }`}
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{tr('Sending enquiry...', 'Wysyłanie...', 'Envoi en cours...', 'Enviando...')}</span>
                        </>
                      ) : (
                        <>
                          <span>{tr('Send enquiry', 'Wyślij Zapytanie', 'Envoyer la Demande', 'Enviar Consulta')}</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span>{tr('Prefer to chat?', 'Wolisz czat?', 'Préférez discuter ?', '¿Prefieres chat?')}</span>
                      <a
                        href={getWhatsAppUrl("Hello, I would like to enquire about a smile consultation at Dent House Marrakech.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-slate-900 hover:text-[#0284C7] underline transition-colors"
                      >
                        {tr('Message us on WhatsApp', 'Napisz na WhatsApp', 'Écrivez-nous sur WhatsApp', 'Escríbenos por WhatsApp')}
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Clinic Details & Privacy Notice */}
            <div className="lg:col-span-5 space-y-6">
              {/* Card 1: Clinic Details */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80">
                <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">
                  {tr('Clinic details', 'Dane Kliniki', 'Coordonnées Clinique', 'Datos de la Clínica')}
                </h2>

                <div className="space-y-5 text-xs text-slate-600">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-slate-800 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-slate-900 text-xs">{tr('Address', 'Adres', 'Adresse', 'Dirección')}</div>
                      <div className="text-slate-600 mt-0.5">Bd. Allal Al Fassi, Marrakech, Morocco</div>
                    </div>
                  </div>

                  {/* WhatsApp concierge */}
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-slate-900 text-xs">WhatsApp concierge</div>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-900 font-medium hover:text-[#0284C7] transition-colors mt-0.5 block"
                      >
                        {CLINIC_WHATSAPP_DISPLAY}
                      </a>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {tr('Our team aims to reply on WhatsApp within 2 hours.', 'Nasz zespół odpowiada na WhatsApp w 2 godziny.', 'Notre équipe répond sur WhatsApp sous 2 heures.', 'Nuestro equipo responde por WhatsApp en 2 horas.')}
                      </p>
                    </div>
                  </div>

                  {/* Reception */}
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-slate-800 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-slate-900 text-xs">{tr('Reception', 'Recepcja', 'Accueil', 'Recepción')}</div>
                      <a
                        href={`tel:${CLINIC_PHONE_DISPLAY.replace(/\s+/g, '')}`}
                        className="text-slate-900 font-medium hover:text-[#0284C7] transition-colors mt-0.5 block"
                      >
                        {CLINIC_PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-slate-800 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-slate-900 text-xs">Email</div>
                      <a
                        href="mailto:contact@denthousemarrakech.com"
                        className="text-slate-900 font-medium hover:text-[#0284C7] transition-colors mt-0.5 block"
                      >
                        contact@denthousemarrakech.com
                      </a>
                    </div>
                  </div>

                  {/* Opening hours */}
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-slate-800 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-slate-900 text-xs">{tr('Opening hours', 'Godziny otwarcia', 'Horaires d’ouverture', 'Horario de apertura')}</div>
                      <div className="text-slate-600 mt-0.5 leading-relaxed">
                        {tr(
                          'Monday to Saturday: 09:00 - 19:00 (GMT+1). Closed Sundays for clinical deep-sterilisation.',
                          'Poniedziałek – Sobota: 09:00 - 19:00 (GMT+1). W niedziele zamknięte na sterylizację kliniczną.',
                          'Lundi au Samedi : 09h00 - 19h00 (GMT+1). Fermé le dimanche pour stérilisation clinique.',
                          'Lunes a Sábado: 09:00 - 19:00 (GMT+1). Cerrado domingos por esterilización profunda.'
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {tr(
                          'International patient support available 7 days a week — exceptions can be made for specific needs and weekend appointments.',
                          'Wsparcie 7 dni w tygodniu — w szczególnych sytuacjach możliwe są wyjątki i wizyty w weekendy.',
                          'Support disponible 7j/7 — des exceptions sont possibles pour les demandes particulières ou le week-end.',
                          'Soporte los 7 días — hacemos excepciones para necesidades específicas y citas en fin de semana.'
                        )}{' '}
                        <a
                          href={getWhatsAppUrl("Hello, I have a special-case or urgent scheduling request for Dent House Marrakech.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0284C7] hover:underline"
                        >
                          {t('consultation.specialCases')}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Google Maps Action */}
                <div className="mt-7">
                  <a
                    href="https://maps.google.com/?q=Boulevard+Allal+Al+Fassi+Marrakech+Morocco"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full border border-slate-300 hover:border-slate-400 text-slate-700 font-medium text-xs hover:bg-slate-50 transition-colors text-center block"
                  >
                    {tr('Open in Google Maps', 'Otwórz w Google Maps', 'Ouvrir dans Google Maps', 'Abrir en Google Maps')}
                  </a>
                </div>
              </div>

              {/* Card 2: Your Privacy */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-200/80">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-4 h-4 text-slate-700" />
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                    Your privacy
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Photos of your teeth may count as health data. We use them only to assess your enquiry, with your explicit consent, and never publish them without a separate written consent form.
                </p>
              </div>

              {/* Card 3: What Happens Next */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-200/80">
                <h3 className="font-serif text-lg font-bold text-slate-900 mb-4">
                  What happens next?
                </h3>
                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Clinical Review</div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        Our team of cosmetic doctors and dental coordinators assess your enquiry, tooth anatomy, and treatment preferences.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Personalized Quote &amp; Advice</div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        Within 2 hours, we provide your personalised smile plan and exact tailored quote in GBP (£), EUR (€), USD ($), or PLN (zł) with zero hidden fees.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Travel &amp; Stay Coordination</div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        Once you decide to proceed, we reserve your preferred clinic dates, hotel stay, and private chauffeur transfers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
