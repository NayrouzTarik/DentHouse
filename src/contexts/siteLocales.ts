import type { LanguageCode } from './LanguageContext';
import { FAQS, EXTRAS_OPTIONS, type SmilePackage } from '../data/dentHouseData';

interface FaqItem {
  q: string;
  a: string;
}

const FAQS_LOCALIZED: Record<Exclude<LanguageCode, 'en'>, FaqItem[]> = {
  pl: [
    {
      q: 'Czy bonding kompozytowy w Maroku jest bezpieczny dla pacjentów zagranicznych?',
      a: 'Tak. W Dent House Marrakech wszystkie zabiegi wykonują licencjonowani lekarze dentyści zarejestrowani w Ordre National des Médecins Dentistes du Maroc, zgodnie z rygorystycznymi międzynarodowymi standardami higieny. Stosujemy wyłącznie wysokiej klasy kompozyt estetyczny oraz ręcznie wykonywane licówki porcelanowe E.max wraz z indywidualnym projektowaniem uśmiechu.'
    },
    {
      q: 'Czy szlifujecie zdrowe zęby przed bondingiem lub licówkami?',
      a: 'Zakres przygotowania zęba zależy od wybranego zabiegu. Direct Composite Bonding wymaga zero wiercenia i zero szlifowania zdrowego szkliwa — kompozyt estetyczny nakładany jest addytywnie na ząb. Ręcznie wykonywane licówki porcelanowe E.max to inna procedura: wymagają minimalnej, konserwatywnej preparacji powierzchniowej (zwykle 0,2–0,3 mm wyłącznie w zewnętrznej warstwie szkliwa, nigdy agresywnego szlifowania), aby licówka przylegała idealnie i chroniła żywotność zęba.'
    },
    {
      q: 'Ile kosztuje pełny zestaw bondingu lub licówek E.max w Marrakeszu?',
      a: 'Pełny zestaw Direct Composite Bonding (do 20 zębów) zaczyna się od £1,299 za sam zabieg lub od £1,499 z 2-dniowym pobytem i transferami VIP. Licówki porcelanowe E.max (do 20 zębów) zaczynają się od £3,000 za sam zabieg lub od £3,450 z 4-nocnym pobytem i prywatnymi transferami — nawet do 70% taniej niż w klinikach w Europie i USA.'
    },
    {
      q: 'Ile nocy muszę spędzić w Marrakeszu przy przylocie z zagranicy?',
      a: 'Bonding kompozytowy kończymy podczas jednej wizyty w ramach 2-nocnego pobytu. Ręcznie wykonywane licówki E.max wymagają 4 nocy, aby przeprowadzić projekt uśmiechu, warstwową ceramikę w laboratorium, przymiarkę i końcowe osadzenie. Codzienne bezpośrednie loty z Europy i Wielkiej Brytanii oraz wygodne połączenia z Europy, Wielkiej Brytanii i Ameryki Północnej docierają do Marrakeszu (RAK).'
    },
    {
      q: 'Jak naturalne i trwałe są bonding oraz licówki porcelanowe E.max?',
      a: 'Każdy uśmiech tworzymy z naturalną przeziernością zamiast sztucznego efektu. Bonding kompozytowy utrzymuje się 5–7 lat i jest w 100% naprawialny w fotelu. Licówki E.max są odporne na przebarwienia po kawie i winie oraz służą 10–15 lat.'
    },
    {
      q: 'Co się stanie, jeśli po powrocie do domu będę potrzebować korekty?',
      a: 'Każdy pacjent otrzymuje cyfrową dokumentację medyczną ułatwiającą opiekę w dowolnym gabinecie na świecie. Bonding obejmuje 1-roczną gwarancję i bezpłatny przegląd po 6 miesiącach; licówki E.max mają 5-letnią kompleksową gwarancję oraz bezpośrednie wsparcie lekarza na WhatsApp.'
    },
    {
      q: 'Czy loty są wliczone w cenę pakietów?',
      a: 'Nie. Bilety lotnicze rezerwowane są samodzielnie przez pacjenta, co pozwala wybrać najkorzystniejsze połączenia do Marrakeszu (RAK). Prywatne transfery z lotniska i do kliniki w Marrakeszu są częścią naszych pełnych pakietów.'
    },
    {
      q: 'Jakie zabiegi oferujecie w Dent House Marrakech?',
      a: 'Naszą specjalnością są metamorfozy uśmiechu: Direct Composite Bonding (pakiet 2-nocny) oraz ręczne licówki porcelanowe E.max (pakiet 4-nocny). Wykonujemy również implanty szwajcarskie i niemieckie, odbudowy całego łuku, korony cyrkonowe i E.max, leczenie kanałowe, plastykę dziąseł oraz laserowe wybielanie.'
    },
    {
      q: 'Jak działa zakwaterowanie w Marrakeszu? Czy mogę zabrać osoby towarzyszące?',
      a: 'Wszystkie nasze apartamenty znajdują się w centrum Marrakeszu, blisko kliniki i restauracji. Możesz przyjechać z partnerem lub znajomymi. Skontaktuj się z nami na WhatsApp, aby dopasować pobyt do Twoich potrzeb.'
    },
    {
      q: 'Jak wyglądają transfery, jeśli sam rezerwuję hotel?',
      a: 'Przy samodzielnym zakwaterowaniu nasz prywatny kierowca odbiera Cię z Twojego hotelu na wszystkie wizyty w klinice i odwozi z powrotem. Transfery lotniskowe są wliczone w pakiety z pobytem — w razie szczególnych potrzeb napisz do nas na WhatsApp.'
    },
    {
      q: 'Dlaczego pakiety Duo i Trio są tak opłacalne?',
      a: 'Duo zapewnia 15% zniżki grupowej na leczenie dla 2 osób, a Trio 20% zniżki dla 3 osób (oraz niższy koszt przeliczony na osobę). Wspólne zakwaterowanie w centrum i transfery dodatkowo obniżają całkowity koszt wyjazdu.'
    },
    {
      q: 'Czy wykonujecie laserową korektę dziąseł lub wybielanie laserowe?',
      a: 'Zależy to od indywidualnej oceny klinicznej oraz Twoich oczekiwań. Podczas konsultacji online nasz zespół ocenia linię dziąseł i odcień szkliwa, aby dobrać najlepsze rozwiązanie.'
    },
    {
      q: 'Dlaczego pacjenci z Wielkiej Brytanii, Europy i USA wybierają Marrakesz zamiast „tureckich zębów”?',
      a: 'W przeciwieństwie do masowych klinik w Turcji, które agresywnie szlifują zdrowe zęby pod korony, Dent House Marrakech wyraźnie rozróżnia bezpieczne opcje: Direct Composite Bonding odbywa się bez żadnego wiercenia szkliwa, a ręcznie wykonywane licówki porcelanowe E.max wymagają jedynie minimalnej preparacji powierzchniowej (zwykle 0,2–0,3 mm w obrębie szkliwa) — zaledwie 3–4 godziny lotu z Londynu i stolic Europy (z wygodnymi połączeniami z Ameryki Północnej).'
    },
    {
      q: 'Ile oszczędzam na bondingu i licówkach w porównaniu z cenami w Wielkiej Brytanii (£), Europie (€) i USA ($)?',
      a: 'Pacjenci zazwyczaj oszczędzają do 70% w porównaniu z prywatnymi klinikami w Londynie (£), Europie Zachodniej (€) i Stanach Zjednoczonych ($), z 2–4 noclegami w luksusowym hotelu i transferami VIP z lotniska w cenie.'
    },
  ],
  fr: [
    {
      q: 'Le composite bonding au Maroc est-il sûr pour les patients internationaux ?',
      a: "Oui. Chez Dent House Marrakech, tous les soins esthétiques sont réalisés par des chirurgiens-dentistes diplômés inscrits à l'Ordre National des Médecins Dentistes du Maroc, selon des protocoles d'hygiène internationaux stricts. Nous utilisons uniquement des résines composites esthétiques haut de gamme et des facettes en porcelaine E.max façonnées à la main."
    },
    {
      q: 'Taillez-vous les dents saines pour les facettes ou le bonding ?',
      a: 'La préparation dépend du traitement choisi. Le Composite Bonding Direct ne nécessite aucun fraisage ni taillage de l’émail sain : la résine esthétique est sculptée de manière additive sur la dent. Les facettes en porcelaine E.max artisanales sont différentes : elles requièrent une préparation pelliculaire minimale et conservatrice (généralement 0,2 à 0,3 mm dans l’émail externe uniquement, jamais de meulage agressif), afin que la céramique s’ajuste parfaitement tout en préservant la vitalité dentaire.'
    },
    {
      q: 'Quel est le tarif d’un traitement complet Composite Bonding ou facettes E.max à Marrakech ?',
      a: 'Le Composite Bonding complet (jusqu’à 20 dents) démarre à £1,299 pour les soins seuls, ou £1,499 avec 2 nuits de séjour et transferts VIP. Les facettes E.max artisanales (jusqu’à 20 dents) démarrent à £3,000 en soins seuls, ou £3,450 avec 4 nuits et transferts privés — jusqu’à 70% d’économie.'
    },
    {
      q: 'Combien de nuits faut-il rester à Marrakech depuis l’étranger ?',
      a: 'Le Composite Bonding est achevé en une seule séance clinique lors d’un séjour de 2 nuits. Les facettes en porcelaine E.max demandent 4 nuits pour le design du sourire, le travail artisanal de céramique, l’essayage et la pose finale. Des vols directs européens et britanniques ainsi que des connexions faciles depuis l’Europe, le Royaume-Uni et l’Amérique du Nord arrivent chaque jour à Marrakech (RAK).'
    },
    {
      q: 'Les résultats du composite bonding et des facettes E.max sont-ils naturels et durables ?',
      a: 'Chaque sourire est conçu pour un rendu authentique et translucide, jamais artificiel. Le bonding dure 5 à 7 ans et reste 100% réparable au fauteuil. Les facettes E.max sont non poreuses, résistantes aux taches (café, thé, vin) et durent 10 à 15 ans.'
    },
    {
      q: 'Que se passe-t-il si j’ai besoin d’une retouche une fois rentré(e) chez moi ?',
      a: 'Chaque patient quitte Marrakech avec son dossier clinique numérique complet permettant un suivi fluide partout dans le monde. Le bonding inclut une garantie de 1 an et un contrôle + polissage diamant offert à 6 mois ; les facettes E.max bénéficient d’une garantie complète de 5 ans et d’un accès WhatsApp direct avec l’équipe clinique.'
    },
    {
      q: 'Les billets d’avion sont-ils inclus dans les forfaits ?',
      a: 'Non. Les vols sont réservés librement par le patient afin de choisir ses meilleurs horaires vers Marrakech Menara (RAK). Tous vos transferts privés avec chauffeur à Marrakech sont inclus dans nos forfaits avec séjour.'
    },
    {
      q: 'Quels soins proposez-vous chez Dent House Marrakech ?',
      a: 'Nos spécialités phares sont les relookings du sourire : Composite Bonding Direct (séjour 2 nuits) et Facettes Porcelaine E.max artisanales (séjour 4 nuits). Nous réalisons également implants suisses et allemands, réhabilitations complètes, couronnes Zircone et E.max, endodontie, plastie gingivale et blanchiment laser.'
    },
    {
      q: 'Comment fonctionne l’hébergement à Marrakech ? Puis-je venir accompagné(e) ?',
      a: 'Tous nos hébergements partenaires se situent en plein centre de Marrakech, à proximité des restaurants et de la clinique. Vous pouvez voyager avec un proche ou des amis. Contactez notre conciergerie WhatsApp pour personnaliser votre séjour.'
    },
    {
      q: 'Comment se déroulent les transferts si je réserve mon propre hôtel ?',
      a: 'Si vous gérez votre hébergement, notre chauffeur privé assure vos trajets aller-retour entre votre hôtel et la clinique pour chaque rendez-vous. Les transferts aéroport sont réservés aux forfaits avec hébergement inclus ; n’hésitez pas à nous écrire sur WhatsApp pour toute demande particulière.'
    },
    {
      q: 'Pourquoi les formules Duo et Trio sont-elles si avantageuses ?',
      a: 'La formule Duo offre -15% de remise groupe sur les soins pour 2 personnes, et la formule Trio -20% pour 3 personnes (réduisant nettement le tarif par personne), tout en partageant hébergement central et transferts VIP.'
    },
    {
      q: 'Proposez-vous le remodelage gingival au laser ou le blanchiment laser ?',
      a: 'Oui, selon votre évaluation clinique et vos objectifs esthétiques. Lors de votre consultation digitale, notre équipe examine la ligne gingivale et la teinte naturelle pour vous conseiller la meilleure approche.'
    },
    {
      q: 'Pourquoi les patients du Royaume-Uni, d’Europe et des États-Unis choisissent Marrakech plutôt que les « dents de Turquie » ?',
      a: 'Contrairement aux cliniques à haut volume en Turquie qui meulent agressivement les dents saines pour poser des couronnes, Dent House Marrakech distingue deux protocoles conservateurs : le Composite Bonding Direct se fait sans aucun fraisage de l’émail, tandis que nos facettes en porcelaine E.max artisanales nécessitent uniquement une préparation minimale en surface (0,2 à 0,3 mm dans l’émail) — à 3–4 heures de vol de Londres et des capitales européennes (connexions faciles depuis l’Amérique du Nord).'
    },
    {
      q: 'Combien puis-je économiser sur le Bonding et les Facettes par rapport au Royaume-Uni (£), à l’Europe (€) et aux États-Unis ($) ?',
      a: 'Nos patients économisent généralement jusqu’à 70% par rapport aux cliniques privées de Londres (£), d’Europe occidentale (€) et des États-Unis ($), avec un séjour de 2 à 4 nuits en hôtel de luxe et les transferts VIP aéroport inclus.'
    },
  ],
  es: [
    {
      q: '¿Es seguro el composite bonding en Marruecos para pacientes internacionales?',
      a: 'Sí. En Dent House Marrakech todos los tratamientos los realizan dentistas estéticos colegiados en la Ordre National des Médecins Dentistes du Maroc siguiendo estrictos estándares internacionales de higiene. Usamos resina compuesta estética de alta gama y carillas artesanales E.max con diseño digital de sonrisa.'
    },
    {
      q: '¿Talláis o desgastáis dientes sanos para carillas o bonding?',
      a: 'La preparación dental depende del tratamiento elegido. El Composite Bonding Directo no requiere ningún taladrado ni desgaste del esmalte sano: la resina se esculpe de forma aditiva sobre el diente. Las carillas de porcelana E.max artesanales son un procedimiento distinto: requieren una preparación superficial mínima y conservadora (normalmente 0,2–0,3 mm solo en el esmalte externo, nunca tallados agresivos), para que cada lámina encaje con precisión protegiendo el nervio dental.'
    },
    {
      q: '¿Cuánto cuesta un juego completo de bonding o carillas E.max en Marrakech?',
      a: 'Un juego completo de Composite Bonding Directo (hasta 20 dientes) empieza desde £1,299 solo tratamiento, o desde £1,499 con estancia de 2 noches y traslados VIP. Las carillas E.max (hasta 20 dientes) empiezan desde £3,000 solo tratamiento, o desde £3,450 con 4 noches de estancia y traslados.'
    },
    {
      q: '¿Cuántas noches necesito en Marrakech al viajar desde el extranjero?',
      a: 'El Composite Bonding se completa en 1 visita clínica durante una estancia de 2 noches. Las carillas artesanales de porcelana E.max requieren 4 noches para diseño de sonrisa, cerámica de laboratorio, prueba y cementado final. Hay vuelos directos en Europa y Reino Unido y conexiones cómodas desde Europa, Reino Unido y Norteamérica a Marrakech (RAK).'
    },
    {
      q: '¿Qué tan naturales y duraderos son el bonding y las carillas E.max?',
      a: 'Cada sonrisa se diseña con translucidez natural, nunca artificial. El bonding dura entre 5 y 7 años y es 100% reparable en consulta. Las carillas E.max resisten manchas de café o vino y duran de 10 a 15 años.'
    },
    {
      q: '¿Qué pasa si necesito un retoque al volver a mi país?',
      a: 'Cada paciente regresa con su historial clínico digital detallado para que cualquier dentista del mundo pueda realizar el mantenimiento fácilmente. El bonding incluye 1 año de garantía y revisión + pulido gratis a los 6 meses; las carillas E.max cuentan con garantía completa de 5 años y soporte clínico directo por WhatsApp.'
    },
    {
      q: '¿Están incluidos los vuelos en los paquetes dentales?',
      a: 'No. Los vuelos los reserva el paciente por separado para elegir las mejores tarifas hacia Marrakech Menara (RAK). Los traslados privados con chófer en Marrakech están incluidos en todos los paquetes con estancia.'
    },
    {
      q: '¿Qué tratamientos ofrecéis en Dent House Marrakech?',
      a: 'Nuestra especialidad principal son las transformaciones completas: Composite Bonding Directo (estancia 2 noches) y Carillas de Porcelana E.max artesanales (estancia 4 noches). Además realizamos implantes suizos y alemanes, rehabilitaciones completas, coronas de zirconia/E.max, endodoncia, contorno gingival y blanqueamiento láser.'
    },
    {
      q: '¿Cómo funciona el alojamiento en Marrakech? ¿Puedo llevar acompañantes?',
      a: 'Nuestros alojamientos asociados están en el centro de Marrakech, cerca de restaurantes y de la clínica. Puedes viajar con pareja o amigos; escribe por WhatsApp a nuestra conserjería para adaptarlo a tu viaje.'
    },
    {
      q: '¿Cómo funcionan los traslados si reservo mi propio alojamiento?',
      a: 'Si reservas tu hotel o riad por tu cuenta, nuestro chófer privado cubre todos los trayectos entre tu alojamiento y la clínica para tus citas. Los traslados de aeropuerto están reservados para paquetes con estancia incluida.'
    },
    {
      q: '¿Por qué los planes Dúo y Trío ahorran tanto?',
      a: 'Dúo aplica un 15% de descuento grupal en tratamientos para 2 personas y Trío un 20% para 3 personas, reduciendo claramente el coste por persona al compartir estancia céntrica y traslados VIP.'
    },
    {
      q: '¿Ofrecéis contorno de encías o blanqueamiento con láser?',
      a: 'Sí, según valoración clínica individual y tus preferencias. Durante la consulta digital revisamos la línea gingival y el tono natural para recomendarte el enfoque óptimo.'
    },
    {
      q: '¿Por qué los pacientes de Reino Unido, Europa y EE. UU. eligen Marrakech frente a los “dientes de Turquía”?',
      a: 'A diferencia de clínicas de alto volumen en Turquía que desgastan agresivamente los dientes para colocar coronas, Dent House Marrakech diferencia dos opciones conservadoras: el Composite Bonding Directo no requiere ningún taladrado del esmalte, mientras que nuestras carillas de porcelana E.max artesanales solo necesitan una preparación mínima en superficie (0,2–0,3 mm en esmalte), a solo 3–4 horas de vuelo desde Londres y las principales capitales europeas (con cómodas conexiones desde Norteamérica).'
    },
    {
      q: '¿Cuánto ahorro en Composite Bonding y Carillas frente a precios en Reino Unido (£), Europa (€) y EE. UU. ($)?',
      a: 'Los pacientes suelen ahorrar hasta un 70% en comparación con clínicas privadas de Londres (£), Europa Occidental (€) y Estados Unidos ($), incluyendo estancia de 2 a 4 noches en hotel de lujo y traslados VIP al aeropuerto.'
    },
  ],
};

export function getTranslatedFaqs(lang: LanguageCode) {
  if (lang === 'en') return FAQS;
  const translated = FAQS_LOCALIZED[lang];
  return FAQS.map((item, idx) => translated[idx] ?? item);
}

const EXTRAS_LOCALIZED: Record<Exclude<LanguageCode, 'en'>, Record<string, { name: string; description: string }>> = {
  pl: {
    'medina-tour': {
      name: 'Zwiedzanie Medyny i Suków z Przewodnikiem',
      description: 'Prywatny kierowca do Medyny i spacer z przewodnikiem po historycznych uliczkach, Pałacu Bahia i tradycyjnych sukach.',
    },
    'agafay-tour': {
      name: 'Zachód Słońca i Kolacja na Pustyni Agafay',
      description: 'Prywatny przejazd na pustynię Agafay na kolację przy zachodzie słońca z tradycyjnym marokańskim tadżinem.',
    },
    'atlas-tour': {
      name: 'Góry Atlas i Dolina Ourika (Cały Dzień)',
      description: 'Prywatna wycieczka widokowa przez Wysoki Atlas, berberyjskie wioski i malownicze wodospady.',
    },
  },
  fr: {
    'medina-tour': {
      name: 'Visite Guidée de la Médina & des Souks',
      description: 'Chauffeur privé jusqu’à la Médina et visite guidée des quartiers historiques, du Palais Bahia et des souks artisanaux.',
    },
    'agafay-tour': {
      name: 'Coucher de Soleil & Dîner dans le Désert d’Agafay',
      description: 'Trajet privé vers le désert minéral d’Agafay pour un dîner marocain traditionnel face au coucher du soleil.',
    },
    'atlas-tour': {
      name: 'Excursion Montagnes de l’Atlas & Vallée de l’Ourika',
      description: 'Journée privée panoramique au cœur du Haut Atlas, villages berbères et cascades.',
    },
  },
  es: {
    'medina-tour': {
      name: 'Tour Guiado por la Medina y Zocos',
      description: 'Traslado privado a la Medina con recorrido guiado por los barrios históricos, el Palacio Bahía y zocos artesanales.',
    },
    'agafay-tour': {
      name: 'Atardecer y Cena en el Desierto de Agafay',
      description: 'Traslado privado al desierto de piedra de Agafay para disfrutar de una cena tradicional marroquí al atardecer.',
    },
    'atlas-tour': {
      name: 'Excursión a las Montañas del Atlas y Valle de Ourika',
      description: 'Excursión privada de un día por el Alto Atlas, pueblos bereberes y cascadas.',
    },
  },
};

export function getTranslatedExtra(lang: LanguageCode, extra: (typeof EXTRAS_OPTIONS)[number]) {
  if (lang === 'en') return { name: extra.name, description: extra.description };
  return EXTRAS_LOCALIZED[lang][extra.id] ?? { name: extra.name, description: extra.description };
}

const PACKAGE_STRINGS: Record<Exclude<LanguageCode, 'en'>, Record<string, string>> = {
  pl: {
    'Solo · Standard': 'Solo · Standard',
    'Solo · Full Package': 'Solo · Pełny Pakiet',
    'Duo · Standard': 'Duo · Standard',
    'Duo · Full Package': 'Duo · Pełny Pakiet',
    'Duo · Standard (-15%)': 'Duo · Standard (-15%)',
    'Duo · Full Package (-15%)': 'Duo · Pełny Pakiet (-15%)',
    'Trio · Standard': 'Trio · Standard',
    'Trio · Full Package': 'Trio · Pełny Pakiet',
    'Trio · Standard (-20%)': 'Trio · Standard (-20%)',
    'Trio · Full Package (-20%)': 'Trio · Pełny Pakiet (-20%)',
    'Standard Package': 'Pakiet Standard',
    'Package 2 · Full Package': 'Pełny Pakiet Solo',
    'Standard Duo Package': 'Pakiet Standard Duo',
    'Duo Full Package': 'Pełny Pakiet Duo',
    'Standard Trio Package': 'Pakiet Standard Trio',
    'Trio Full Package': 'Pełny Pakiet Trio',
    'Standard E.max Package': 'Pakiet Standard E.max',
    'E.max Solo Smile Holiday': 'Pełny Pakiet E.max Solo',
    'Standard Duo E.max Package': 'Pakiet Standard Duo E.max',
    'E.max Duo Smile Holiday': 'Pełny Pakiet E.max Duo',
    'Standard Trio E.max Package': 'Pakiet Standard Trio E.max',
    'E.max Trio Smile Holiday': 'Pełny Pakiet E.max Trio',
    'Treatment Only': 'Tylko Zabieg',
    '2 Nights Luxury Stay': '2 Noce Luksusowego Pobytu',
    'Treatment Only · 2 People': 'Tylko Zabieg · 2 Osoby',
    '2 Nights Luxury Stay · 2 People': '2 Noce Pobytu · 2 Osoby',
    'Treatment Only · 3 People': 'Tylko Zabieg · 3 Osoby',
    '2 Nights Luxury Stay · 3 People': '2 Noce Pobytu · 3 Osoby',
    'Treatment Only · 4-Day Lab Turnaround': 'Tylko Zabieg · 4 Dni Pracy Lab.',
    '4 Nights Luxury Stay': '4 Noce Luksusowego Pobytu',
    '4 Nights Luxury Stay · 2 People': '4 Noce Pobytu · 2 Osoby',
    '4 Nights Luxury Stay · 3 People': '4 Noce Pobytu · 3 Osoby',
    'Full Set Composite Bonding (20 Teeth)': 'Pełny zestaw Composite Bonding (20 zębów)',
    'Full Set Composite Bonding (20 Teeth per person)': 'Pełny zestaw Composite Bonding (20 zębów / os.)',
    'Completed in One Visit (Approx. 2–3 Hours)': 'Zakończone w 1 wizytę (ok. 2–3 godz.)',
    'Your New Smile in Just One Day': 'Twój nowy uśmiech w 1 dzień',
    '1-Year Treatment Warranty': 'Roczna gwarancja na zabieg',
    'All dental materials included': 'Wszystkie materiały dentystyczne w cenie',
    'Treatment subject to the dentist’s clinical assessment': 'Leczenie podlega ocenie klinicznej lekarza',
    '2 Nights Luxury Stay in Marrakech': '2 noce pobytu w Marrakeszu',
    'Private Airport & Clinic Chauffeur Transfers': 'Prywatne transfery z lotniska i do kliniki',
    'Full Set of Handcrafted E.max Veneers (Up to 20 Teeth)': 'Pełny zestaw licówek E.max (do 20 zębów)',
    'Bespoke Smile Design & Natural Shade Matching': 'Projektowanie uśmiechu i dobór naturalnego odcienia',
    'Conservative Sub-0.3mm Enamel Preparation': 'Minimalnie inwazyjna preparacja szkliwa (<0,3 mm)',
    '5-Year Comprehensive Replacement Warranty': '5-letnia kompleksowa gwarancja',
    '4 Nights Luxury Stay for Precision Lab Crafting': '4 noce pobytu w Marrakeszu na pracę laboratorium',
    '20 E.max Porcelain Veneers for EACH person (2 patients)': '20 licówek porcelanowych E.max dla każdej z 2 osób',
    '20 E.max Porcelain Veneers for EACH person (3 patients)': '20 licówek porcelanowych E.max dla każdej z 3 osób',
    '15% Duo Group Rate Applied': 'Zastosowano rabat grupowy 15% Duo',
    '20% Trio Group Rate Applied': 'Zastosowano rabat grupowy 20% Trio',
    '4 Nights Luxury Stay in Marrakech Included': '4 noce luksusowego pobytu w Marrakeszu w cenie',
    '4 Nights Deluxe 2-Room City Residence Included': '4 noce apartamentu 2-pokojowego w cenie',
    '2 Nights Luxury Stay in Marrakech Included': '2 noce luksusowego pobytu w Marrakeszu w cenie',
    'Private Airport & Clinic Transfers Included': 'Prywatne transfery lotnisko–hotel–klinika w cenie',
    'Private Airport & Clinic Chauffeur Transfers Included': 'Prywatne transfery z szoferem w cenie',
  },
  fr: {
    'Solo · Standard': 'Solo · Standard',
    'Solo · Full Package': 'Solo · Forfait Complet',
    'Duo · Standard': 'Duo · Standard',
    'Duo · Full Package': 'Duo · Forfait Complet',
    'Duo · Standard (-15%)': 'Duo · Standard (-15%)',
    'Duo · Full Package (-15%)': 'Duo · Forfait Complet (-15%)',
    'Trio · Standard': 'Trio · Standard',
    'Trio · Full Package': 'Trio · Forfait Complet',
    'Trio · Standard (-20%)': 'Trio · Standard (-20%)',
    'Trio · Full Package (-20%)': 'Trio · Forfait Complet (-20%)',
    'Standard Package': 'Forfait Standard',
    'Package 2 · Full Package': 'Forfait Complet Solo',
    'Standard Duo Package': 'Forfait Standard Duo',
    'Duo Full Package': 'Forfait Complet Duo',
    'Standard Trio Package': 'Forfait Standard Trio',
    'Trio Full Package': 'Forfait Complet Trio',
    'Standard E.max Package': 'Forfait Standard E.max',
    'E.max Solo Smile Holiday': 'Forfait Complet E.max Solo',
    'Standard Duo E.max Package': 'Forfait Standard Duo E.max',
    'E.max Duo Smile Holiday': 'Forfait Complet E.max Duo',
    'Standard Trio E.max Package': 'Forfait Standard Trio E.max',
    'E.max Trio Smile Holiday': 'Forfait Complet E.max Trio',
    'Treatment Only': 'Soins Uniquement',
    '2 Nights Luxury Stay': 'Séjour Luxe 2 Nuits',
    'Treatment Only · 2 People': 'Soins Uniquement · 2 Personnes',
    '2 Nights Luxury Stay · 2 People': 'Séjour 2 Nuits · 2 Personnes',
    'Treatment Only · 3 People': 'Soins Uniquement · 3 Personnes',
    '2 Nights Luxury Stay · 3 People': 'Séjour 2 Nuits · 3 Personnes',
    'Treatment Only · 4-Day Lab Turnaround': 'Soins Uniquement · 4 Jours Labo',
    '4 Nights Luxury Stay': 'Séjour Luxe 4 Nuits',
    '4 Nights Luxury Stay · 2 People': 'Séjour 4 Nuits · 2 Personnes',
    '4 Nights Luxury Stay · 3 People': 'Séjour 4 Nuits · 3 Personnes',
    'Full Set Composite Bonding (20 Teeth)': 'Composite Bonding complet (jusqu’à 20 dents)',
    'Full Set Composite Bonding (20 Teeth per person)': 'Composite Bonding complet (20 dents / pers.)',
    'Completed in One Visit (Approx. 2–3 Hours)': 'Réalisé en 1 visite (env. 2 à 3 h)',
    'Your New Smile in Just One Day': 'Votre nouveau sourire en 1 seule journée',
    '1-Year Treatment Warranty': 'Garantie clinique 1 an incluse',
    'All dental materials included': 'Tous les matériaux dentaires inclus',
    'Treatment subject to the dentist’s clinical assessment': 'Sous réserve du diagnostic clinique du dentiste',
    '2 Nights Luxury Stay in Marrakech': '2 nuits d’hébergement à Marrakech',
    'Private Airport & Clinic Chauffeur Transfers': 'Transferts privés aéroport & clinique',
    'Full Set of Handcrafted E.max Veneers (Up to 20 Teeth)': 'Facettes E.max artisanales (jusqu’à 20 dents)',
    'Bespoke Smile Design & Natural Shade Matching': 'Smile Design sur mesure & teinte naturelle',
    'Conservative Sub-0.3mm Enamel Preparation': 'Préparation conservatrice (< 0,3 mm)',
    '5-Year Comprehensive Replacement Warranty': 'Garantie remplacement complète 5 ans',
    '4 Nights Luxury Stay for Precision Lab Crafting': '4 nuits de séjour pour céramique de précision',
    '20 E.max Porcelain Veneers for EACH person (2 patients)': '20 facettes porcelaine E.max par patient (2 pers.)',
    '20 E.max Porcelain Veneers for EACH person (3 patients)': '20 facettes porcelaine E.max par patient (3 pers.)',
    '15% Duo Group Rate Applied': 'Tarif groupe Duo -15% appliqué',
    '20% Trio Group Rate Applied': 'Tarif groupe Trio -20% appliqué',
    '4 Nights Luxury Stay in Marrakech Included': 'Séjour Luxe 4 Nuits à Marrakech inclus',
    '4 Nights Deluxe 2-Room City Residence Included': 'Résidence Deluxe 2 chambres (4 nuits) incluse',
    '2 Nights Luxury Stay in Marrakech Included': 'Séjour Luxe 2 Nuits à Marrakech inclus',
    'Private Airport & Clinic Transfers Included': 'Transferts privés aéroport & clinique inclus',
    'Private Airport & Clinic Chauffeur Transfers Included': 'Chauffeur privé aéroport & clinique inclus',
  },
  es: {
    'Solo · Standard': 'Solo · Estándar',
    'Solo · Full Package': 'Solo · Paquete Completo',
    'Duo · Standard': 'Dúo · Estándar',
    'Duo · Full Package': 'Dúo · Paquete Completo',
    'Duo · Standard (-15%)': 'Dúo · Estándar (-15%)',
    'Duo · Full Package (-15%)': 'Dúo · Completo (-15%)',
    'Trio · Standard': 'Trío · Estándar',
    'Trio · Full Package': 'Trío · Paquete Completo',
    'Trio · Standard (-20%)': 'Trío · Estándar (-20%)',
    'Trio · Full Package (-20%)': 'Trío · Completo (-20%)',
    'Standard Package': 'Paquete Estándar',
    'Package 2 · Full Package': 'Paquete Completo Solo',
    'Standard Duo Package': 'Paquete Estándar Dúo',
    'Duo Full Package': 'Paquete Completo Dúo',
    'Standard Trio Package': 'Paquete Estándar Trío',
    'Trio Full Package': 'Paquete Completo Trío',
    'Standard E.max Package': 'Paquete Estándar E.max',
    'E.max Solo Smile Holiday': 'Paquete Completo E.max Solo',
    'Standard Duo E.max Package': 'Paquete Estándar Dúo E.max',
    'E.max Duo Smile Holiday': 'Paquete Completo E.max Dúo',
    'Standard Trio E.max Package': 'Paquete Estándar Trío E.max',
    'E.max Trio Smile Holiday': 'Paquete Completo E.max Trío',
    'Treatment Only': 'Solo Tratamiento',
    '2 Nights Luxury Stay': 'Estancia de Lujo 2 Noches',
    'Treatment Only · 2 People': 'Solo Tratamiento · 2 Personas',
    '2 Nights Luxury Stay · 2 People': 'Estancia 2 Noches · 2 Personas',
    'Treatment Only · 3 People': 'Solo Tratamiento · 3 Personas',
    '2 Nights Luxury Stay · 3 People': 'Estancia 2 Noches · 3 Personas',
    'Treatment Only · 4-Day Lab Turnaround': 'Solo Tratamiento · 4 Días Lab.',
    '4 Nights Luxury Stay': 'Estancia de Lujo 4 Noches',
    '4 Nights Luxury Stay · 2 People': 'Estancia 4 Noches · 2 Personas',
    '4 Nights Luxury Stay · 3 People': 'Estancia 4 Noches · 3 Personas',
    'Full Set Composite Bonding (20 Teeth)': 'Composite Bonding completo (hasta 20 dientes)',
    'Full Set Composite Bonding (20 Teeth per person)': 'Composite Bonding completo (20 dientes / pers.)',
    'Completed in One Visit (Approx. 2–3 Hours)': 'Completado en 1 visita (aprox. 2–3 h)',
    'Your New Smile in Just One Day': 'Tu nueva sonrisa en un solo día',
    '1-Year Treatment Warranty': 'Garantía clínica de 1 año',
    'All dental materials included': 'Todos los materiales dentales incluidos',
    'Treatment subject to the dentist’s clinical assessment': 'Sujeto a valoración clínica del dentista',
    '2 Nights Luxury Stay in Marrakech': 'Estancia de lujo 2 noches en Marrakech',
    'Private Airport & Clinic Chauffeur Transfers': 'Traslados privados aeropuerto y clínica',
    'Full Set of Handcrafted E.max Veneers (Up to 20 Teeth)': 'Carillas E.max artesanales (hasta 20 dientes)',
    'Bespoke Smile Design & Natural Shade Matching': 'Diseño de sonrisa y tono natural a medida',
    'Conservative Sub-0.3mm Enamel Preparation': 'Preparación conservadora (< 0,3 mm)',
    '5-Year Comprehensive Replacement Warranty': 'Garantía completa de 5 años',
    '4 Nights Luxury Stay for Precision Lab Crafting': 'Estancia de 4 noches para cerámica artesanal',
    '20 E.max Porcelain Veneers for EACH person (2 patients)': '20 carillas de porcelana E.max por paciente (2 pers.)',
    '20 E.max Porcelain Veneers for EACH person (3 patients)': '20 carillas de porcelana E.max por paciente (3 pers.)',
    '15% Duo Group Rate Applied': 'Tarifa grupal Dúo 15% aplicada',
    '20% Trio Group Rate Applied': 'Tarifa grupal Trío 20% aplicada',
    '4 Nights Luxury Stay in Marrakech Included': 'Estancia de lujo 4 noches incluida',
    '4 Nights Deluxe 2-Room City Residence Included': 'Residencia Deluxe 2 hab. (4 noches) incluida',
    '2 Nights Luxury Stay in Marrakech Included': 'Estancia de lujo 2 noches incluida',
    'Private Airport & Clinic Transfers Included': 'Traslados privados aeropuerto y clínica incluidos',
    'Private Airport & Clinic Chauffeur Transfers Included': 'Chófer privado aeropuerto y clínica incluido',
  },
};

export function trPackageText(lang: LanguageCode, text: string): string {
  if (lang === 'en') return text;
  return PACKAGE_STRINGS[lang]?.[text] ?? text;
}

export function getTranslatedPackageSummary(lang: LanguageCode, pkg: SmilePackage) {
  if (lang === 'en') {
    return {
      badge: pkg.badge,
      name: pkg.name,
      subtitle: pkg.subtitle,
      duration: pkg.duration,
      stayName: pkg.stayName,
      rideName: pkg.rideName,
      upgradeNote: pkg.upgradeNote,
      perks: pkg.perks,
    };
  }

  const isStay = pkg.tierType === 'with_stay';
  const isBonding = pkg.treatmentId === 'bonding';
  const nights = isBonding ? 2 : 4;
  const people = pkg.partyType === 'solo' ? 1 : pkg.partyType === 'duo' ? 2 : 3;

  const subtitles: Record<Exclude<LanguageCode, 'en'>, string> = {
    pl: isStay
      ? `${isBonding ? 'Composite Bonding' : 'Licówki porcelanowe E.max'} dla ${people} ${people === 1 ? 'osoby' : 'osób'} z ${nights}-nocnym pobytem i transferami VIP`
      : `Sam zabieg ${isBonding ? 'Composite Bonding' : 'Licówek porcelanowych E.max'} (do 20 zębów)${people > 1 ? ` · ${people} os.` : ''}`,
    fr: isStay
      ? `${isBonding ? 'Composite Bonding' : 'Facettes E.max'} pour ${people} ${people === 1 ? 'patient' : 'patients'} avec séjour ${nights} nuits & transferts VIP`
      : `Soins seuls ${isBonding ? 'Composite Bonding' : 'Facettes E.max'} (jusqu’à 20 dents)${people > 1 ? ` · ${people} pers.` : ''}`,
    es: isStay
      ? `${isBonding ? 'Composite Bonding' : 'Carillas E.max'} para ${people} ${people === 1 ? 'paciente' : 'pacientes'} con estancia de ${nights} noches y traslados VIP`
      : `Solo tratamiento ${isBonding ? 'Composite Bonding' : 'Carillas E.max'} (hasta 20 dientes)${people > 1 ? ` · ${people} pers.` : ''}`,
  };

  const upgradeNotes: Record<Exclude<LanguageCode, 'en'>, string> = {
    pl: `Wygoda all-inclusive — ${nights} noce w centrum Marrakeszu oraz prywatne transfery z lotniska i do kliniki w cenie!`,
    fr: `Formule tout-inclus — séjour luxe ${nights} nuits au centre de Marrakech et transferts chauffeur VIP inclus !`,
    es: `Todo incluido — estancia de lujo de ${nights} noches en el centro de Marrakech y traslados VIP privados incluidos.`,
  };

  return {
    badge: trPackageText(lang, pkg.badge),
    name: trPackageText(lang, pkg.name),
    subtitle: subtitles[lang],
    duration: trPackageText(lang, pkg.duration),
    stayName: trPackageText(lang, pkg.stayName),
    rideName: trPackageText(lang, pkg.rideName),
    upgradeNote: pkg.upgradeNote ? upgradeNotes[lang] : undefined,
    perks: pkg.perks.map((p) => trPackageText(lang, p)),
  };
}
