import React, { useState, useRef } from 'react';
import { Star, Camera, Check, CheckCircle2, Loader2, Trash2, ShieldCheck } from 'lucide-react';
import { DentHouseLogo } from '../components/DentHouseLogo';
import { SEOHead } from '../components/SEOHead';
import { useLanguage, LANGUAGES, LanguageCode } from '../contexts/LanguageContext';

export interface StoredClientReview {
  id: string;
  createdAt: string;
  displayDate: string;
  rating: number;
  name: string;
  country: string;
  treatment: string;
  tags: string[];
  review: string;
  permission: 'YES' | 'NO';
  photoDataUrl?: string;
}

export const LOCAL_REVIEWS_STORAGE_KEY = 'denthouse_client_reviews_cache';

const TREATMENT_OPTIONS = [
  { id: 'Composite Bonding', en: 'Composite Bonding', pl: 'Bonding Kompozytowy', fr: 'Composite Bonding', es: 'Carillas de Composite' },
  { id: 'E.max Porcelain Veneers', en: 'E.max Porcelain Veneers', pl: 'Licówki Porcelanowe E.max', fr: 'Facettes E.max', es: 'Carillas E.max' },
  { id: 'Dental Implants', en: 'Dental Implants', pl: 'Implanty Zębowe', fr: 'Implants Dentaires', es: 'Implantes Dentales' },
  { id: 'Teeth Whitening', en: 'Teeth Whitening', pl: 'Wybielanie Zębów', fr: 'Blanchiment Dentaire', es: 'Blanqueamiento Dental' },
  { id: 'Gum Treatment', en: 'Gum Treatment', pl: 'Leczenie Dziąseł', fr: 'Soins des Gencives', es: 'Tratamiento de Encías' },
  { id: 'Crowns & Bridges', en: 'Crowns & Bridges', pl: 'Korony i Mosty', fr: 'Couronnes & Bridges', es: 'Coronas y Puentes' },
  { id: 'General & Restorative Care', en: 'Hygiene & General Care', pl: 'Higienizacja i Leczenie', fr: 'Détartrage & Soins', es: 'Higiene y Cuidado General' },
  { id: 'Other', en: 'Other', pl: 'Inny zabieg', fr: 'Autre soin', es: 'Otro tratamiento' },
];

const HIGHLIGHT_TAGS = [
  { id: 'Natural Finish', en: 'Natural Finish', pl: 'Naturalny Efekt', fr: 'Rendu Naturel', es: 'Acabado Natural' },
  { id: 'Gentle Care', en: 'Gentle Care', pl: 'Delikatna Opieka', fr: 'Soins Doux', es: 'Trato Suave' },
  { id: 'VIP Chauffeur', en: 'VIP Chauffeur', pl: 'Szofer VIP', fr: 'Chauffeur VIP', es: 'Chófer VIP' },
  { id: 'Luxury Stay', en: 'Luxury Stay', pl: 'Luksusowy Pobyt', fr: 'Séjour Luxe', es: 'Estancia de Lujo' },
  { id: 'Clear Pricing', en: 'Clear Pricing', pl: 'Przejrzyste Ceny', fr: 'Tarifs Clairs', es: 'Precios Claros' },
  { id: 'Warm Team', en: 'Warm Team', pl: 'Życzliwy Zespół', fr: 'Équipe Chaleureuse', es: 'Equipo Cercano' },
];

const COUNTRY_PRESETS = [
  'United Kingdom',
  'Ireland',
  'France',
  'Poland',
  'Spain',
  'United States',
  'Canada',
  'Germany',
  'Netherlands',
  'Belgium',
  'Switzerland',
  'UAE / Middle East',
  'Morocco',
  'Other',
];

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxSide = 440;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        // Keep payload well below Google Sheets' 50,000-char cell cap
        let quality = 0.72;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 38000 && quality > 0.3) {
          quality -= 0.12;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const ShareReviewPage: React.FC = () => {
  const { lang, setLang, tr } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [countryChoice, setCountryChoice] = useState('United Kingdom');
  const [cityOrOther, setCityOrOther] = useState('');
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([]);
  const [otherTreatment, setOtherTreatment] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [permission, setPermission] = useState(true);
  const [photoDataUrl, setPhotoDataUrl] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [error, setError] = useState('');

  const activeStars = hoverRating || rating;

  const ratingLabel =
    activeStars === 5
      ? tr('Exceptional Experience', 'Wyjątkowe Doświadczenie', 'Expérience Exceptionnelle', 'Experiencia Excepcional')
      : activeStars === 4
      ? tr('Very Good Experience', 'Bardzo Dobre Wrażenia', 'Très Belle Expérience', 'Muy Buena Experiencia')
      : activeStars === 3
      ? tr('Good Experience', 'Dobre Wrażenia', 'Bonne Expérience', 'Buena Experiencia')
      : tr('Thank You for Your Honesty', 'Dziękujemy za Szczerość', 'Merci pour Votre Franchise', 'Gracias por tu Sinceridad');

  const toggleTag = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((item) => item !== tagId) : [...prev, tagId]
    );
  };

  const toggleTreatment = (treatmentId: string) => {
    setSelectedTreatments((prev) =>
      prev.includes(treatmentId)
        ? prev.filter((item) => item !== treatmentId)
        : [...prev, treatmentId]
    );
  };

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError(
        tr(
          'Please choose an image smaller than 10 MB.',
          'Wybierz zdjęcie mniejsze niż 10 MB.',
          'Veuillez choisir une image de moins de 10 Mo.',
          'Elige una imagen menor de 10 MB.'
        )
      );
      return;
    }
    setError('');
    try {
      const compressed = await compressImageFile(file);
      setPhotoDataUrl(compressed);
      setPhotoName(file.name);
    } catch {
      setError(
        tr(
          'Could not process that photo. Please try a JPG or PNG image.',
          'Nie udało się wczytać zdjęcia. Wybierz plik JPG lub PNG.',
          'Impossible de charger cette photo. Essayez un format JPG ou PNG.',
          'No se pudo procesar la foto. Prueba con JPG o PNG.'
        )
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const resolvedTreatments = selectedTreatments
      .map((item) => (item === 'Other' ? otherTreatment.trim() : item))
      .filter(Boolean);
    const finalTreatment = resolvedTreatments.join(' + ').slice(0, 200);

    if (!name.trim() || !finalTreatment || !reviewText.trim()) {
      setError(
        tr(
          'Please fill in your name, select at least one treatment received, and write your review.',
          'Wpisz swoje imię, wybierz co najmniej jeden zabieg oraz napisz opinię.',
          'Veuillez indiquer votre nom, sélectionner au moins un soin et rédiger votre avis.',
          'Por favor completa tu nombre, selecciona al menos un tratamiento y escribe tu reseña.'
        )
      );
      return;
    }

    setError('');
    setStatus('submitting');

    const finalCountry =
      countryChoice === 'Other'
        ? cityOrOther.trim() || 'International'
        : cityOrOther.trim()
        ? `${countryChoice} (${cityOrOther.trim()})`
        : countryChoice;

    const now = new Date();
    const record: StoredClientReview = {
      id: `rev-${now.getTime()}`,
      createdAt: now.toISOString(),
      displayDate: now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      rating,
      name: name.trim().slice(0, 100),
      country: finalCountry.slice(0, 80),
      treatment: finalTreatment,
      tags: selectedTags,
      review: reviewText.trim().slice(0, 2500),
      permission: permission ? 'YES' : 'NO',
      ...(photoDataUrl ? { photoDataUrl } : {}),
    };

    const payloadBody = JSON.stringify({
      action: 'submit_review',
      recordType: 'patient_review',
      ...record,
      tagsText: record.tags.join(', '),
    });

    let savedRecord: StoredClientReview = record;
    let deliveryError = '';

    try {
      const apiRes = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payloadBody,
      });
      const contentType = apiRes.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const apiData = (await apiRes.json()) as {
          ok?: boolean;
          error?: string;
          review?: StoredClientReview;
        };
        if (apiRes.ok && apiData && apiData.ok) {
          if (apiData.review && apiData.review.id) {
            savedRecord = apiData.review;
          }
        } else {
          deliveryError =
            (apiData && apiData.error) ||
            tr(
              'Could not save your review. Please try again in a moment.',
              'Nie udało się zapisać opinii. Spróbuj ponownie za chwilę.',
              'Impossible d’enregistrer votre avis. Veuillez réessayer dans un instant.',
              'No se pudo guardar tu reseña. Inténtalo de nuevo en un momento.'
            );
        }
      } else {
        deliveryError = tr(
          'Review service is temporarily unavailable. Please try again in a moment.',
          'Usługa opinii jest chwilowo niedostępna. Spróbuj ponownie za chwilę.',
          'Le service d’avis est temporairement indisponible. Veuillez réessayer.',
          'El servicio de reseñas no está disponible temporalmente. Inténtalo de nuevo.'
        );
      }
    } catch {
      deliveryError = tr(
        'Connection error sending your review. Please check your internet and try again.',
        'Błąd połączenia podczas wysyłania opinii. Sprawdź internet i spróbuj ponownie.',
        'Erreur de connexion lors de l’envoi de votre avis. Vérifiez votre connexion et réessayez.',
        'Error de conexión al enviar tu reseña. Revisa tu conexión e inténtalo de nuevo.'
      );
    }

    if (deliveryError) {
      setStatus('idle');
      setError(deliveryError);
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_REVIEWS_STORAGE_KEY) || '[]');
      if (Array.isArray(existing)) {
        existing.unshift(savedRecord);
        localStorage.setItem(LOCAL_REVIEWS_STORAGE_KEY, JSON.stringify(existing.slice(0, 100)));
      }
    } catch {
      // localStorage unavailable
    }

    setStatus('success');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 flex flex-col">
      <SEOHead routePath="/share-review" />

      {/* Clean Distraction-Free Top Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          <DentHouseLogo size="sm" />
          <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 p-1 border border-slate-200/80">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code as LanguageCode)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  lang === item.code
                    ? 'bg-[#0284C7] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-7 sm:mb-9">
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#0284C7] uppercase font-sans block mb-2">
              {tr(
                'PATIENT EXPERIENCE & FEEDBACK',
                'OPINIA I DOŚWIADCZENIE PACJENTA',
                'EXPÉRIENCE & AVIS PATIENT',
                'EXPERIENCIA Y OPINIÓN DEL PACIENTE'
              )}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
              {tr(
                'How Was Your Smile Journey?',
                'Jak Oceniasz Swój Pobyt i Uśmiech?',
                'Comment s’est Passé Votre Séjour ?',
                '¿Cómo Fue Tu Experiencia?'
              )}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
              {tr(
                'Thank you for choosing Dent House Marrakech. Your honest review helps future patients travel with confidence.',
                'Dziękujemy za zaufanie Dent House Marrakech. Twoja szczera opinia pomaga kolejnym pacjentom podjąć decyzję.',
                'Merci d’avoir fait confiance à Dent House Marrakech. Votre retour aide nos futurs patients à voyager sereinement.',
                'Gracias por confiar en Dent House Marrakech. Tu opinión sincera ayuda a futuros pacientes a viajar tranquilos.'
              )}
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-900/[0.04] p-5 sm:p-8 lg:p-10">
            {status === 'success' ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200/70">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                    {tr(
                      `Thank You, ${name}!`,
                      `Dziękujemy, ${name}!`,
                      `Merci beaucoup, ${name} !`,
                      `¡Muchas gracias, ${name}!`
                    )}
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {tr(
                      'Your experience has been safely received by our team in Marrakech. Wishing you many years of confident smiles!',
                      'Twoja opinia została bezpiecznie zapisana przez nasz zespół w Marrakeszu. Życzymy pięknego uśmiechu każdego dnia!',
                      'Votre témoignage a bien été transmis à notre équipe à Marrakech. Nous vous souhaitons beaucoup de beaux sourires !',
                      'Tu experiencia ha sido recibida por nuestro equipo en Marrakech. ¡Te deseamos muchos años de sonrisas!'
                    )}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{rating}.0 / 5 · Dent House Marrakech</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative">
                {/* Interactive Star Rating Box */}
                <div className="rounded-2xl bg-gradient-to-b from-[#FAF8F5] to-white border border-slate-200/80 p-5 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
                    {tr('Your Overall Rating *', 'Twoja Ocena Ogólna *', 'Votre Note Globale *', 'Tu Valoración General *')}
                  </span>
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      const filled = starVal <= activeStars;
                      return (
                        <button
                          key={starVal}
                          type="button"
                          onMouseEnter={() => setHoverRating(starVal)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(starVal)}
                          aria-label={`${starVal} stars`}
                          className="p-1 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                        >
                          <Star
                            className={`w-9 h-9 sm:w-10 sm:h-10 transition-colors ${
                              filled
                                ? 'fill-amber-400 text-amber-400 drop-shadow-xs'
                                : 'fill-slate-100 text-slate-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold">
                    <span>★ {activeStars}.0 / 5 · {ratingLabel}</span>
                  </div>
                </div>

                {/* Quick Optional Highlight Chips */}
                <div>
                  <span className="block text-xs font-bold text-slate-700 mb-2">
                    {tr(
                      'What stood out most? (Optional)',
                      'Co wyróżniło Twoją wizytę? (Opcjonalnie)',
                      'Ce qui vous a le plus marqué ? (Optionnel)',
                      '¿Qué destacarías más? (Opcional)'
                    )}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {HIGHLIGHT_TAGS.map((tag) => {
                      const selected = selectedTags.includes(tag.id);
                      const label =
                        lang === 'pl' ? tag.pl : lang === 'fr' ? tag.fr : lang === 'es' ? tag.es : tag.en;
                      return (
                        <button
                          key={tag.id}
                          type="button"
                          onClick={() => toggleTag(tag.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            selected
                              ? 'bg-sky-50 border-[#0284C7] text-[#0369A1]'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3 stroke-[3]" />}
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name, Country & City */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="rev-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {tr('Your Name *', 'Imię i nazwisko *', 'Votre nom *', 'Tu nombre *')}
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="e.g. Sarah Johnson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="rev-country" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {tr('Country *', 'Kraj *', 'Pays *', 'País *')}
                    </label>
                    <select
                      id="rev-country"
                      value={countryChoice}
                      onChange={(e) => setCountryChoice(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 bg-white cursor-pointer"
                    >
                      {COUNTRY_PRESETS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rev-city" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {countryChoice === 'Other'
                        ? tr('Your Country *', 'Wpisz kraj *', 'Votre pays *', 'Tu país *')
                        : tr('City (Optional)', 'Miasto (Opcjonalnie)', 'Ville (Optionnel)', 'Ciudad (Opcional)')}
                    </label>
                    <input
                      id="rev-city"
                      type="text"
                      required={countryChoice === 'Other'}
                      maxLength={60}
                      placeholder={countryChoice === 'Other' ? 'e.g. Italy' : 'e.g. London / Paris'}
                      value={cityOrOther}
                      onChange={(e) => setCityOrOther(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Multi-Select Treatments Received */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="block text-xs font-bold text-slate-700">
                      {tr(
                        'Treatments Received *',
                        'Wykonane zabiegi *',
                        'Soins reçus *',
                        'Tratamientos realizados *'
                      )}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {tr(
                        'Select all that apply',
                        'Wybierz wszystkie pasujące',
                        'Sélectionnez un ou plusieurs soins',
                        'Selecciona todos los que apliquen'
                      )}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {TREATMENT_OPTIONS.map((opt) => {
                      const selected = selectedTreatments.includes(opt.id);
                      const label =
                        lang === 'pl' ? opt.pl : lang === 'fr' ? opt.fr : lang === 'es' ? opt.es : opt.en;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleTreatment(opt.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-sky-50/40'
                          }`}
                        >
                          {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedTreatments.includes('Other') && (
                    <input
                      type="text"
                      maxLength={80}
                      placeholder={tr(
                        'Please specify other treatment (e.g. aligners, gum graft, root canal)...',
                        'Wpisz inny zabieg...',
                        'Précisez l’autre soin reçu...',
                        'Especifica el otro tratamiento...'
                      )}
                      value={otherTreatment}
                      onChange={(e) => setOtherTreatment(e.target.value)}
                      className="mt-2.5 w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 placeholder:text-slate-400"
                    />
                  )}
                </div>

                {/* Review Text */}
                <div>
                  <label htmlFor="rev-text" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {tr('Your Experience & Review *', 'Twoja Opinia i Wrażenia *', 'Votre Avis et Expérience *', 'Tu Experiencia y Reseña *')}
                  </label>
                  <textarea
                    id="rev-text"
                    required
                    rows={4}
                    maxLength={2500}
                    placeholder={tr(
                      'Tell us about your pickup, clinic visit, team care, and final smile result...',
                      'Opisz odbiór z lotniska, wizytę w klinice, opiekę zespołu oraz efekt końcowy...',
                      'Racontez-nous votre accueil, la clinique, l’équipe et le résultat final...',
                      'Cuéntanos sobre tu recogida, la clínica, nuestro equipo y tu resultado final...'
                    )}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 placeholder:text-slate-400 resize-y leading-relaxed"
                  />
                </div>

                {/* Optional Photo Upload */}
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoSelect}
                    className="hidden"
                  />
                  {photoDataUrl ? (
                    <div className="p-3 rounded-2xl border border-sky-200 bg-sky-50/50 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={photoDataUrl}
                          alt="Uploaded preview"
                          className="w-12 h-12 rounded-xl object-cover border border-white shadow-xs shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">{photoName || 'Smile photo attached'}</div>
                          <div className="text-[11px] text-emerald-700 font-semibold">Ready to attach</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoDataUrl('');
                          setPhotoName('');
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="p-2 text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
                        aria-label="Remove photo"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full p-4 rounded-2xl border border-dashed border-sky-300 bg-sky-50/60 hover:bg-sky-50 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white border border-sky-200 text-[#0284C7] flex items-center justify-center shrink-0">
                          <Camera className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900">
                            {tr('Add a Smile Photo (Optional)', 'Dodaj Zdjęcie Uśmiechu (Opcjonalnie)', 'Ajouter une Photo Sourire (Optionnel)', 'Añadir Foto de Sonrisa (Opcional)')}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {tr('JPG or PNG · Compressed automatically', 'JPG lub PNG · Automatyczna kompresja', 'JPG ou PNG · Compression automatique', 'JPG o PNG · Compresión automática')}
                          </div>
                        </div>
                      </div>
                      <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shrink-0">
                        {tr('Choose', 'Wybierz', 'Choisir', 'Elegir')}
                      </span>
                    </button>
                  )}
                </div>

                {/* Permission Checkbox */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={permission}
                    onChange={(e) => setPermission(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-[#0284C7] border-slate-300 focus:ring-[#0284C7] cursor-pointer"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    {tr(
                      'I give Dent House Marrakech permission to publish my review (and uploaded photo if provided) on its website and social channels using my chosen name.',
                      'Wyrażam zgodę na publikację mojej opinii (oraz zdjęcia, jeśli zostało dodane) przez Dent House Marrakech na stronie internetowej i w mediach społecznościowych.',
                      'J’autorise Dent House Marrakech à publier mon avis (et ma photo le cas échéant) sur son site internet et ses réseaux sociaux sous le nom indiqué.',
                      'Autorizo a Dent House Marrakech a publicar mi reseña (y mi foto si la adjunto) en su web y redes sociales con el nombre indicado.'
                    )}
                  </span>
                </label>

                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-2xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:opacity-95 active:scale-[0.99] shadow-lg shadow-sky-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{tr('Sending Review...', 'Wysyłanie Opinii...', 'Envoi en cours...', 'Enviando Reseña...')}</span>
                    </>
                  ) : (
                    <span>{tr('Submit My Experience →', 'Wyślij Opinię →', 'Envoyer Mon Avis →', 'Enviar Mi Experiencia →')}</span>
                  )}
                </button>

                <p className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    {tr(
                      'Takes under 60 seconds · Sent directly to our Marrakech care desk',
                      'Zajmuje mniej niż minutę · Trafia bezpośrednio do naszego zespołu',
                      'Prend moins d’une minute · Transmis directement à notre équipe',
                      'Toma menos de 1 minuto · Enviado directamente a nuestro equipo'
                    )}
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
