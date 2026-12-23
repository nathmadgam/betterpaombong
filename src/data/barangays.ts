/** The 14 barangays. Their shapes are in barangayMap.ts. */
export interface Barangay {
  name: string;
  /** Heading on /government/departments/barangays. */
  slug: string;
  /** Where the name goes on the map. */
  center: [number, number];
  /** 2024 census, from the PSA. */
  population: number;
  /** From the municipal tax maps. */
  hectares: number;
  /** Public schools, health facilities and landmarks. */
  places: string[];
}

const HEALTH_STATION = 'Barangay health station';

export const barangays: Barangay[] = [
  {
    name: 'Binakod',
    slug: 'binakod',
    center: [228, 706],
    population: 2316,
    hectares: 444.77,
    places: [
      'Binakod Elementary School',
      'Lantad Elementary School',
      HEALTH_STATION,
      'General Isidoro Torres Monument',
    ],
  },
  {
    name: 'Kapitangan',
    slug: 'kapitangan',
    center: [226, 66],
    population: 4788,
    hectares: 208.68,
    places: [
      'Kapitangan Elementary School',
      'Kapitangan National High School',
      `${HEALTH_STATION}, Purok 4`,
      'Sto. Cristo Chapel',
    ],
  },
  {
    name: 'Malumot',
    slug: 'malumot',
    center: [271, 365],
    population: 1409,
    hectares: 6.59,
    places: [HEALTH_STATION],
  },
  {
    name: 'Masukol',
    slug: 'masukol',
    center: [140, 863],
    population: 1444,
    hectares: 491.47,
    places: ['Masukol Elementary School', HEALTH_STATION],
  },
  {
    name: 'Pinalagdan',
    slug: 'pinalagdan',
    center: [212, 134],
    population: 3334,
    hectares: 160.47,
    places: [
      'Pinalagdan Elementary School',
      'Pinalagdan High School',
      `${HEALTH_STATION}, Gumitna`,
    ],
  },
  {
    name: 'Poblacion',
    slug: 'poblacion',
    center: [265, 309],
    population: 1546,
    hectares: 9.07,
    places: [
      'Rural Health Unit I',
      'Paombong Birthing Station',
      'Disaster office (MDRRMO Building)',
      'Paombong Church and Convent',
    ],
  },
  {
    name: 'San Isidro I',
    slug: 'san-isidro-i',
    center: [198, 298],
    population: 3516,
    hectares: 40.43,
    places: ['Pulo Elementary School', HEALTH_STATION, 'Municipal Market'],
  },
  {
    name: 'San Isidro II',
    slug: 'san-isidro-ii',
    center: [108, 252],
    population: 12271,
    hectares: 483.71,
    places: [
      'Pinagtulayan Elementary School',
      'Rural Health Unit II, Pinagtulayan',
      'Super Health Center, Hangga',
      'Community Fish Landing Center',
    ],
  },
  {
    name: 'San Jose',
    slug: 'san-jose',
    center: [332, 544],
    population: 6462,
    hectares: 997.51,
    places: [
      'San Jose Elementary School',
      HEALTH_STATION,
      'San Jose Fish Port, Sitio Wawa',
    ],
  },
  {
    name: 'San Roque',
    slug: 'san-roque',
    center: [172, 480],
    population: 4888,
    hectares: 708.63,
    places: [
      'Paombong Central School',
      'San Roque National High School',
      HEALTH_STATION,
    ],
  },
  {
    name: 'San Vicente',
    slug: 'san-vicente',
    center: [333, 333],
    population: 3280,
    hectares: 102.41,
    places: [HEALTH_STATION],
  },
  {
    name: 'Santa Cruz',
    slug: 'santa-cruz',
    center: [329, 892],
    population: 1550,
    hectares: 421.83,
    places: [
      'Santa Cruz Elementary School',
      'Santa Cruz National High School',
      HEALTH_STATION,
    ],
  },
  {
    name: 'Santo Niño',
    slug: 'santo-nino',
    center: [312, 266],
    population: 3625,
    hectares: 108.05,
    places: [
      'Santo Niño Elementary School',
      HEALTH_STATION,
      'San Pascual Baylon hospital (private)',
    ],
  },
  {
    name: 'Santo Rosario',
    slug: 'santo-rosario',
    center: [225, 218],
    population: 8024,
    hectares: 199.97,
    places: ['Santo Rosario Elementary School', `${HEALTH_STATION}, Central`],
  },
];
