import React, { createContext, useContext, useState, useEffect } from 'react';

export type LanguageCode = 'en' | 'pl' | 'fr' | 'es';

export interface LanguageMeta {
  code: LanguageCode;
  shortLabel: string;
  label: string;
  flag: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', shortLabel: 'ENG', label: 'English', flag: '🇬🇧' },
  { code: 'pl', shortLabel: 'POL', label: 'Polski', flag: '🇵🇱' },
  { code: 'fr', shortLabel: 'FRA', label: 'Français', flag: '🇫🇷' },
  { code: 'es', shortLabel: 'ESP', label: 'Español', flag: '🇪🇸' },
];

const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.treatments': 'Treatments',
    'nav.packages': 'Packages',
    'nav.calculator': 'Calculator',
    'nav.stories': 'Smile Stories',
    'nav.aftercare': 'Aftercare',
    'nav.journey': 'Journey & Clinic',
    'nav.consultation': 'Consultation',
    'nav.faqs': 'FAQs',
    'nav.freeConsultation': 'Free Consultation',
    'nav.chatWhatsapp': 'Chat on WhatsApp',
    'nav.mobileNote': 'Fast response within 2 hours • Dedicated International patient concierge',

    'hero.eyebrow': 'Your Smile. Your Signature.',
    'hero.title': 'Composite Bonding & E.max Veneers in Marrakech',
    'hero.subtitle':
      'Bespoke cosmetic dentistry in Marrakech for UK, European & International patients—save up to 70% vs private clinic fees with zero-drill composite bonding, handcrafted E.max porcelain veneers, luxury stay, and VIP chauffeur transfers.',
    'hero.ctaQuote': 'Get Free Smile Quote',
    'hero.ctaExplore': 'Explore Treatments',
    'hero.onlinePrompt': 'Prefer email or callback?',
    'hero.onlineLink': 'Request your tailored quote online →',

    'home.peaceOfMind': 'PEACE OF MIND',
    'home.whyChooseTitle': 'Why choose us for your smile?',
    'home.beforeAfterEyebrow': 'BEFORE / AFTER',
    'home.beforeAfterTitle': 'Patient Smile Transformations',
    'home.beforeAfterDesc':
      'Explore finished smiles crafted in Marrakech and view the full interactive Before & After sliders inside Smile Stories.',
    'home.seeAllStories': 'See all Before & Afters',
    'home.realPatientsEyebrow': 'CLINICAL RESULTS',
    'home.realPatientsTitle': 'Patient Results',
    'home.viewStories': 'View Smile Stories & Patient Reviews',
    'home.journeyEyebrow': 'SEAMLESS HOSPITALITY',
    'home.journeyTitle': 'A Glimpse of Your Marrakech Journey',
    'home.journeyDesc':
      'From landing at Marrakech Menara Airport (RAK) to flying home with your new smile, every transfer and appointment is handled for you.',
    'home.exploreJourney': 'Explore full Journey & Clinic',
    'home.j1Title': 'VIP Airport Welcome',
    'home.j1Desc':
      'Private chauffeur meet & greet at Marrakech Menara Airport (RAK) and direct transfer to your central residence.',
    'home.j2Title': 'Smile Design & Luxury Stay',
    'home.j2Desc':
      'Relax over a 2-night (Composite Bonding) or 4-night (E.max Veneers) stay while our cosmetic dental team led by Dr. Mouad crafts your tailored smile.',
    'home.j3Title': 'Final Reveal & Return',
    'home.j3Desc':
      'High-gloss finishing, written warranty documentation, and private chauffeur drop-off back at the airport.',
    'home.ctaBannerTitle': 'Start with a free WhatsApp smile assessment.',
    'home.ctaBannerDesc':
      'Send close-up photos of your smile—or complete our 60-second online form—to receive a direct clinical evaluation, recommended options, and your tailored quote before booking your trip.',
    'home.ctaWhatsapp': 'Get Free WhatsApp Quote',
    'home.ctaOnline': 'Request Quote Online',
    'home.ctaPackages': 'Explore Packages',

    'treatments.eyebrow': 'OUR SMILE SERVICES · MARRAKECH, MOROCCO',
    'treatments.title': 'Composite Bonding & E.max Veneers in Marrakech, Morocco',
    'treatments.subtitle':
      'Compare our two signature smile makeovers engineered for international patients: zero-drill direct composite bonding and handcrafted E.max porcelain veneers, tailored with bespoke smile design & shade matching.',
    'treatments.checkPackages': 'Check Detailed Packages',
    'treatments.askWhatsapp': 'Ask on WhatsApp',
    'treatments.onlineQuote': 'Prefer email or callback? Request your tailored quote online →',
    'treatments.compareTitle': 'Composite Bonding vs. E.max Veneers: Full Clinical Comparison',
    'treatments.compareDesc':
      'Transparent clinical breakdown to help international patients choose the safest, longest-lasting aesthetic option for their natural teeth.',

    'packages.eyebrow': 'ALL-INCLUSIVE PACKAGES',
    'packages.title': 'Marrakech Smile Makeover Packages & Guide Prices',
    'packages.subtitle':
      'Starting guide prices for international patients including your cosmetic treatment, central Marrakech stay options, and dedicated private chauffeur. Flights arranged independently.',
    'packages.all': 'All Packages (6)',
    'packages.full': 'Full Packages (3)',
    'packages.standard': 'Standard Packages (3)',
    'packages.solo': 'Solo Packages · 1 Person',
    'packages.duo': 'Duo Packages · For 2 People',
    'packages.trio': 'Trio Packages · For 3 People',
    'packages.startingFrom': 'Starting from',
    'packages.perPerson': 'per person',
    'packages.total': 'total',
    'packages.groupNote': 'Duo and Trio rates are total group prices — making the per-person rate even more advantageous than Solo.',
    'packages.getQuoteWa': 'Get Tailored Quote on WhatsApp',
    'packages.requestOnline': 'Or request quote online →',
    'packages.customTitle': 'Custom Package',
    'packages.customBtn': 'Inquire Custom Package',
    'packages.openCalc': 'Open Custom Calculator',
    'packages.calcBannerTitle': 'Not satisfied with pre-set packages?',
    'packages.calcBannerDesc':
      'Customize your treatment, party size, luxury stay nights, and Marrakech excursions with our instant estimate calculator.',

    'calc.eyebrow': 'INSTANT ESTIMATE CALCULATOR',
    'calc.title': 'Estimate your starting smile package.',
    'calc.subtitle':
      'Compare Standard Packages (Treatment only) vs Full Packages (Luxury Stay & private chauffeur transfers). Every price shown is a starting guide—your exact quote is tailored free after photo review.',
    'calc.step1': 'Select Treatment',
    'calc.step2': 'Who is coming?',
    'calc.step3': 'Choose Package Tier',
    'calc.step4': 'Private Chauffeur Transfers',
    'calc.step5': 'Add Tours & Excursions (Optional)',
    'calc.summaryFull': 'Estimated starting package per person:',
    'calc.summaryStd': 'Estimated starting treatment per person:',
    'calc.sendWa': 'Get My Exact Quote on WhatsApp',
    'calc.requestOnline': 'Request Exact Quote Online (No WhatsApp Needed)',

    'stories.eyebrow': 'BEFORE & AFTER RESULTS · MARRAKECH, MOROCCO',
    'stories.title': 'Composite Bonding & E.max Veneers Before & After Results',
    'stories.subtitle':
      'Results and genuine experiences from international patients who flew to Marrakech for their natural smile makeovers.',
    'stories.reviewsTitle': 'What International Patients Say',

    'aftercare.eyebrow': 'AFTERCARE & OFFICIAL CLINICAL WARRANTIES',
    'aftercare.title': 'Composite Bonding & Veneers Aftercare & International Warranty',
    'aftercare.protocolTitle': 'International Peace of Mind Protocol',

    'journey.eyebrow': 'INTERNATIONAL TRAVEL HUB · MARRAKECH, MOROCCO',
    'journey.title': 'Dental Tourism in Marrakech for International Patients',
    'journey.flightsTitle': 'Flights & easy connections arrive daily in Marrakech (RAK).',
    'journey.flightsDesc':
      'Direct European & UK flights and easy connections from Europe, the UK and North America — including Poland, Spain, Italy, the Netherlands, France and Germany.',

    'consultation.eyebrow': 'FREE TAILORED QUOTE & CLINICAL ASSESSMENT',
    'consultation.title': 'Get your exact smile quote & book your consultation',
    'consultation.specialCases': 'Exceptions can be made for special cases and weekends — click WhatsApp →',

    'faqs.eyebrow': 'PATIENT INFORMATION · INTERNATIONAL',
    'faqs.title': 'Composite Bonding, E.max Veneers & Dental Tourism FAQ',
    'faqs.specialCases': 'Special cases or weekend appointments? Exceptions available on WhatsApp →',
  },

  pl: {
    'nav.home': 'Start',
    'nav.treatments': 'Zabiegi',
    'nav.packages': 'Pakiety',
    'nav.calculator': 'Kalkulator',
    'nav.stories': 'Efekty',
    'nav.aftercare': 'Opieka po zabiegu',
    'nav.journey': 'Podróż i Klinika',
    'nav.consultation': 'Konsultacja',
    'nav.faqs': 'FAQ',
    'nav.freeConsultation': 'Darmowa Konsultacja',
    'nav.chatWhatsapp': 'Napisz na WhatsApp',
    'nav.mobileNote': 'Odpowiedź w 2 godziny • Międzynarodowy opiekun pacjenta',

    'hero.eyebrow': 'Twój Uśmiech. Twój Podpis.',
    'hero.title': 'Bonding Kompozytowy i Licówki E.max w Marrakeszu',
    'hero.subtitle':
      'Stomatologia estetyczna szyta na miarę w Marrakeszu dla pacjentów z Wielkiej Brytanii, Europy i całego świata — oszczędź do 70% dzięki bezinwazyjnemu bondingowi, ręcznie wykonanym licówkom porcelanowym E.max, luksusowemu pobytowi i transferom VIP.',
    'hero.ctaQuote': 'Darmowa Wycena Uśmiechu',
    'hero.ctaExplore': 'Zobacz Zabiegi',
    'hero.onlinePrompt': 'Wolisz e-mail lub kontakt telefoniczny?',
    'hero.onlineLink': 'Poproś o wycenę online →',

    'home.peaceOfMind': 'SPOKÓJ I BEZPIECZEŃSTWO',
    'home.whyChooseTitle': 'Dlaczego warto wybrać naszą klinikę?',
    'home.beforeAfterEyebrow': 'EFEKTY PRZED / PO',
    'home.beforeAfterTitle': 'Metamorfozy Naszych Pacjentów',
    'home.beforeAfterDesc':
      'Zobacz gotowe uśmiechy stworzone w Marrakeszu i odkryj interaktywne porównania Przed i Po w zakładce Efekty.',
    'home.seeAllStories': 'Zobacz wszystkie efekty Przed i Po',
    'home.realPatientsEyebrow': 'EFEKTY KLINICZNE',
    'home.realPatientsTitle': 'Rezultaty Pacjentów',
    'home.viewStories': 'Zobacz Historie i Opinie Pacjentów',
    'home.journeyEyebrow': 'KOMPLEKSOWA OPIEKA',
    'home.journeyTitle': 'Podgląd Twojej Podróży do Marrakeszu',
    'home.journeyDesc':
      'Od przylotu na lotnisko Marrakech Menara (RAK) aż po powrót do domu z nowym uśmiechem — zajmujemy się każdym transferem i wizytą.',
    'home.exploreJourney': 'Poznaj pełny plan Podróży i Klinikę',
    'home.j1Title': 'Powitanie VIP na Lotnisku',
    'home.j1Desc':
      'Prywatny szofer wita Cię na lotnisku Marrakech Menara (RAK) i zawozi bezpośrednio do apartamentu w centrum.',
    'home.j2Title': 'Projekt Uśmiechu i Luksusowy Pobyt',
    'home.j2Desc':
      'Odpocznij podczas 2-dniowego (Bonding) lub 4-dniowego (Licówki E.max) pobytu, gdy nasz zespół stomatologii estetycznej pod kierownictwem Dr Mouada tworzy Twój uśmiech.',
    'home.j3Title': 'Efekt Końcowy i Powrót',
    'home.j3Desc':
      'Polerowanie diamentowe, pisemna gwarancja i prywatny transfer szoferem prosto na lotnisko.',
    'home.ctaBannerTitle': 'Zacznij od darmowej oceny uśmiechu na WhatsApp.',
    'home.ctaBannerDesc':
      'Wyślij zdjęcia uśmiechu lub wypełnij szybki formularz online, aby otrzymać ocenę kliniczną i indywidualną wycenę przed rezerwacją lotu.',
    'home.ctaWhatsapp': 'Wycena na WhatsApp',
    'home.ctaOnline': 'Formularz Online',
    'home.ctaPackages': 'Zobacz Pakiety',

    'treatments.eyebrow': 'NASZE ZABIEGI · MARRAKESZ, MAROKO',
    'treatments.title': 'Bonding Kompozytowy i Licówki E.max w Marrakeszu',
    'treatments.subtitle':
      'Porównaj nasze dwie autorskie metamorfozy uśmiechu dla pacjentów międzynarodowych: delikatny i komfortowy bonding bez szlifowania oraz ręcznie tworzone licówki porcelanowe E.max.',
    'treatments.checkPackages': 'Zobacz Szczegółowe Pakiety',
    'treatments.askWhatsapp': 'Zapytaj na WhatsApp',
    'treatments.onlineQuote': 'Wolisz formularz online? Poproś o wycenę →',
    'treatments.compareTitle': 'Bonding vs. Licówki E.max: Pełne Porównanie Kliniczne',
    'treatments.compareDesc':
      'Przejrzyste zestawienie medyczne dla pacjentów z całego świata, pomagające wybrać najbezpieczniejsze i najtrwalsze rozwiązanie.',

    'packages.eyebrow': 'PAKIETY ALL-INCLUSIVE',
    'packages.title': 'Pakiety Metamorfozy Uśmiechu i Cennik Orientacyjny',
    'packages.subtitle':
      'Orientacyjne ceny początkowe dla pacjentów międzynarodowych obejmujące zabieg, opcje pobytu w centrum Marrakeszu i prywatnego szofera. Loty rezerwowane osobno.',
    'packages.all': 'Wszystkie (6)',
    'packages.full': 'Pełne Pakiety (3)',
    'packages.standard': 'Pakiety Standard (3)',
    'packages.solo': 'Pakiety Solo · 1 Osoba',
    'packages.duo': 'Pakiety Duo · 2 Osoby',
    'packages.trio': 'Pakiety Trio · 3 Osoby',
    'packages.startingFrom': 'Ceny od',
    'packages.perPerson': 'za osobę',
    'packages.total': 'łącznie',
    'packages.groupNote': 'Stawki Duo i Trio to łączne ceny za całą grupę — cena na osobę jest więc jeszcze korzystniejsza niż Solo.',
    'packages.getQuoteWa': 'Uzyskaj Wycenę na WhatsApp',
    'packages.requestOnline': 'Lub poproś o wycenę online →',
    'packages.customTitle': 'Pakiet Indywidualny',
    'packages.customBtn': 'Zapytaj o Pakiet Indywidualny',
    'packages.openCalc': 'Otwórz Kalkulator',
    'packages.calcBannerTitle': 'Szukasz indywidualnej konfiguracji?',
    'packages.calcBannerDesc':
      'Dostosuj zabieg, liczbę osób, noclegi i wycieczki w Marrakeszu w naszym kalkulatorze.',

    'calc.eyebrow': 'KALKULATOR WYCENY',
    'calc.title': 'Oszacuj swój pakiet uśmiechu.',
    'calc.subtitle':
      'Porównaj pakiety Standard (sam zabieg) oraz Full (luksusowy pobyt i transfery VIP). Wszystkie kwoty są orientacyjne — dokładną wycenę potwierdzamy bezpłatnie po ocenie zdjęć.',
    'calc.step1': 'Wybierz Zabieg',
    'calc.step2': 'Liczba Osób',
    'calc.step3': 'Wybierz Poziom Pakietu',
    'calc.step4': 'Prywatne Transfery Szoferem',
    'calc.step5': 'Dodatkowe Wycieczki (Opcjonalnie)',
    'calc.summaryFull': 'Szacowany pakiet na osobę:',
    'calc.summaryStd': 'Szacowany zabieg na osobę:',
    'calc.sendWa': 'Wyślij Plan na WhatsApp',
    'calc.requestOnline': 'Wyślij przez Formularz Online',

    'stories.eyebrow': 'EFEKTY PRZED I PO · MARRAKESZ',
    'stories.title': 'Metamorfozy Bonding i Licówki E.max Przed i Po',
    'stories.subtitle':
      'Rezultaty i doświadczenia pacjentów z całego świata, którzy przylecieli do Marrakeszu po nowy uśmiech.',
    'stories.reviewsTitle': 'Opinie Międzynarodowych Pacjentów',

    'aftercare.eyebrow': 'OPIEKA PO ZABIEGU I GWARANCJA',
    'aftercare.title': 'Opieka Pozabiegowa i Międzynarodowa Gwarancja',
    'aftercare.protocolTitle': 'Międzynarodowy Protokół Bezpieczeństwa',

    'journey.eyebrow': 'MIĘDZYNARODOWY PRZEWODNIK PODRÓŻY · MARRAKESZ',
    'journey.title': 'Turystyka Stomatologiczna w Marrakeszu dla Pacjentów z Całego Świata',
    'journey.flightsTitle': 'Codzienne loty i wygodne połączenia do Marrakeszu (RAK).',
    'journey.flightsDesc':
      'Bezpośrednie loty z Europy i Wielkiej Brytanii oraz wygodne połączenia z Europy, Wielkiej Brytanii i Ameryki Północnej — m.in. z Polski, Hiszpanii, Włoch, Holandii, Francji i Niemiec.',

    'consultation.eyebrow': 'BEZPŁATNA WYCENA I OCENA KLINICZNA',
    'consultation.title': 'Uzyskaj wycenę i zarezerwuj konsultację',
    'consultation.specialCases': 'Wyjątki dla szczególnych potrzeb lub wizyty w weekendy? Napisz na WhatsApp →',

    'faqs.eyebrow': 'INFORMACJE DLA PACJENTÓW',
    'faqs.title': 'Pytania i Odpowiedzi (FAQ) · Bonding i Licówki w Maroku',
    'faqs.specialCases': 'Wyjątki dla szczególnych potrzeb lub wizyty w weekendy? Napisz na WhatsApp →',
  },

  fr: {
    'nav.home': 'Accueil',
    'nav.treatments': 'Traitements',
    'nav.packages': 'Forfaits',
    'nav.calculator': 'Calculateur',
    'nav.stories': 'Résultats',
    'nav.aftercare': 'Suivi & Garantie',
    'nav.journey': 'Séjour & Clinique',
    'nav.consultation': 'Consultation',
    'nav.faqs': 'FAQ',
    'nav.freeConsultation': 'Consultation Gratuite',
    'nav.chatWhatsapp': 'Discuter sur WhatsApp',
    'nav.mobileNote': 'Réponse en moins de 2h • Conciergerie internationale dédiée',

    'hero.eyebrow': 'Votre Sourire. Votre Signature.',
    'hero.title': 'Composite Bonding & Facettes E.max à Marrakech',
    'hero.subtitle':
      'Dentisterie esthétique sur mesure à Marrakech pour une clientèle britannique, européenne et internationale — économisez jusqu’à 70% par rapport aux cliniques privées avec composite sans limage, facettes E.max artisanales, séjour de luxe et chauffeur VIP.',
    'hero.ctaQuote': 'Obtenir un Devis Gratuit',
    'hero.ctaExplore': 'Découvrir les Soins',
    'hero.onlinePrompt': 'Vous préférez l’e-mail ou un rappel ?',
    'hero.onlineLink': 'Demander votre devis en ligne →',

    'home.peaceOfMind': 'SÉRÉNITÉ ABSOLUE',
    'home.whyChooseTitle': 'Pourquoi choisir Dent House ?',
    'home.beforeAfterEyebrow': 'AVANT / APRÈS',
    'home.beforeAfterTitle': 'Transformations de Patients',
    'home.beforeAfterDesc':
      'Découvrez nos sourires réalisés à Marrakech et explorez les comparatifs interactifs Avant / Après dans Histoires & Sourires.',
    'home.seeAllStories': 'Voir tous les Avant / Après',
    'home.realPatientsEyebrow': 'RÉSULTATS PATIENTS',
    'home.realPatientsTitle': 'Résultats Cliniques',
    'home.viewStories': 'Voir les Histoires & Avis Patients',
    'home.journeyEyebrow': 'HOSPITALITÉ SUR MESURE',
    'home.journeyTitle': 'Un Aperçu de Votre Séjour à Marrakech',
    'home.journeyDesc':
      'De votre arrivée à l’aéroport Marrakech Menara (RAK) jusqu’à votre retour, chaque transfert et rendez-vous est organisé.',
    'home.exploreJourney': 'Découvrir le Séjour & la Clinique',
    'home.j1Title': 'Accueil VIP à l’Aéroport',
    'home.j1Desc':
      'Votre chauffeur privé vous accueille à Marrakech Menara (RAK) et vous conduit directement à votre résidence.',
    'home.j2Title': 'Design du Sourire & Séjour',
    'home.j2Desc':
      'Profitez d’un séjour de 2 nuits (Bonding) ou 4 nuits (Facettes E.max) pendant que notre équipe de dentistes esthétiques dirigée par le Dr Mouad conçoit votre sourire.',
    'home.j3Title': 'Révélation & Retour',
    'home.j3Desc':
      'Finitions haute brillance, garantie écrite et transfert privé retour vers l’aéroport.',
    'home.ctaBannerTitle': 'Commencez par une évaluation gratuite sur WhatsApp.',
    'home.ctaBannerDesc':
      'Envoyez des photos de votre sourire ou remplissez notre formulaire rapide pour recevoir l’avis de notre équipe clinique et votre devis personnalisé avant de réserver votre vol.',
    'home.ctaWhatsapp': 'Devis Gratuit WhatsApp',
    'home.ctaOnline': 'Demander en Ligne',
    'home.ctaPackages': 'Voir les Forfaits',

    'treatments.eyebrow': 'NOS SOINS ESTHÉTIQUES · MARRAKECH',
    'treatments.title': 'Composite Bonding & Facettes E.max à Marrakech',
    'treatments.subtitle':
      'Comparez nos deux soins signatures conçus pour nos patients internationaux : composite bonding sans limage et facettes porcelaine E.max artisanales.',
    'treatments.checkPackages': 'Voir les Forfaits Détaillés',
    'treatments.askWhatsapp': 'Poser une Question',
    'treatments.onlineQuote': 'Vous préférez un formulaire ? Demander un devis en ligne →',
    'treatments.compareTitle': 'Composite Bonding vs. Facettes E.max : Comparatif Clinique',
    'treatments.compareDesc':
      'Analyse clinique transparente pour aider chaque patient international à choisir l’option la plus sûre et durable.',

    'packages.eyebrow': 'FORFAITS TOUT COMPRIS',
    'packages.title': 'Forfaits Sourire à Marrakech & Tarifs Indicatifs',
    'packages.subtitle':
      'Tarifs de départ pour patients internationaux incluant votre soin esthétique, l’hébergement central à Marrakech et votre chauffeur privé. Vols réservés séparément.',
    'packages.all': 'Tous les Forfaits (6)',
    'packages.full': 'Forfaits Complets (3)',
    'packages.standard': 'Forfaits Standard (3)',
    'packages.solo': 'Forfaits Solo · 1 Personne',
    'packages.duo': 'Forfaits Duo · 2 Personnes',
    'packages.trio': 'Forfaits Trio · 3 Personnes',
    'packages.startingFrom': 'À partir de',
    'packages.perPerson': 'par personne',
    'packages.total': 'total',
    'packages.groupNote': 'Les tarifs Duo et Trio sont les totaux pour le groupe de deux ou trois personnes. Le prix individuel est donc plus avantageux que le Solo.',
    'packages.getQuoteWa': 'Obtenir mon Devis WhatsApp',
    'packages.requestOnline': 'Ou demander en ligne →',
    'packages.customTitle': 'Forfait Sur Mesure',
    'packages.customBtn': 'Demander un Forfait Sur Mesure',
    'packages.openCalc': 'Ouvrir le Calculateur',
    'packages.calcBannerTitle': 'Vous souhaitez un programme personnalisé ?',
    'packages.calcBannerDesc':
      'Personnalisez votre soin, le nombre de personnes, les nuits supplémentaires et les excursions à Marrakech.',

    'calc.eyebrow': 'CALCULATEUR D’ESTIMATION',
    'calc.title': 'Estimez votre forfait sourire.',
    'calc.subtitle':
      'Comparez nos forfaits Standard (soin uniquement) et Complets (séjour luxe & transferts VIP). Tous les prix sont indicatifs et confirmés gratuitement après examen clinique.',
    'calc.step1': 'Choisissez votre Soin',
    'calc.step2': 'Nombre de Participants',
    'calc.step3': 'Choisissez le Niveau du Forfait',
    'calc.step4': 'Transferts Chauffeur Privé',
    'calc.step5': 'Excursions (Optionnel)',
    'calc.summaryFull': 'Estimation forfait par personne :',
    'calc.summaryStd': 'Estimation soin seul par personne :',
    'calc.sendWa': 'Recevoir mon Devis sur WhatsApp',
    'calc.requestOnline': 'Demander mon Devis en Ligne',

    'stories.eyebrow': 'RÉSULTATS AVANT & APRÈS · MARRAKECH',
    'stories.title': 'Résultats Avant & Après Composite Bonding et Facettes E.max',
    'stories.subtitle':
      'Résultats authentiques et témoignages de patients internationaux venus à Marrakech pour transformer leur sourire.',
    'stories.reviewsTitle': 'Ce que Disent Nos Patients Internationaux',

    'aftercare.eyebrow': 'SUIVI POST-SOIN & GARANTIES OFFICIELLES',
    'aftercare.title': 'Suivi Esthétique & Garantie Internationale',
    'aftercare.protocolTitle': 'Protocole Sérénité Internationale',

    'journey.eyebrow': 'SÉJOUR DENTAIRE INTERNATIONAL · MARRAKECH',
    'journey.title': 'Tourisme Dentaire à Marrakech pour Patients Internationaux',
    'journey.flightsTitle': 'Vols et connexions faciles chaque jour vers Marrakech (RAK).',
    'journey.flightsDesc':
      'Vols directs depuis l’Europe et le Royaume-Uni, et connexions faciles depuis l’Europe, le Royaume-Uni et l’Amérique du Nord (Pologne, Espagne, Italie, Pays-Bas, France, Allemagne).',

    'consultation.eyebrow': 'DEVIS PERSONNALISÉ & ÉVALUATION GRATUITE',
    'consultation.title': 'Obtenez votre devis exact et réservez votre consultation',
    'consultation.specialCases': 'Cas particuliers ou exceptions le week-end ? Cliquez sur WhatsApp →',

    'faqs.eyebrow': 'INFORMATIONS PATIENTS · INTERNATIONAL',
    'faqs.title': 'Questions Fréquentes · Bonding & Facettes à Marrakech',
    'faqs.specialCases': 'Exceptions pour besoins spécifiques ou demandes le week-end ? Cliquez sur WhatsApp →',
  },

  es: {
    'nav.home': 'Inicio',
    'nav.treatments': 'Tratamientos',
    'nav.packages': 'Paquetes',
    'nav.calculator': 'Calculadora',
    'nav.stories': 'Resultados',
    'nav.aftercare': 'Garantía y Cuidado',
    'nav.journey': 'Viaje y Clínica',
    'nav.consultation': 'Consulta',
    'nav.faqs': 'FAQ',
    'nav.freeConsultation': 'Consulta Gratuita',
    'nav.chatWhatsapp': 'Chatear en WhatsApp',
    'nav.mobileNote': 'Respuesta en 2 horas • Conserjería internacional dedicada',

    'hero.eyebrow': 'Tu Sonrisa. Tu Sello.',
    'hero.title': 'Composite Bonding y Carillas E.max en Marrakech',
    'hero.subtitle':
      'Odontología estética a medida en Marrakech para pacientes de Reino Unido, Europa y todo el mundo — ahorra hasta un 70% frente a clínicas privadas con composite sin tallado, carillas E.max artesanales, estancia de lujo y traslados VIP.',
    'hero.ctaQuote': 'Solicitar Presupuesto Gratis',
    'hero.ctaExplore': 'Ver Tratamientos',
    'hero.onlinePrompt': '¿Prefieres correo o llamada?',
    'hero.onlineLink': 'Solicita tu presupuesto online →',

    'home.peaceOfMind': 'TRANQUILIDAD TOTAL',
    'home.whyChooseTitle': '¿Por qué elegir nuestra clínica?',
    'home.beforeAfterEyebrow': 'ANTES / DESPUÉS',
    'home.beforeAfterTitle': 'Transformaciones de Pacientes',
    'home.beforeAfterDesc':
      'Explora sonrisas terminadas en Marrakech y descubre los comparativos interactivos Antes y Después en Casos de Sonrisa.',
    'home.seeAllStories': 'Ver todos los Antes y Después',
    'home.realPatientsEyebrow': 'RESULTADOS CLÍNICOS',
    'home.realPatientsTitle': 'Resultados de Pacientes',
    'home.viewStories': 'Ver Historias y Reseñas de Pacientes',
    'home.journeyEyebrow': 'HOSPITALIDAD SIN ESTRÉS',
    'home.journeyTitle': 'Un Vistazo a Tu Viaje a Marrakech',
    'home.journeyDesc':
      'Desde tu llegada al aeropuerto Marrakech Menara (RAK) hasta tu regreso a casa con tu nueva sonrisa, coordinamos cada detalle.',
    'home.exploreJourney': 'Ver Viaje Completo y Clínica',
    'home.j1Title': 'Bienvenida VIP en el Aeropuerto',
    'home.j1Desc':
      'Nuestro chófer privado te recibe en el aeropuerto Marrakech Menara (RAK) y te lleva directo a tu alojamiento.',
    'home.j2Title': 'Diseño de Sonrisa y Estancia de Lujo',
    'home.j2Desc':
      'Relájate 2 noches (Bonding) o 4 noches (Carillas E.max) mientras nuestro equipo de odontología estética liderado por el Dr. Mouad diseña tu sonrisa a medida.',
    'home.j3Title': 'Resultado Final y Regreso',
    'home.j3Desc':
      'Pulido de alto brillo, garantía por escrito y traslado privado de vuelta al aeropuerto.',
    'home.ctaBannerTitle': 'Empieza con una valoración gratuita por WhatsApp.',
    'home.ctaBannerDesc':
      'Envía fotos de tu sonrisa o completa nuestro formulario rápido para recibir una evaluación clínica y presupuesto personalizado antes de reservar tu vuelo.',
    'home.ctaWhatsapp': 'Presupuesto Gratis WhatsApp',
    'home.ctaOnline': 'Solicitar Online',
    'home.ctaPackages': 'Ver Paquetes',

    'treatments.eyebrow': 'NUESTROS TRATAMIENTOS · MARRAKECH',
    'treatments.title': 'Composite Bonding y Carillas E.max en Marrakech',
    'treatments.subtitle':
      'Compara nuestros dos tratamientos estrella para pacientes internacionales: composite bonding sin tallado y carillas de porcelana E.max hechas a mano.',
    'treatments.checkPackages': 'Ver Paquetes Detallados',
    'treatments.askWhatsapp': 'Consultar por WhatsApp',
    'treatments.onlineQuote': '¿Prefieres formulario? Solicita tu presupuesto online →',
    'treatments.compareTitle': 'Composite Bonding vs. Carillas E.max: Comparativa Clínica',
    'treatments.compareDesc':
      'Desglose clínico transparente para ayudar a pacientes internacionales a elegir la opción más segura y duradera.',

    'packages.eyebrow': 'PAQUETES TODO INCLUIDO',
    'packages.title': 'Paquetes de Diseño de Sonrisa en Marrakech y Precios Orientativos',
    'packages.subtitle':
      'Precios orientativos para pacientes internacionales con tratamiento estético, opciones de estancia en el centro de Marrakech y chófer privado. Vuelos reservados aparte.',
    'packages.all': 'Todos (6)',
    'packages.full': 'Paquetes Completos (3)',
    'packages.standard': 'Paquetes Estándar (3)',
    'packages.solo': 'Paquetes Solo · 1 Persona',
    'packages.duo': 'Paquetes Dúo · 2 Personas',
    'packages.trio': 'Paquetes Trío · 3 Personas',
    'packages.startingFrom': 'Desde',
    'packages.perPerson': 'por persona',
    'packages.total': 'total',
    'packages.groupNote': 'Las tarifas Dúo y Trío son precios totales de grupo — por lo que el precio por persona es aún más ventajoso que Solo.',
    'packages.getQuoteWa': 'Pedir Presupuesto en WhatsApp',
    'packages.requestOnline': 'O solicitar online →',
    'packages.customTitle': 'Paquete Personalizado',
    'packages.customBtn': 'Consultar Paquete Personalizado',
    'packages.openCalc': 'Abrir Calculadora',
    'packages.calcBannerTitle': '¿Buscas un plan personalizado?',
    'packages.calcBannerDesc':
      'Personaliza tratamiento, número de pacientes, noches extra y excursiones en Marrakech.',

    'calc.eyebrow': 'CALCULADORA DE ESTIMACIÓN',
    'calc.title': 'Calcula tu paquete de sonrisa.',
    'calc.subtitle':
      'Compara paquetes Estándar (solo tratamiento) y Completos (estancia de lujo y traslados VIP). Todos los precios son orientativos y se confirman gratis tras valorar tus fotos.',
    'calc.step1': 'Selecciona el Tratamiento',
    'calc.step2': '¿Quiénes viajan?',
    'calc.step3': 'Elige la Modalidad del Paquete',
    'calc.step4': 'Traslados con Chófer Privado',
    'calc.step5': 'Excursiones (Opcional)',
    'calc.summaryFull': 'Estimación por persona (paquete completo):',
    'calc.summaryStd': 'Estimación por persona (solo tratamiento):',
    'calc.sendWa': 'Enviar Plan a WhatsApp',
    'calc.requestOnline': 'Solicitar Presupuesto Online',

    'stories.eyebrow': 'RESULTADOS ANTES Y DESPUÉS · MARRAKECH',
    'stories.title': 'Resultados de Composite Bonding y Carillas E.max',
    'stories.subtitle':
      'Resultados y experiencias de pacientes internacionales que viajaron a Marrakech para renovar su sonrisa.',
    'stories.reviewsTitle': 'Qué Dicen Nuestros Pacientes Internacionales',

    'aftercare.eyebrow': 'CUIDADO POSTERIOR Y GARANTÍAS OFICIALES',
    'aftercare.title': 'Cuidado Posterior y Garantía Internacional',
    'aftercare.protocolTitle': 'Protocolo de Tranquilidad Internacional',

    'journey.eyebrow': 'GUÍA DE VIAJE INTERNACIONAL · MARRAKECH',
    'journey.title': 'Turismo Dental en Marrakech para Pacientes Internacionales',
    'journey.flightsTitle': 'Vuelos diarios y conexiones cómodas a Marrakech (RAK).',
    'journey.flightsDesc':
      'Vuelos directos en Europa y Reino Unido y conexiones cómodas desde Europa, Reino Unido y Norteamérica (Polonia, España, Italia, Países Bajos, Francia, Alemania).',

    'consultation.eyebrow': 'PRESUPUESTO GRATIS Y VALORACIÓN CLÍNICA',
    'consultation.title': 'Obtén tu presupuesto exacto y reserva tu consulta',
    'consultation.specialCases': 'Hacemos excepciones para casos especiales y fines de semana — clic en WhatsApp →',

    'faqs.eyebrow': 'INFORMACIÓN PARA PACIENTES · INTERNACIONAL',
    'faqs.title': 'Preguntas Frecuentes · Bonding y Carillas en Marruecos',
    'faqs.specialCases': '¿Casos especiales o citas en fin de semana? Excepciones disponibles en WhatsApp →',
  },
};

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: (key: string) => string;
  tr: (en: string, pl: string, fr: string, es: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => { },
  t: (key: string) => TRANSLATIONS.en[key] ?? key,
  tr: (en: string) => en,
});

const STORAGE_KEY = 'denthouse_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>('en');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved && ['en', 'pl', 'fr', 'es'].includes(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setLang = (code: LanguageCode) => {
    setLangState(code);
    if (typeof window !== 'undefined') {
      document.documentElement.lang = code;
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // Ignore storage write errors
      }
    }
  };

  const t = (key: string) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;

  const tr = (en: string, pl: string, fr: string, es: string) => {
    if (lang === 'pl') return pl;
    if (lang === 'fr') return fr;
    if (lang === 'es') return es;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
