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

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  service: string;
  rating: number;
  comment: string;
  date: string;
  photos?: string[];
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

export const VEHICLE_CATEGORY_LABELS: Record<VehicleCategory, string> = {
  berline: 'Berlines & Prestige',
  suv: 'SUV & 4x4',
  familiale: 'Familiales & MPV',
  utilitaire: 'Camions & Utilitaires',
};

export const DELIVERED_VEHICLES: VehicleItem[] = [
  // =========================================================================
  // A. BERLINES & PRESTIGE (8 véhicules)
  // =========================================================================
  {
    id: 'mercedes-e200-amg',
    title: 'Mercedes-Benz Classe E 200 AMG Line',
    brand: 'Mercedes-Benz',
    plate: 'IT 8540 YAMBU',
    category: 'berline',
    color: 'Gris Argent',
    summary:
      'Berline de direction finition AMG Line avec jantes sport · Sourcée et acheminée pour un client du Haut-Katanga.',
    originNote: 'Transit Dar es Salaam → Katanga',
    imageAlt: 'Mercedes-Benz Classe E 200 AMG Line grise — plaque IT 8540 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/src/assets/images/deliveries/mercedes-e200-1.webp',
        angle: 'Vue 3/4 arrière droit · Finition AMG',
      },
      {
        src: '/src/assets/images/deliveries/mercedes-e200-2.webp',
        angle: 'Profil latéral · Jantes alliage sport',
      },
    ],
  },
  {
    id: 'mini-cooper-countryman',
    title: 'MINI Cooper S Countryman',
    brand: 'MINI',
    plate: 'IT 5616 YAMBU',
    category: 'berline',
    color: 'Blanc & Toit Noir',
    summary:
      'Configuration bicolore avec bandes sport, jantes noires et coques Union Jack · Remise clé en main au client.',
    originNote: 'Transit Dar es Salaam → Haut-Katanga',
    imageAlt: 'MINI Cooper S Countryman blanche toit noir — plaque IT 5616 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/src/assets/images/deliveries/mini-5616-1.webp',
        angle: 'Vue 3/4 avant gauche · Bandes sport',
      },
      {
        src: '/src/assets/images/deliveries/mini-5616-2.webp',
        angle: 'Face avant · Plaque IT 5616 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/mini-5616-3.webp',
        angle: 'Vue arrière · Double sortie Cooper S',
      },
    ],
  },
  {
    id: 'volvo-v60-rouge',
    title: 'Volvo V60 Break Sport DRIVe',
    brand: 'Volvo',
    plate: 'IT 7360 YAMBU',
    category: 'berline',
    color: 'Rouge Passion',
    summary:
      'Break sportif scandinave reconnu pour son confort routier et sa sécurité · Importé et dédouané par nos soins.',
    originNote: 'Livraison clé en main',
    imageAlt: 'Volvo V60 Break Sport rouge passion — plaque IT 7360 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/src/assets/images/deliveries/volvo-v60-1.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/src/assets/images/deliveries/volvo-v60-2.webp',
        angle: 'Profil latéral complet',
      },
      {
        src: '/src/assets/images/deliveries/volvo-v60-3.webp',
        angle: 'Face avant · Plaque IT 7360 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/volvo-v60-4.webp',
        angle: 'Vue arrière · Finition DRIVe',
      },
    ],
  },
  {
    id: 'mercedes-c200-kompressor',
    title: 'Mercedes-Benz Classe C 200 Kompressor',
    brand: 'Mercedes-Benz',
    plate: 'IT 9579 YAMBU',
    category: 'berline',
    color: 'Gris Argent',
    summary:
      'Berline élégante et polyvalente · Prise en charge au port de Dar es Salaam et convoi sécurisé vers la RDC.',
    originNote: 'Corridor Dar es Salaam → Mokambo',
    imageAlt: 'Mercedes-Benz Classe C 200 Kompressor grise — plaque IT 9579 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/mercedes-c200-1.webp',
        angle: 'Face avant · Plaque IT 9579 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/mercedes-c200-2.webp',
        angle: 'Profil gauche · Carrosserie gris argent',
      },
      {
        src: '/src/assets/images/deliveries/mercedes-c200-3.webp',
        angle: 'Vue arrière · Contrôle en transit',
      },
      {
        src: '/src/assets/images/deliveries/mercedes-c200-4.webp',
        angle: 'Vue arrière complète · Préparation livraison',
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
    summary:
      'Break allemand alliant dynamisme et volume de coffre · Commandé sur cahier des charges client et livré clé en main.',
    originNote: 'Direction & usage urbain',
    imageAlt: 'BMW Série 3 Touring gris métallisé — plaque IT 4637 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/bmw-serie3-1.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/src/assets/images/deliveries/bmw-serie3-2.webp',
        angle: 'Vue 3/4 avant gauche · Réception client',
      },
      {
        src: '/src/assets/images/deliveries/bmw-serie3-3.webp',
        angle: 'Vue arrière · Hayon Touring',
      },
    ],
  },
  {
    id: 'vw-golf-tsi',
    title: 'Volkswagen Golf TSI Sport',
    brand: 'Volkswagen',
    plate: 'IT 4918 YAMBU',
    category: 'berline',
    color: 'Rouge Sport',
    summary:
      'Compacte allemande dynamique avec jantes sport et double sortie d’échappement · Acheminée via Mokambo.',
    originNote: 'Corridor Mokambo → Likasi',
    imageAlt: 'Volkswagen Golf TSI Sport rouge — plaque IT 4918 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/vw-golf-1.webp',
        angle: 'Vue 3/4 avant gauche · Jantes sport',
      },
      {
        src: '/src/assets/images/deliveries/vw-golf-2.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 4918 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/vw-golf-3.webp',
        angle: 'Vue 3/4 arrière · Double échappement',
      },
      {
        src: '/src/assets/images/deliveries/vw-golf-4.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'bmw-serie1-120i',
    title: 'BMW Série 1 120i',
    brand: 'BMW',
    plate: 'IT 5215 YAMBU',
    category: 'berline',
    color: 'Blanc Alpin',
    summary:
      'Compacte premium propulsion · Contrôle mécanique et visuel complet avant remise finale au propriétaire.',
    originNote: 'Contrôle complet à réception',
    imageAlt: 'BMW Série 1 120i blanc alpin — plaque IT 5215 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/bmw-serie1-1.webp',
        angle: 'Vue 3/4 avant · Plaque IT 5215 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/bmw-serie1-2.webp',
        angle: 'Vue 3/4 arrière gauche',
      },
      {
        src: '/src/assets/images/deliveries/bmw-serie1-3.webp',
        angle: 'Vérification coffre et équipements',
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
    summary:
      'Berline statutaire japonaise réputée pour son agrément V6 et sa fiabilité · Importée directement du Japon.',
    originNote: 'Sourcing Japon → Haut-Katanga',
    imageAlt: 'Toyota Mark X blanc nacré — plaque IT 6514 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/toyota-markx-1.webp',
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
    summary:
      'SUV moderne à transmission intégrale AWD Skyactiv · Confort routier supérieur pour Lubumbashi, Likasi et Kolwezi.',
    originNote: 'Transmission AWD · Livraison RDC',
    imageAlt: 'Mazda CX-5 AWD Skyactiv noir métallisé — plaque IT 0041 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/src/assets/images/deliveries/mazda-cx5-noir-1.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/src/assets/images/deliveries/mazda-cx5-noir-2.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 0041 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/mazda-cx5-noir-3.webp',
        angle: 'Vue arrière · Badge AWD Skyactiv',
      },
    ],
  },
  {
    id: 'mazda-cx5-blanc',
    title: 'Mazda CX-5 Skyactiv',
    brand: 'Mazda',
    plate: 'IT 1846 YAMBU',
    category: 'suv',
    color: 'Blanc Nacré',
    summary:
      'SUV familial économique et élégant · Sourcé au Japon et convoyé avec suivi d’étapes jusqu’à destination.',
    originNote: 'Sourcing Japon → Haut-Katanga',
    imageAlt: 'Mazda CX-5 blanc nacré — plaque IT 1846 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/mazda-cx5-blanc-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 1846 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/mazda-cx5-blanc-2.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/src/assets/images/deliveries/mazda-cx5-blanc-3.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'mazda-cx5-gris',
    title: 'Mazda CX-5',
    brand: 'Mazda',
    plate: 'SOURCING JAPON',
    category: 'suv',
    color: 'Gris Titane',
    summary:
      'Modèle très plébiscité par nos clients du Katanga pour sa garde au sol et son confort sur longs trajets.',
    originNote: 'Corridor Dar es Salaam → RDC',
    imageAlt: 'Mazda CX-5 gris titane — profil véhicule livré par YAMBU BUSINESS SARL',
    photos: [
      {
        src: '/src/assets/images/deliveries/mazda-cx5-gris-1.webp',
        angle: 'Profil latéral gauche',
      },
    ],
  },
  {
    id: 'nissan-juke-sport',
    title: 'Nissan Juke Édition Sport',
    brand: 'Nissan',
    plate: 'IT 0329 YAMBU',
    category: 'suv',
    color: 'Noir & Accents Rouges',
    summary:
      'Crossover urbain au design distinctif avec rétroviseurs rouges et jantes noires · Acheminé depuis Dar es Salaam.',
    originNote: 'Contrôle complet à réception',
    imageAlt: 'Nissan Juke Édition Sport noir accents rouges — plaque IT 0329 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/nissan-juke-1.webp',
        angle: 'Vue 3/4 avant droit · Accents rouges',
      },
      {
        src: '/src/assets/images/deliveries/nissan-juke-2.webp',
        angle: 'Face avant · Plaque IT 0329 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/nissan-juke-3.webp',
        angle: 'Vue 3/4 arrière droit · Jantes noires',
      },
      {
        src: '/src/assets/images/deliveries/nissan-juke-4.webp',
        angle: 'Vue 3/4 arrière gauche',
      },
    ],
  },
  {
    id: 'toyota-rav4-4x4',
    title: 'Toyota RAV4 4x4',
    brand: 'Toyota',
    plate: 'IT 1800 YAMBU',
    category: 'suv',
    color: 'Noir',
    summary:
      'Valeur sûre de la route congolaise : robustesse mécanique Toyota, garde au sol élevée et entretien facilité.',
    originNote: 'Sortie port Dar es Salaam → RDC',
    imageAlt: 'Toyota RAV4 4x4 noir — plaque IT 1800 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/toyota-rav4-1.webp',
        angle: 'Vue 3/4 avant gauche · Réception portuaire',
      },
      {
        src: '/src/assets/images/deliveries/toyota-rav4-2.webp',
        angle: 'Vue 3/4 arrière · Porte-roue de secours',
      },
    ],
  },
  {
    id: 'nissan-xtrail-4x4',
    title: 'Nissan X-Trail 4x4',
    brand: 'Nissan',
    plate: 'IT 9883 YAMBU',
    category: 'suv',
    color: 'Noir',
    summary:
      'SUV tout-terrain spacieux conçu pour conjuguer déplacements familiaux et pistes exigeantes du Katanga.',
    originNote: 'Corridor Dar es Salaam → Mokambo',
    imageAlt: 'Nissan X-Trail 4x4 noir — plaque IT 9883 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/nissan-xtrail-1.webp',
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
    summary:
      'Franchisseur compact à châssis court et transmission intégrale · Parfait pour les axes urbains et chantiers.',
    originNote: 'Châssis court · Transmission 4x4',
    imageAlt: 'Suzuki Jimny 4x4 gris argent — plaque IT 6316 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/suzuki-jimny-1.webp',
        angle: 'Profil latéral droit · Station de transit',
      },
      {
        src: '/src/assets/images/deliveries/suzuki-jimny-2.webp',
        angle: 'Vue arrière · Plaque IT 6316 YAMBU',
      },
    ],
  },
  {
    id: 'mitsubishi-pajero-mini',
    title: 'Mitsubishi Pajero Mini 4x4',
    brand: 'Mitsubishi',
    plate: 'IT 1078 YAMBU',
    category: 'suv',
    color: 'Blanc',
    summary:
      'Mini-4x4 agile, fiable et économique · Commandé sur mesure et acheminé avec suivi logistique intégral.',
    originNote: 'Tout-terrain compact · Japon',
    imageAlt: 'Mitsubishi Pajero Mini 4x4 blanc — plaque IT 1078 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/pajero-mini-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 1078 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/pajero-mini-2.webp',
        angle: 'Vue 3/4 arrière',
      },
      {
        src: '/src/assets/images/deliveries/pajero-mini-3.webp',
        angle: 'Vue arrière · Roue de secours',
      },
    ],
  },

  // =========================================================================
  // C. FAMILIALES, MPV & VIP (9 véhicules)
  // =========================================================================
  {
    id: 'toyota-alphard-vip-blanc',
    title: 'Toyota Alphard VIP 7 Places',
    brand: 'Toyota',
    plate: 'IT 7682 YAMBU',
    category: 'familiale',
    color: 'Blanc Nacré',
    summary:
      'Monospace grand luxe 7 places prisé des familles et dirigeants · Confort salon et livraison clé en main.',
    originNote: 'VIP 7 Places · Sourcing Japon',
    imageAlt: 'Toyota Alphard VIP blanc nacré — plaque IT 7682 YAMBU',
    featuredOnHome: true,
    photos: [
      {
        src: '/src/assets/images/deliveries/alphard-blanc-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 7682 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/alphard-blanc-2.webp',
        angle: 'Vue 3/4 arrière',
      },
    ],
  },
  {
    id: 'ssangyong-korando-turismo',
    title: 'SsangYong Korando Turismo GT',
    brand: 'SsangYong',
    plate: 'IT 7682 YAMBU',
    category: 'familiale',
    color: 'Noir',
    summary:
      'Grand monospace 7 à 9 places importé de Corée du Sud · Idéal pour les délégations d’entreprises et voyages familiaux.',
    originNote: 'Sourcing Corée du Sud · 7–9 Places',
    imageAlt: 'SsangYong Korando Turismo GT noir — véhicule livré par YAMBU BUSINESS SARL',
    photos: [
      {
        src: '/src/assets/images/deliveries/ssangyong-turismo-1.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/src/assets/images/deliveries/ssangyong-turismo-2.webp',
        angle: 'Face avant · Plaque IT 7682 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/ssangyong-turismo-3.webp',
        angle: 'Vue arrière complète',
      },
    ],
  },
  {
    id: 'toyota-alphard-gris',
    title: 'Toyota Alphard Executive',
    brand: 'Toyota',
    plate: 'IT 6070 TSHAMA',
    category: 'familiale',
    color: 'Gris Argent',
    summary:
      'Monospace haut de gamme importé du Japon avec habitacle spacieux et portes coulissantes électriques.',
    originNote: 'Sourcing Japon → Katanga',
    imageAlt: 'Toyota Alphard gris argent — véhicule livré par YAMBU BUSINESS SARL',
    photos: [
      {
        src: '/src/assets/images/deliveries/alphard-gris-1.webp',
        angle: 'Face avant · Contrôle de transit',
      },
      {
        src: '/src/assets/images/deliveries/alphard-gris-2.webp',
        angle: 'Vue arrière · Plaque IT 6070 TSHAMA',
      },
    ],
  },
  {
    id: 'toyota-wish-noir',
    title: 'Toyota Wish 7 Places',
    brand: 'Toyota',
    plate: 'IT 0356 YAMBU',
    category: 'familiale',
    color: 'Noir',
    summary:
      'Familiale 7 places fiable et sobre · Acheminée depuis le port de Dar es Salaam jusqu’au Haut-Katanga.',
    originNote: 'Familiale 7 Places · Japon',
    imageAlt: 'Toyota Wish 7 places noir — plaque IT 0356 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/toyota-wish-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 0356 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/toyota-wish-2.webp',
        angle: 'Face avant complète',
      },
    ],
  },
  {
    id: 'toyota-noah-blanc',
    title: 'Toyota Noah Familiale',
    brand: 'Toyota',
    plate: 'IT 6386 YAMBU',
    category: 'familiale',
    color: 'Blanc',
    summary:
      'Monospace 8 places modulaire reconnu pour son endurance mécanique et la disponibilité des pièces au Katanga.',
    originNote: 'Transit Dar es Salaam → RDC',
    imageAlt: 'Toyota Noah familiale blanc — plaque IT 6386 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/toyota-noah-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 6386 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/toyota-noah-2.webp',
        angle: 'Vue arrière complète · Plaque IT 6386 YAMBU',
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
    summary:
      'Citadine familiale à porte coulissante très appréciée pour sa consommation réduite et sa facilité d’entretien.',
    originNote: 'Livraison client Haut-Katanga',
    imageAlt: 'Toyota Raum gris argent — plaque IT 6238 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/raum-gris-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 6238 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/raum-gris-2.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/src/assets/images/deliveries/raum-gris-3.webp',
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
    summary:
      'Exemplaire livré en finition Bleu Glacier · Contrôle au départ portuaire et acheminement sécurisé via Mokambo.',
    originNote: 'Corridor Dar es Salaam → Mokambo',
    imageAlt: 'Toyota Raum bleu glacier — plaque IT 6816 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/raum-glacier-1.webp',
        angle: 'Vue 3/4 avant droit · Plaque IT 6816 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/raum-glacier-2.webp',
        angle: 'Vue 3/4 avant gauche',
      },
      {
        src: '/src/assets/images/deliveries/raum-glacier-3.webp',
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
    summary:
      'Compacte urbaine économique et spacieuse · Commandée directement au Japon et livrée au client sans intermédiaire.',
    originNote: 'Sourcing Japon → Likasi',
    imageAlt: 'Toyota Raum bleu ciel — plaque IT 0634 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/raum-bleu-ciel-1.webp',
        angle: 'Face avant · Plaque IT 0634 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/raum-bleu-ciel-2.webp',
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
    summary:
      'Réceptionnée au port de Dar es Salaam avec immatriculation de transit YAMBU pour acheminement vers la RDC.',
    originNote: 'Sortie port Dar es Salaam',
    imageAlt: 'Toyota Raum blanc — plaque IT 2644 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/raum-blanc-1.webp',
        angle: 'Vue 3/4 avant · Sortie port Dar es Salaam',
      },
      {
        src: '/src/assets/images/deliveries/raum-blanc-2.webp',
        angle: 'Face avant · Plaque IT 2644 YAMBU',
      },
    ],
  },

  // =========================================================================
  // D. CAMIONS BENNE & UTILITAIRES PRO (3 véhicules)
  // =========================================================================
  {
    id: 'mitsubishi-fuso-fighter',
    title: 'Mitsubishi Fuso Fighter Benne',
    brand: 'Mitsubishi',
    plate: 'FK727D · JAPON',
    category: 'utilitaire',
    color: 'Blanc & Benne Basculante',
    summary:
      'Camion benne poids lourd importé du Japon pour les chantiers BTP, terrassements et opérations minières du Katanga.',
    originNote: 'Poids Lourd · Chantiers BTP & Mines',
    imageAlt: 'Camion Mitsubishi Fuso Fighter Benne import Japon — YAMBU BUSINESS SARL',
    featuredOnHome: true,
    photos: [
      {
        src: '/src/assets/images/deliveries/fuso-fighter-1.webp',
        angle: 'Vue 3/4 avant droit · Cabine et benne',
      },
      {
        src: '/src/assets/images/deliveries/fuso-fighter-2.webp',
        angle: 'Face avant cabine Fuso Fighter',
      },
      {
        src: '/src/assets/images/deliveries/fuso-fighter-3.webp',
        angle: 'Vue 3/4 arrière · Benne basculante',
      },
      {
        src: '/src/assets/images/deliveries/fuso-fighter-4.webp',
        angle: 'Vue arrière · Essieu roues jumelées',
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
    summary:
      'Camion benne polyvalent très recherché par les entrepreneurs de Lubumbashi, Likasi et Kolwezi pour le transport de matériaux.',
    originNote: 'Utilitaire BTP · Transit Dar → RDC',
    imageAlt: 'Mitsubishi Canter Benne blanc — plaque IT 0395 YAMBU',
    photos: [
      {
        src: '/src/assets/images/deliveries/mitsubishi-canter-1.webp',
        angle: 'Vue 3/4 avant gauche · Plaque IT 0395 YAMBU',
      },
      {
        src: '/src/assets/images/deliveries/mitsubishi-canter-2.webp',
        angle: 'Vue 3/4 avant droit',
      },
      {
        src: '/src/assets/images/deliveries/mitsubishi-canter-3.webp',
        angle: 'Face avant complète',
      },
    ],
  },
  {
    id: 'honda-acty-4wd',
    title: 'Honda Acty Attack 4WD',
    brand: 'Honda',
    plate: 'IT 1536 NORBERT-TK',
    category: 'utilitaire',
    color: 'Blanc',
    summary:
      'Mini pick-up utilitaire 4x4 à plateau rabattable · Idéal pour l’agriculture, la logistique de proximité et les dépôts.',
    originNote: 'Mini Pick-up 4WD · Japon',
    imageAlt: 'Honda Acty Attack 4WD mini pick-up blanc — livraison YAMBU BUSINESS SARL',
    photos: [
      {
        src: '/src/assets/images/deliveries/honda-acty-1.webp',
        angle: 'Vue 3/4 avant droit · Plateau utilitaire',
      },
      {
        src: '/src/assets/images/deliveries/honda-acty-2.webp',
        angle: 'Vue 3/4 avant gauche',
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
      "YAMBU'S BUSINESS SARL recherche et commande votre véhicule sur 8 marchés internationaux selon votre budget, coordonne le transit maritime jusqu'au port de Dar es Salaam puis l'acheminement routier via la douane de Mokambo jusqu'à Lubumbashi, Likasi et Kolwezi. Vous pouvez joindre des photos du modèle souhaité directement dans notre formulaire de commande.",
  },
  {
    question:
      'Comment se déroule le transit depuis le port de Dar es Salaam via la douane de Mokambo ?',
    answer:
      "Dès l'accostage au port de Dar es Salaam, notre équipe procède à la réception, au contrôle visuel avec photos et à la pose de la plaque de transit IT YAMBU. Le véhicule est ensuite acheminé par la route jusqu'à la frontière de Mokambo pour les formalités douanières avant remise clé en main à Lubumbashi, Likasi ou Kolwezi.",
  },
  {
    question: "Quels moyens de paiement accepte YAMBU'S BUSINESS SARL ?",
    answer:
      "Les règlements s'effectuent exclusivement sur facture officielle après validation de votre devis : virements bancaires SWIFT, cartes Visa et Mastercard, ainsi que Mobile Money (M-Pesa, Airtel Money, Orange Money) en USD ou CDF, avec reçu vérifiable.",
  },
  {
    question: 'Comment commander une pièce de rechange exacte ou envoyer une photo/VIN ?',
    answer:
      "Indiquez la marque, le modèle, l'année et idéalement le numéro de châssis (VIN) dans notre formulaire Pièces, en joignant la photo de la pièce ou de la carte grise. Notre équipe confirme la référence constructeur exacte, le prix et le délai avant toute facturation.",
  },
  {
    question:
      'Proposez-vous la location de 4x4, SUV et MPV à Likasi, Lubumbashi et Kolwezi ?',
    answer:
      "Oui. Nous mettons à disposition des berlines de direction, SUV/4x4 pour missions et sites miniers ainsi que des MPV 7 à 9 places avec ou sans chauffeur, en courte ou longue durée dans tout le Haut-Katanga et le Lualaba, sur devis transparent.",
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
