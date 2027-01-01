export interface MarketItem {
  code: string;
  num: string;
  name: string;
  description: string;
}

export type VehicleCategory = 'berline' | 'suv' | 'familiale' | 'utilitaire';

export interface VehiclePhoto {
  src: string;
  angle: string;
}

export interface VehicleItem {
  id: string;
  title: string;
  brand: string;
  plate: string;
  category: VehicleCategory;
  color: string;
  summary: string;
  originNote: string;
  photos: VehiclePhoto[];
  imageAlt: string;
  featuredOnHome?: boolean;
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

export interface RentalMediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  label: string;
}

export interface RentalTruckItem {
  id: string;
  name: string;
  brand: string;
  powerSpec: string;
  axleConfig: string;
  conditionNote: string;
  usage: string;
  summary: string;
  formCategory: string;
  formPrefillNote: string;
  media: RentalMediaItem[];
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
  hours: 'Bureau de Likasi · Contact WhatsApp & téléphone',
};

export const HERO_VEHICLE_IMAGE = '/images/deliveries/vw-golf-2.webp';

export const HERO_VEHICLE_META = {
  src: HERO_VEHICLE_IMAGE,
  width: 1000,
  height: 614,
  plate: 'IT 4918 YAMBU',
  title: 'Volkswagen Golf · Rouge',
  caption: 'IT 4918 YAMBU · Photographie réelle en transit',
  alt: "Volkswagen Golf rouge portant la plaque de transit IT 4918 YAMBU — photographie réelle d'un véhicule importé par YAMBU'S BUSINESS SARL",
};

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
      'Plateforme internationale pour 4x4 tropicalisés, véhicules de direction et éditions haut de gamme.',
  },
  {
    num: '04',
    code: 'SG',
    name: 'Singapour',
    description:
      'Berlines et crossovers urbains récents soigneusement sélectionnés.',
  },
  {
    num: '05',
    code: 'TH',
    name: 'Thaïlande',
    description:
      'Marché de référence pour les pick-up double cabine et 4x4 tout-terrain.',
  },
  {
    num: '06',
    code: 'KR',
    name: 'Corée du Sud',
    description:
      'SUV familiaux, berlines équipées et utilitaires au rapport qualité-prix compétitif.',
  },
  {
    num: '07',
    code: 'UK',
    name: 'Royaume-Uni',
    description:
      'Constructeurs européens, SUV et configurations haut de gamme.',
  },
  {
    num: '08',
    code: 'ZA',
    name: 'Afrique du Sud',
    description:
      'Proximité régionale pour 4x4 de mission et flottes professionnelles du Katanga.',
  },
];

export const VEHICLE_CATEGORY_LABELS: Record<VehicleCategory, string> = {
  berline: 'Berlines & Compactes',
  suv: 'SUV & 4x4',
  familiale: 'Familiales & MPV',
  utilitaire: 'Camions & Utilitaires',
};

export const DELIVERED_VEHICLES: VehicleItem[] = [
  // =========================================================================
  // A. BERLINES & COMPACTES (8 véhicules)
  // =========================================================================
  {
    id: 'mercedes-e200',
    title: 'Mercedes-Benz Classe E 200',
    brand: 'Mercedes-Benz',
    plate: 'IT 8540 YAMBU',
    category: 'berline',
    color: 'Gris Argent',
    summary: 'Berline gris argent avec jantes alliage · Photographies prises en transit.',
    originNote: 'Berline · Plaque de transit YAMBU',
    imageAlt: 'Mercedes-Benz Classe E 200 gris argent — plaque IT 8540 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/images/deliveries/mercedes-e200-1.webp',
        angle: 'Vue 3/4 arrière droit',
      },
      {
        src: '/images/deliveries/mercedes-e200-2.webp',
        angle: 'Profil latéral complet',
      },
    ],
  },
  {
    id: 'mini-countryman',
    title: 'MINI Countryman',
    brand: 'MINI',
    plate: 'IT 5616 YAMBU',
    category: 'berline',
    color: 'Blanc & Toit Noir',
    summary:
      'Carrosserie blanche, toit noir, bandes de capot et jantes noires · Photographies multi-angles.',
    originNote: 'Compacte bicolore · Plaque de transit YAMBU',
    imageAlt: 'MINI Countryman blanche à toit noir — plaque IT 5616 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/images/deliveries/mini-5616-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 5616 YAMBU',
      },
      {
        src: '/images/deliveries/mini-5616-2.webp',
        angle: 'Face avant complète',
      },
      {
        src: '/images/deliveries/mini-5616-3.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'volvo-v60-rouge',
    title: 'Volvo V60 DRIVe',
    brand: 'Volvo',
    plate: 'IT 7360 YAMBU',
    category: 'berline',
    color: 'Rouge',
    summary: 'Break Volvo V60 rouge, badge arrière DRIVe · Album complet 4 angles.',
    originNote: 'Break · Plaque de transit YAMBU',
    imageAlt: 'Volvo V60 DRIVe rouge — plaque IT 7360 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/images/deliveries/volvo-v60-1.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/images/deliveries/volvo-v60-2.webp',
        angle: 'Profil latéral complet',
      },
      {
        src: '/images/deliveries/volvo-v60-3.webp',
        angle: 'Face avant · Plaque IT 7360 YAMBU',
      },
      {
        src: '/images/deliveries/volvo-v60-4.webp',
        angle: 'Vue arrière · Badge V60 DRIVe',
      },
    ],
  },
  {
    id: 'vw-golf-rouge',
    title: 'Volkswagen Golf',
    brand: 'Volkswagen',
    plate: 'IT 4918 YAMBU',
    category: 'berline',
    color: 'Rouge',
    summary: 'Compacte Volkswagen Golf rouge à jantes alliage · Album 4 angles.',
    originNote: 'Compacte · Plaque de transit YAMBU',
    imageAlt: 'Volkswagen Golf rouge — plaque IT 4918 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/images/deliveries/vw-golf-2.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 4918 YAMBU',
      },
      {
        src: '/images/deliveries/vw-golf-1.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/images/deliveries/vw-golf-3.webp',
        angle: 'Vue 3/4 arrière',
      },
      {
        src: '/images/deliveries/vw-golf-4.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'mercedes-c200',
    title: 'Mercedes-Benz Classe C 200',
    brand: 'Mercedes-Benz',
    plate: 'IT 9579 YAMBU',
    category: 'berline',
    color: 'Gris Argent',
    summary: 'Berline Mercedes-Benz Classe C gris argent · 4 vues extérieures.',
    originNote: 'Berline · Plaque de transit YAMBU',
    imageAlt: 'Mercedes-Benz Classe C 200 gris argent — plaque IT 9579 YAMBU',
    photos: [
      {
        src: '/images/deliveries/mercedes-c200-1.webp',
        angle: 'Face avant · Plaque IT 9579 YAMBU',
      },
      {
        src: '/images/deliveries/mercedes-c200-2.webp',
        angle: 'Profil gauche',
      },
      {
        src: '/images/deliveries/mercedes-c200-3.webp',
        angle: 'Vue arrière 3/4',
      },
      {
        src: '/images/deliveries/mercedes-c200-4.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'bmw-serie3-touring',
    title: 'BMW Série 3 Touring',
    brand: 'BMW',
    plate: 'IT 4637 YAMBU',
    category: 'berline',
    color: 'Gris Métallisé',
    summary: 'Break BMW Série 3 gris métallisé · 3 angles extérieurs.',
    originNote: 'Break · Plaque de transit YAMBU',
    imageAlt: 'BMW Série 3 Touring gris métallisé — plaque IT 4637 YAMBU',
    photos: [
      {
        src: '/images/deliveries/bmw-serie3-1.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/images/deliveries/bmw-serie3-2.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/images/deliveries/bmw-serie3-3.webp',
        angle: 'Vue arrière',
      },
    ],
  },
  {
    id: 'bmw-serie1',
    title: 'BMW Série 1',
    brand: 'BMW',
    plate: 'IT 5215 YAMBU',
    category: 'berline',
    color: 'Blanc',
    summary: 'Compacte BMW Série 1 blanche · 3 photographies extérieures et coffre.',
    originNote: 'Compacte · Plaque de transit YAMBU',
    imageAlt: 'BMW Série 1 blanche — plaque IT 5215 YAMBU',
    photos: [
      {
        src: '/images/deliveries/bmw-serie1-1.webp',
        angle: 'Vue avant · Plaque IT 5215 YAMBU',
      },
      {
        src: '/images/deliveries/bmw-serie1-2.webp',
        angle: 'Vue 3/4 arrière gauche',
      },
      {
        src: '/images/deliveries/bmw-serie1-3.webp',
        angle: 'Vue arrière & coffre',
      },
    ],
  },
  {
    id: 'toyota-mark-x',
    title: 'Toyota Mark X',
    brand: 'Toyota',
    plate: 'IT 6514 YAMBU',
    category: 'berline',
    color: 'Blanc Nacré',
    summary: 'Berline Toyota Mark X blanc nacré photographiée de face.',
    originNote: 'Berline · Plaque de transit YAMBU',
    imageAlt: 'Toyota Mark X blanc nacré — plaque IT 6514 YAMBU',
    photos: [
      {
        src: '/images/deliveries/toyota-markx-1.webp',
        angle: 'Face avant · Plaque IT 6514 YAMBU',
      },
    ],
  },

  // =========================================================================
  // B. SUV & 4x4 (8 véhicules)
  // =========================================================================
  {
    id: 'mazda-cx5-awd-noir',
    title: 'Mazda CX-5 AWD Skyactiv',
    brand: 'Mazda',
    plate: 'IT 0041 YAMBU',
    category: 'suv',
    color: 'Noir Métallisé',
    summary: 'SUV Mazda CX-5 noir métallisé, badge arrière AWD Skyactiv · 3 vues.',
    originNote: 'SUV AWD · Plaque de transit YAMBU',
    imageAlt: 'Mazda CX-5 AWD Skyactiv noir métallisé — plaque IT 0041 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/images/deliveries/mazda-cx5-noir-1.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/images/deliveries/mazda-cx5-noir-2.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 0041 YAMBU',
      },
      {
        src: '/images/deliveries/mazda-cx5-noir-3.webp',
        angle: 'Vue arrière · Badge AWD Skyactiv',
      },
    ],
  },
  {
    id: 'toyota-rav4-4x4',
    title: 'Toyota RAV4',
    brand: 'Toyota',
    plate: 'IT 1800 YAMBU',
    category: 'suv',
    color: 'Noir',
    summary: 'SUV Toyota RAV4 noir photographié à la sortie du port de Dar es Salaam.',
    originNote: 'SUV · Sortie port de Dar es Salaam',
    imageAlt: 'Toyota RAV4 noir — plaque IT 1800 YAMBU',
    photos: [
      {
        src: '/images/deliveries/toyota-rav4-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 1800 YAMBU',
      },
      {
        src: '/images/deliveries/toyota-rav4-2.webp',
        angle: 'Vue 3/4 arrière',
      },
    ],
  },
  {
    id: 'mazda-cx5-blanc',
    title: 'Mazda CX-5',
    brand: 'Mazda',
    plate: 'IT 1846 YAMBU',
    category: 'suv',
    color: 'Blanc Nacré',
    summary: 'SUV Mazda CX-5 blanc nacré · 3 angles extérieurs.',
    originNote: 'SUV · Plaque de transit YAMBU',
    imageAlt: 'Mazda CX-5 blanc nacré — plaque IT 1846 YAMBU',
    photos: [
      {
        src: '/images/deliveries/mazda-cx5-blanc-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 1846 YAMBU',
      },
      {
        src: '/images/deliveries/mazda-cx5-blanc-2.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/images/deliveries/mazda-cx5-blanc-3.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'mazda-cx5-gris',
    title: 'Mazda CX-5',
    brand: 'Mazda',
    plate: 'TRANSIT YAMBU',
    category: 'suv',
    color: 'Gris Titane',
    summary: 'SUV Mazda CX-5 gris titane photographié de profil.',
    originNote: 'SUV · Importation',
    imageAlt: "Mazda CX-5 gris titane — profil latéral",
    photos: [
      {
        src: '/images/deliveries/mazda-cx5-gris-1.webp',
        angle: 'Profil latéral gauche',
      },
    ],
  },
  {
    id: 'nissan-juke',
    title: 'Nissan Juke',
    brand: 'Nissan',
    plate: 'IT 0329 YAMBU',
    category: 'suv',
    color: 'Noir & Accents Rouges',
    summary: 'Crossover Nissan Juke noir avec rétroviseurs rouges et jantes noires · 4 vues.',
    originNote: 'Crossover · Plaque de transit YAMBU',
    imageAlt: 'Nissan Juke noir avec accents rouges — plaque IT 0329 YAMBU',
    photos: [
      {
        src: '/images/deliveries/nissan-juke-1.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/images/deliveries/nissan-juke-2.webp',
        angle: 'Face avant · Plaque IT 0329 YAMBU',
      },
      {
        src: '/images/deliveries/nissan-juke-3.webp',
        angle: 'Vue 3/4 arrière droit',
      },
      {
        src: '/images/deliveries/nissan-juke-4.webp',
        angle: 'Vue 3/4 arrière gauche',
      },
    ],
  },
  {
    id: 'nissan-xtrail',
    title: 'Nissan X-Trail',
    brand: 'Nissan',
    plate: 'IT 9883 YAMBU',
    category: 'suv',
    color: 'Noir',
    summary: 'SUV Nissan X-Trail noir photographié de l’arrière.',
    originNote: 'SUV · Plaque de transit YAMBU',
    imageAlt: 'Nissan X-Trail noir — plaque IT 9883 YAMBU',
    photos: [
      {
        src: '/images/deliveries/nissan-xtrail-1.webp',
        angle: 'Vue arrière · Plaque IT 9883 YAMBU',
      },
    ],
  },
  {
    id: 'suzuki-jimny-4x4',
    title: 'Suzuki Jimny 4x4',
    brand: 'Suzuki',
    plate: 'IT 6316 YAMBU',
    category: 'suv',
    color: 'Gris Argent',
    summary: '4x4 compact Suzuki Jimny gris argent · 2 vues extérieures.',
    originNote: '4x4 compact · Plaque de transit YAMBU',
    imageAlt: 'Suzuki Jimny 4x4 gris argent — plaque IT 6316 YAMBU',
    photos: [
      {
        src: '/images/deliveries/suzuki-jimny-1.webp',
        angle: 'Profil latéral droit',
      },
      {
        src: '/images/deliveries/suzuki-jimny-2.webp',
        angle: 'Vue arrière · Plaque IT 6316 YAMBU',
      },
    ],
  },
  {
    id: 'mitsubishi-pajero-mini',
    title: 'Mitsubishi Pajero Mini',
    brand: 'Mitsubishi',
    plate: 'IT 1078 YAMBU',
    category: 'suv',
    color: 'Blanc',
    summary: '4x4 compact Mitsubishi Pajero Mini blanc · 3 angles extérieurs.',
    originNote: '4x4 compact · Plaque de transit YAMBU',
    imageAlt: 'Mitsubishi Pajero Mini blanc — plaque IT 1078 YAMBU',
    photos: [
      {
        src: '/images/deliveries/pajero-mini-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 1078 YAMBU',
      },
      {
        src: '/images/deliveries/pajero-mini-2.webp',
        angle: 'Vue 3/4 arrière',
      },
      {
        src: '/images/deliveries/pajero-mini-3.webp',
        angle: 'Vue arrière',
      },
    ],
  },

  // =========================================================================
  // C. FAMILIALES & MPV (8 véhicules)
  // =========================================================================
  {
    id: 'toyota-alphard-blanc',
    title: 'Toyota Alphard',
    brand: 'Toyota',
    plate: 'TRANSIT YAMBU',
    category: 'familiale',
    color: 'Blanc Nacré',
    summary: 'Monospace Toyota Alphard blanc nacré · 2 angles extérieurs.',
    originNote: 'Monospace · Transit Dar es Salaam',
    imageAlt: 'Toyota Alphard blanc nacré en transit',
    photos: [
      {
        src: '/images/deliveries/alphard-blanc-1.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/images/deliveries/alphard-blanc-2.webp',
        angle: 'Vue 3/4 arrière',
      },
    ],
  },
  {
    id: 'ssangyong-korando-turismo',
    title: 'SsangYong Korando Turismo',
    brand: 'SsangYong',
    plate: 'TRANSIT YAMBU',
    category: 'familiale',
    color: 'Noir',
    summary: 'Grand monospace SsangYong Korando Turismo noir · 3 vues extérieures.',
    originNote: 'Monospace · Transit Dar es Salaam',
    imageAlt: 'SsangYong Korando Turismo noir',
    photos: [
      {
        src: '/images/deliveries/ssangyong-turismo-1.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/images/deliveries/ssangyong-turismo-2.webp',
        angle: 'Face avant',
      },
      {
        src: '/images/deliveries/ssangyong-turismo-3.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'toyota-wish-noir',
    title: 'Toyota Wish',
    brand: 'Toyota',
    plate: 'IT 0356 YAMBU',
    category: 'familiale',
    color: 'Noir',
    summary: 'Familiale Toyota Wish noire · 2 vues avant.',
    originNote: 'Familiale · Plaque de transit YAMBU',
    imageAlt: 'Toyota Wish noir — plaque IT 0356 YAMBU',
    photos: [
      {
        src: '/images/deliveries/toyota-wish-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 0356 YAMBU',
      },
      {
        src: '/images/deliveries/toyota-wish-2.webp',
        angle: 'Face avant complète',
      },
    ],
  },
  {
    id: 'toyota-noah-blanc',
    title: 'Toyota Noah',
    brand: 'Toyota',
    plate: 'IT 6386 YAMBU',
    category: 'familiale',
    color: 'Blanc',
    summary: 'Monospace Toyota Noah blanc · Vues avant et arrière.',
    originNote: 'Monospace · Plaque de transit YAMBU',
    imageAlt: 'Toyota Noah blanc — plaque IT 6386 YAMBU',
    photos: [
      {
        src: '/images/deliveries/toyota-noah-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 6386 YAMBU',
      },
      {
        src: '/images/deliveries/toyota-noah-2.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'toyota-raum-gris',
    title: 'Toyota Raum (Gris Argent)',
    brand: 'Toyota',
    plate: 'IT 6238 YAMBU',
    category: 'familiale',
    color: 'Gris Argent',
    summary: 'Citadine familiale Toyota Raum gris argent · 3 vues extérieures.',
    originNote: 'Familiale · Plaque de transit YAMBU',
    imageAlt: 'Toyota Raum gris argent — plaque IT 6238 YAMBU',
    photos: [
      {
        src: '/images/deliveries/raum-gris-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 6238 YAMBU',
      },
      {
        src: '/images/deliveries/raum-gris-2.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/images/deliveries/raum-gris-3.webp',
        angle: 'Vue 3/4 arrière droit',
      },
    ],
  },
  {
    id: 'toyota-raum-glacier',
    title: 'Toyota Raum (Bleu Glacier)',
    brand: 'Toyota',
    plate: 'IT 6816 YAMBU',
    category: 'familiale',
    color: 'Bleu Glacier',
    summary: 'Toyota Raum bleu glacier · 3 angles extérieurs.',
    originNote: 'Familiale · Plaque de transit YAMBU',
    imageAlt: 'Toyota Raum bleu glacier — plaque IT 6816 YAMBU',
    photos: [
      {
        src: '/images/deliveries/raum-glacier-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 6816 YAMBU',
      },
      {
        src: '/images/deliveries/raum-glacier-2.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/images/deliveries/raum-glacier-3.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'toyota-raum-bleu-ciel',
    title: 'Toyota Raum (Bleu Ciel)',
    brand: 'Toyota',
    plate: 'IT 0634 YAMBU',
    category: 'familiale',
    color: 'Bleu Ciel',
    summary: 'Toyota Raum bleu ciel · Vues avant et arrière.',
    originNote: 'Familiale · Plaque de transit YAMBU',
    imageAlt: 'Toyota Raum bleu ciel — plaque IT 0634 YAMBU',
    photos: [
      {
        src: '/images/deliveries/raum-bleu-ciel-1.webp',
        angle: 'Face avant · Plaque IT 0634 YAMBU',
      },
      {
        src: '/images/deliveries/raum-bleu-ciel-2.webp',
        angle: 'Vue 3/4 arrière',
      },
    ],
  },
  {
    id: 'toyota-raum-blanc',
    title: 'Toyota Raum (Blanc)',
    brand: 'Toyota',
    plate: 'IT 2644 YAMBU',
    category: 'familiale',
    color: 'Blanc',
    summary: 'Toyota Raum blanche photographiée à la sortie du port de Dar es Salaam.',
    originNote: 'Familiale · Sortie port de Dar es Salaam',
    imageAlt: 'Toyota Raum blanche — plaque IT 2644 YAMBU',
    photos: [
      {
        src: '/images/deliveries/raum-blanc-1.webp',
        angle: 'Vue 3/4 avant',
      },
      {
        src: '/images/deliveries/raum-blanc-2.webp',
        angle: 'Face avant · Plaque IT 2644 YAMBU',
      },
    ],
  },

  // =========================================================================
  // D. CAMIONS & UTILITAIRES (2 véhicules)
  // =========================================================================
  {
    id: 'mitsubishi-fuso-fighter',
    title: 'Mitsubishi Fuso Fighter Benne',
    brand: 'Mitsubishi',
    plate: 'FK727D · JAPON',
    category: 'utilitaire',
    color: 'Blanc & Benne Basculante',
    summary: 'Camion benne Mitsubishi Fuso Fighter blanc à roues jumelées · 4 vues.',
    originNote: 'Poids lourd benne · Importation Japon',
    imageAlt: 'Camion benne Mitsubishi Fuso Fighter blanc',
    featuredOnHome: true,
    photos: [
      {
        src: '/images/deliveries/fuso-fighter-1.webp',
        angle: 'Vue 3/4 avant droit · Cabine et benne',
      },
      {
        src: '/images/deliveries/fuso-fighter-2.webp',
        angle: 'Face avant cabine',
      },
      {
        src: '/images/deliveries/fuso-fighter-3.webp',
        angle: 'Vue 3/4 arrière · Benne basculante',
      },
      {
        src: '/images/deliveries/fuso-fighter-4.webp',
        angle: 'Vue arrière · Essieu jumelé',
      },
    ],
  },
  {
    id: 'mitsubishi-canter-benne',
    title: 'Mitsubishi Canter Benne',
    brand: 'Mitsubishi',
    plate: 'IT 0395 YAMBU',
    category: 'utilitaire',
    color: 'Blanc',
    summary: 'Camion benne Mitsubishi Canter blanc · 3 angles extérieurs.',
    originNote: 'Utilitaire benne · Plaque de transit YAMBU',
    imageAlt: 'Mitsubishi Canter Benne blanc — plaque IT 0395 YAMBU',
    photos: [
      {
        src: '/images/deliveries/mitsubishi-canter-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 0395 YAMBU',
      },
      {
        src: '/images/deliveries/mitsubishi-canter-2.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/images/deliveries/mitsubishi-canter-3.webp',
        angle: 'Face avant complète',
      },
    ],
  },
];

export const TOTAL_DELIVERY_PHOTOS = DELIVERED_VEHICLES.reduce(
  (sum, v) => sum + v.photos.length,
  0,
);

export const CORRIDOR_STEPS: CorridorStep[] = [
  {
    index: 0,
    tag: 'Étape 01 · Tanzanie',
    title: 'Port de Dar es Salaam',
    shortLabel: '01 · Port de Dar es Salaam',
    description:
      'Réception au port, contrôle visuel et prise en charge logistique du véhicule.',
    targetT: 0.03,
  },
  {
    index: 1,
    tag: 'Étape 02 · Corridor',
    title: 'Transit International',
    shortLabel: '02 · Transit International',
    description:
      'Acheminement routier organisé avec suivi régulier par notre équipe.',
    targetT: 0.26,
  },
  {
    index: 2,
    tag: 'Étape 03 · Douanes',
    title: 'Mokambo & Kasenga',
    shortLabel: '03 · Douanes Mokambo & Kasenga',
    description:
      'Passage frontalier via les postes douaniers de Mokambo ou Kasenga et suivi des formalités.',
    targetT: 0.48,
  },
  {
    index: 3,
    tag: 'Étape 04 · Acheminement RDC',
    title: 'Lubumbashi · Likasi · Kolwezi',
    shortLabel: '04 · Lubumbashi, Likasi & Kolwezi',
    description:
      'Acheminement sécurisé et remise du véhicule à Lubumbashi, Likasi ou Kolwezi.',
    targetT: 0.85,
  },
];

export const PART_CATEGORIES: PartCategory[] = [
  {
    num: '01',
    name: 'Moteur',
    examples: 'Injecteurs, turbos, culasses, courroies.',
    imageSrc: '/images/parts/part_engine_turbo_1798722266984.webp',
  },
  {
    num: '02',
    name: 'Freinage',
    examples: 'Disques, plaquettes, étriers, capteurs ABS.',
    imageSrc: '/images/parts/part_brakes_disc_1798722265414.webp',
  },
  {
    num: '03',
    name: 'Suspension',
    examples: 'Amortisseurs, triangles, rotules, silentblocs.',
    imageSrc: '/images/parts/part_suspension_coil_1798722268187.webp',
  },
  {
    num: '04',
    name: 'Transmission',
    examples: 'Boîtes, embrayages, cardans, ponts.',
    imageSrc: '/images/parts/part_transmission_gear_1798722267139.webp',
  },
  {
    num: '05',
    name: 'Électricité',
    examples: 'Alternateurs, démarreurs, sondes, calculateurs.',
    imageSrc: '/images/parts/part_electric_alternator.webp',
    visualKey: 'electric',
  },
  {
    num: '06',
    name: 'Filtration',
    examples: 'Filtres huile, air, carburant et kits d’entretien.',
    imageSrc: '/images/parts/part_filtration_kit_1798722268292.webp',
  },
  {
    num: '07',
    name: 'Optiques & Accessoires',
    examples: 'Phares LED/halogène, feux, carrosserie et équipements extérieurs.',
    imageSrc: '/images/parts/part_headlight_optic.webp',
    visualKey: 'accessories',
  },
];

export const RENTAL_TRUCKS: RentalTruckItem[] = [
  {
    id: 'shacman-f3000-400',
    name: 'SHACMAN F3000 400 · Benne 8×4',
    brand: 'SHACMAN',
    powerSpec: '400 ch · Benne lourde',
    axleConfig: '8×4 · Double essieu directeur',
    conditionNote: 'Flotte neuve · Cabine sous protection',
    usage: 'Mines, carrières & grands travaux',
    summary:
      'Camions bennes SHACMAN F3000 400 neufs disponibles en location courte ou longue durée pour vos chantiers miniers et travaux publics.',
    formCategory: 'Camion Benne 8x4 (SHACMAN F3000 / HOWO 371)',
    formPrefillNote: 'Demande de location Camion Benne 8x4 SHACMAN F3000 400 (Likasi / Lubumbashi / Kolwezi).',
    media: [
      {
        type: 'video',
        src: '/videos/rentals/shacman-f3000-tour.mp4',
        poster: '/images/rentals/shacman-f3000-1.webp',
        label: 'Vidéo · Présentation extérieure & cabine neuve',
      },
      {
        type: 'image',
        src: '/images/rentals/shacman-f3000-1.webp',
        label: 'Face avant SHACMAN F3000 400 & flotte',
      },
      {
        type: 'image',
        src: '/images/rentals/shacman-f3000-2.webp',
        label: 'Profil latéral 400 · Double essieu & benne',
      },
      {
        type: 'video',
        src: '/videos/rentals/shacman-f3000-poste.mp4',
        poster: '/images/rentals/shacman-f3000-3.webp',
        label: 'Vidéo · Poste de conduite & tableau de bord',
      },
      {
        type: 'video',
        src: '/videos/rentals/shacman-f3000-cabine.mp4',
        poster: '/images/rentals/shacman-f3000-4.webp',
        label: 'Vidéo · Habitacle neuf sous plastique',
      },
    ],
  },
  {
    id: 'sinotruk-howo-371',
    name: 'SINOTRUK HOWO 371 · Benne 8×4',
    brand: 'SINOTRUK HOWO',
    powerSpec: '371 ch · Conduite à gauche (LHD)',
    axleConfig: '8×4 · Double essieu jumelé',
    conditionNote: 'Prêt au chantier · Benne renforcée',
    usage: 'Transport minerais, remblais & BTP',
    summary:
      'Camion benne lourd SINOTRUK HOWO 371 (CNHTC) en configuration 8×4 LHD, conçu pour l’évacuation de matériaux et missions intensives au Katanga.',
    formCategory: 'Camion Benne 8x4 (SHACMAN F3000 / HOWO 371)',
    formPrefillNote: 'Demande de location Camion Benne 8x4 SINOTRUK HOWO 371 LHD (Likasi / Lubumbashi / Kolwezi).',
    media: [
      {
        type: 'image',
        src: '/images/rentals/howo-371-1.webp',
        label: 'Vue 3/4 avant droit · HOWO SINOTRUK 371',
      },
      {
        type: 'image',
        src: '/images/rentals/howo-371-2.webp',
        label: 'Vue 3/4 avant gauche · Configuration 8×4 LHD',
      },
      {
        type: 'image',
        src: '/images/rentals/howo-371-3.webp',
        label: 'Face avant complète & cabine',
      },
      {
        type: 'image',
        src: '/images/rentals/howo-371-4.webp',
        label: 'Vue 3/4 arrière · Benne lourde & essieux jumelés',
      },
      {
        type: 'image',
        src: '/images/rentals/howo-371-5.webp',
        label: 'Vue arrière complète de la benne',
      },
    ],
  },
];

export const RENTAL_OPTIONS = [
  {
    num: '01',
    label: 'Mines & BTP',
    title: 'Camions Bennes 8×4',
    description:
      'SHACMAN F3000 400 et SINOTRUK HOWO 371 pour chantiers, carrières et sites miniers.',
  },
  {
    num: '02',
    label: 'Missions',
    title: 'SUV & 4x4',
    description:
      'Axes interurbains, chantiers et déplacements professionnels entre Likasi, Lubumbashi et Kolwezi.',
  },
  {
    num: '03',
    label: 'Direction',
    title: 'Berlines & MPV',
    description:
      'Berlines VIP et MPV 7–9 places pour délégations d’entreprises, transferts et familles.',
  },
  {
    num: '04',
    label: 'Sur étude',
    title: 'Contrats flexibles',
    description:
      'Location journalière, mensuelle ou par projet, avec ou sans chauffeur, sur devis officiel.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      'Comment commander un véhicule depuis le Japon, Dubaï ou la Chine vers la RDC ?',
    answer:
      "YAMBU'S BUSINESS SARL recherche votre véhicule sur 8 marchés internationaux selon votre cahier des charges, puis coordonne son acheminement depuis le port de Dar es Salaam via les douanes de Mokambo ou Kasenga jusqu'à Lubumbashi, Likasi et Kolwezi. Vous pouvez joindre des photos du modèle souhaité dans notre formulaire.",
  },
  {
    question:
      'Comment se déroule le transit depuis Dar es Salaam via Mokambo ou Kasenga ?',
    answer:
      "À l'arrivée au port de Dar es Salaam, notre équipe organise la réception, le contrôle visuel et l'acheminement routier jusqu'aux postes douaniers de Mokambo ou Kasenga pour les formalités, puis la livraison à Lubumbashi, Likasi ou Kolwezi.",
  },
  {
    question: "Quels moyens de paiement accepte YAMBU'S BUSINESS SARL ?",
    answer:
      "Aucun paiement n'est prélevé sur ce site. Les règlements se font sur facture officielle après validation du devis par Mobile Money (M-Pesa, Airtel Money, Orange Money), virement bancaire ou espèces au bureau de Likasi, en USD ou CDF.",
  },
  {
    question:
      'Comment commander une pièce de rechange en évitant les erreurs de compatibilité ?',
    answer:
      "Renseignez la marque, le modèle, l'année et idéalement le numéro de châssis (VIN) dans notre formulaire Pièces, en joignant une photo de la pièce ou de la carte grise. Nous vérifions la référence avant de vous transmettre le devis et le délai.",
  },
  {
    question:
      'Peut-on joindre des photos ou documents PDF lors d’une demande ?',
    answer:
      "Oui. Chaque formulaire (commande véhicule, transport, pièces, location ou autre dossier) permet de préparer jusqu'à 4 photos ou fichiers PDF, récapitulés automatiquement pour votre envoi sur WhatsApp ou par e-mail.",
  },
];
