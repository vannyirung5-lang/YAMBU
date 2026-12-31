export interface MarketItem {
  code: string;
  num: string;
  name: string;
  description: string;
}

export interface VehicleItem {
  id: string;
  title: string;
  plate: string;
  category: 'berline' | 'utilitaire';
  summary: string;
  originNote: string;
  imageSrc?: string;
  imageAlt: string;
  featured?: boolean;
}

export interface CorridorStep {
  index: number;
  tag: string;
  title: string;
  shortLabel: string;
  description: string;
  targetT: number;
}

export interface PartCategory {
  num: string;
  name: string;
  examples: string;
  imageSrc?: string;
  visualKey?: 'electric' | 'accessories';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  service: string;
  rating: number;
  comment: string;
  date: string;
}

export const COMPANY = {
  name: "YAMBU'S BUSINESS SARL",
  shortName: "YAMBU'S BUSINESS",
  slogan: "L'AUTOMOBILE SANS FRONTIÈRES.",
  director: 'YAMBU KINGOMBE CLAUDE',
  address:
    'SIS Avenue de la Mine, numéro 8, en face du bureau de transport SNEL, commune de Likasi, Haut-Katanga, République démocratique du Congo.',
  phones: [
    { display: '+243 977 931 855', raw: '243977931855', tel: '+243977931855' },
    { display: '+243 810 612 956', raw: '243810612956', tel: '+243810612956' },
  ],
  emails: ['yambubusiness@gmail.com', 'yambuclaud@gmail.com'],
  hours: 'Lun – Sam · 08h00 – 17h30',
};

export const HERO_VEHICLE_IMAGE =
  '/src/assets/images/hero_mini_countryman_1798718533524.webp';

export const BRANDS = [
  'Toyota',
  'Mercedes-Benz',
  'BMW',
  'Volkswagen',
  'Nissan',
  'Audi',
  'Mitsubishi',
  'Suzuki',
  'Hyundai',
  'Kia',
  'Land Rover',
  'Ford',
] as const;

export const MARKETS: MarketItem[] = [
  {
    num: '01',
    code: 'JP',
    name: 'Japon',
    description:
      'Berlines, SUV, pick-up et utilitaires réputés pour leur fiabilité mécanique.',
  },
  {
    num: '02',
    code: 'CN',
    name: 'Chine',
    description:
      'Véhicules neufs, SUV modernes, camions bennes et modèles hybrides.',
  },
  {
    num: '03',
    code: 'AE',
    name: 'Dubaï',
    description:
      'Hub mondial pour 4x4 tropicalisés, véhicules de direction et éditions premium.',
  },
  {
    num: '04',
    code: 'SG',
    name: 'Singapour',
    description:
      'Berlines et crossovers urbains récents à faible kilométrage certifié.',
  },
  {
    num: '05',
    code: 'TH',
    name: 'Thaïlande',
    description:
      'Référence pour pick-up double cabine et 4x4 robustes tout-terrain.',
  },
  {
    num: '06',
    code: 'KR',
    name: 'Corée du Sud',
    description:
      'SUV familiaux, berlines équipées et utilitaires au rapport qualité-prix optimal.',
  },
  {
    num: '07',
    code: 'UK',
    name: 'Royaume-Uni',
    description:
      'Constructeurs européens, SUV de prestige et configurations haut de gamme.',
  },
  {
    num: '08',
    code: 'ZA',
    name: 'Afrique du Sud',
    description:
      'Proximité régionale pour 4x4 miniers et flottes professionnelles du Haut-Katanga.',
  },
];

export const DELIVERED_VEHICLES: VehicleItem[] = [
  {
    id: 'mini-countryman',
    title: 'MINI Cooper Countryman',
    plate: 'IT 5616 YAMBU',
    category: 'berline',
    summary: 'Blanc & toit noir, jantes noires · Commandée et acheminée pour un client.',
    originNote: 'Transit Dar es Salaam → Haut-Katanga',
    imageSrc: '/src/assets/images/hero_mini_countryman_1798718533524.webp',
    imageAlt: 'MINI Cooper Countryman blanche toit noir — livraison YAMBU BUSINESS SARL',
  },
  {
    id: 'volvo-v60',
    title: 'Volvo V60 Break Sport',
    plate: 'IT 7360 YAMBU',
    category: 'berline',
    summary: 'Rouge Passion · Sécurité scandinave et transit international assuré.',
    originNote: 'Livraison clé en main',
    imageSrc: '/src/assets/images/volvo_v60_sport_1798718534128.webp',
    imageAlt: 'Volvo V60 Break Sport rouge — véhicule livré par YAMBU BUSINESS SARL',
  },
  {
    id: 'vw-golf-tsi',
    title: 'Volkswagen Golf TSI',
    plate: 'IT 4918 YAMBU',
    category: 'berline',
    summary: 'Finition Rouge Sport · Commandée sur cahier des charges client.',
    originNote: 'Corridor Mokambo → Likasi',
    imageSrc: '/src/assets/images/vw_golf_tsi_1798718534386.webp',
    imageAlt: 'Volkswagen Golf TSI rouge — importation YAMBU BUSINESS SARL',
  },
  {
    id: 'nissan-juke',
    title: 'Nissan Juke Édition Sport',
    plate: 'IT 0329 YAMBU',
    category: 'berline',
    summary: 'Crossover noir et accents rouges · Transit Dar es Salaam vers RDC.',
    originNote: 'Contrôle complet à réception',
    imageSrc: '/src/assets/images/nissan_juke_sport_1798718535932.webp',
    imageAlt: 'Nissan Juke Édition Sport noir — véhicule acheminé par YAMBU BUSINESS SARL',
  },
  {
    id: 'bmw-serie-3',
    title: 'BMW Série 3 Touring',
    plate: 'IT 4637 YAMBU',
    category: 'berline',
    summary: 'Gris métallisé · Prise en charge complète et remise clé en main.',
    originNote: 'Direction & usage urbain',
    imageSrc: '/src/assets/images/bmw_serie3_touring_1798718536805.webp',
    imageAlt: 'BMW Série 3 Touring gris métallisé — livraison YAMBU BUSINESS SARL',
  },
  {
    id: 'suzuki-jimny',
    title: 'Suzuki Jimny 4x4',
    plate: 'IT 6316 YAMBU',
    category: 'utilitaire',
    summary: 'Tout-terrain compact robuste · Adapté aux axes du Haut-Katanga et du Lualaba.',
    originNote: 'Châssis court · Transmission 4x4',
    imageSrc: '/src/assets/images/suzuki_jimny_4x4_1798722266038.webp',
    imageAlt: 'Suzuki Jimny 4x4 gris anthracite — véhicule livré par YAMBU BUSINESS SARL',
  },
  {
    id: 'mitsubishi-fuso',
    title: 'Mitsubishi Fuso Fighter Benne',
    plate: 'POIDS LOURD · JAPON',
    category: 'utilitaire',
    summary:
      'Importation directe du Japon pour les entreprises de construction et la logistique minière à Lubumbashi, Likasi et Kolwezi.',
    originNote: 'Flottes & chantiers BTP',
    imageSrc: '/src/assets/images/mitsubishi_fuso_benne_1798718536776.webp',
    imageAlt: 'Camion Mitsubishi Fuso Fighter Benne — import Japon pour BTP et mines',
    featured: true,
  },
];

export const CORRIDOR_STEPS: CorridorStep[] = [
  {
    index: 0,
    tag: 'Étape 01 · Tanzanie',
    title: 'Port de Dar es Salaam',
    shortLabel: 'Étape 01 · Port de Dar es Salaam',
    description: 'Réception maritime, inspection au port et prise en charge logistique du véhicule.',
    targetT: 0.03,
  },
  {
    index: 1,
    tag: 'Étape 02 · Corridor',
    title: 'Transit International',
    shortLabel: 'Étape 02 · Transit International',
    description: 'Acheminement routier sécurisé et suivi régulier avec notre équipe.',
    targetT: 0.28,
  },
  {
    index: 2,
    tag: 'Étape 03 · Frontière',
    title: 'Douane de Mokambo',
    shortLabel: 'Étape 03 · Douane de Mokambo',
    description: 'Passage frontalier et accompagnement des formalités administratives prévues.',
    targetT: 0.46,
  },
  {
    index: 3,
    tag: 'Étape 04 · RDC',
    title: 'Lubumbashi · Likasi · Kolwezi',
    shortLabel: 'Étape 04 · Lubumbashi, Likasi & Kolwezi',
    description: 'Remise finale clé en main dans votre ville de destination.',
    targetT: 0.85,
  },
];

export const PART_CATEGORIES: PartCategory[] = [
  {
    num: '01',
    name: 'Moteur',
    examples: 'Injecteurs, turbos, culasses, courroies.',
    imageSrc: '/src/assets/images/part_engine_turbo_1798722266984.webp',
  },
  {
    num: '02',
    name: 'Freinage',
    examples: 'Disques, plaquettes, étriers, capteurs ABS.',
    imageSrc: '/src/assets/images/part_brakes_disc_1798722265414.webp',
  },
  {
    num: '03',
    name: 'Suspension',
    examples: 'Amortisseurs, triangles, rotules, silentblocs.',
    imageSrc: '/src/assets/images/part_suspension_coil_1798722268187.webp',
  },
  {
    num: '04',
    name: 'Transmission',
    examples: 'Boîtes, embrayages, cardans, ponts.',
    imageSrc: '/src/assets/images/part_transmission_gear_1798722267139.webp',
  },
  {
    num: '05',
    name: 'Électricité',
    examples: 'Alternateurs, démarreurs, sondes, calculateurs.',
    visualKey: 'electric',
  },
  {
    num: '06',
    name: 'Filtration',
    examples: 'Filtres huile, air, carburant et kits d’entretien.',
    imageSrc: '/src/assets/images/part_filtration_kit_1798722268292.webp',
  },
  {
    num: '07',
    name: 'Accessoires',
    examples: 'Optiques, carrosserie et équipements extérieurs.',
    visualKey: 'accessories',
  },
];

export const RENTAL_OPTIONS = [
  {
    num: '01',
    label: 'Direction',
    title: 'Berlines & VIP',
    description: 'Rendez-vous d’affaires et déplacements urbains à Likasi et Lubumbashi.',
  },
  {
    num: '02',
    label: 'Missions',
    title: 'SUV & 4x4',
    description: 'Axes interurbains, chantiers et sites miniers du Haut-Katanga et du Lualaba.',
  },
  {
    num: '03',
    label: 'Groupes',
    title: 'MPV 7–9 Places',
    description: 'Confort spacieux pour délégations d’entreprises, transferts aéroport et familles.',
  },
  {
    num: '04',
    label: 'Flexibilité',
    title: 'Avec ou sans chauffeur',
    description: 'Formules courte ou longue durée sur devis transparent établi à l’avance.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      'Comment commander un véhicule depuis le Japon, Dubaï ou la Chine vers Lubumbashi, Likasi ou Kolwezi ?',
    answer:
      "YAMBU'S BUSINESS SARL recherche et commande votre véhicule sur 8 marchés internationaux selon votre budget, coordonne le transit maritime jusqu'au port de Dar es Salaam puis l'acheminement routier via la douane de Mokambo jusqu'à Lubumbashi, Likasi et Kolwezi.",
  },
  {
    question: "Quels moyens de paiement accepte YAMBU'S BUSINESS SARL ?",
    answer:
      "Les règlements s'effectuent sur facture officielle après validation de votre commande : virements bancaires SWIFT, cartes Visa et Mastercard, ainsi que Mobile Money (M-Pesa, Airtel Money, Orange Money) en USD ou CDF.",
  },
  {
    question: 'Comment commander une pièce de rechange exacte pour mon véhicule ?',
    answer:
      "Indiquez la marque, le modèle, l'année et idéalement le numéro de châssis (VIN) dans notre formulaire dédié. Notre équipe vérifie la compatibilité exacte et vous communique le devis et le délai avant toute facturation.",
  },
];

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Patrick M.',
    city: 'Lubumbashi',
    service: 'Achat véhicule',
    rating: 5,
    comment:
      "Suivi clair depuis la sélection du véhicule jusqu'à sa réception à Lubumbashi. Équipe sérieuse et joignable à chaque étape.",
    date: 'Client vérifié',
  },
  {
    id: 'rev-2',
    name: 'Christian K.',
    city: 'Likasi',
    service: 'Transport',
    rating: 5,
    comment:
      "Acheminement fluide depuis le port de Dar es Salaam via Mokambo sans mauvaise surprise sur les délais annoncés.",
    date: 'Client vérifié',
  },
];
