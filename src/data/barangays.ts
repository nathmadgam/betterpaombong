/**
 * The 14 barangays, for the map on the home page.
 *
 * Outlines are simplified from the boundary files that NAMRIA and the PSA
 * publish through OCHA (CC BY 3.0 IGO), by way of
 * https://github.com/faeldon/philippines-json-maps. They show roughly where a
 * barangay is and must not be used to settle a boundary.
 */
export interface Barangay {
  name: string;
  /** Heading on /government/departments/barangays. */
  slug: string;
  /** SVG path in the map's own units: 422 wide, 1000 tall, north at the top. */
  outline: string;
  /** Where the name goes on the map. */
  center: [number, number];
  /** Too small to hold its own name on the map. */
  small?: boolean;
  /** 2020 census. */
  population: number;
  /** From the municipal tax maps. */
  hectares: number;
  /** Public schools, health facilities and landmarks. */
  places: string[];
}

export const MAP_WIDTH = 422;
export const MAP_HEIGHT = 1000;

const HEALTH_STATION = 'Barangay health station';

export const barangays: Barangay[] = [
  {
    name: 'Binakod',
    slug: 'binakod',
    outline:
      'M358 649L249 610L238 545L209 581L125 574L111 635L155 663L92 738L101 808L156 757L242 851L290 837L369 813Z',
    center: [237, 710],
    population: 1886,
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
    outline: 'M285 142L296 46L173 0L150 71L246 145Z',
    center: [228, 76],
    population: 4708,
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
    outline: 'M275 322L264 321L268 378L274 325Z',
    center: [269, 344],
    small: true,
    population: 1423,
    hectares: 6.59,
    places: [HEALTH_STATION],
  },
  {
    name: 'Masukol',
    slug: 'masukol',
    outline: 'M290 837L242 851L156 757L101 808L93 894L161 969L262 959L276 890Z',
    center: [183, 876],
    population: 1389,
    hectares: 491.47,
    places: ['Masukol Elementary School', HEALTH_STATION],
  },
  {
    name: 'Pinalagdan',
    slug: 'pinalagdan',
    outline: 'M246 145L150 71L92 132L93 176L141 179Z',
    center: [153, 134],
    population: 3253,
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
    outline: 'M275 322L261 292L251 306L264 321Z',
    center: [263, 309],
    small: true,
    population: 1462,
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
    outline: 'M215 272L221 337L251 306L261 292Z',
    center: [233, 301],
    small: true,
    population: 3427,
    hectares: 40.43,
    places: ['Pulo Elementary School', HEALTH_STATION, 'Municipal Market'],
  },
  {
    name: 'San Isidro II',
    slug: 'san-isidro-ii',
    outline:
      'M141 179L93 176L50 293L0 348L43 406L52 497L82 447L137 466L205 416L221 337L215 272Z',
    center: [121, 332],
    population: 12011,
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
    outline:
      'M389 345L274 325L268 378L281 404L238 545L249 610L358 649L413 613L421 478L384 405Z',
    center: [332, 496],
    population: 5209,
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
    outline:
      'M251 306L221 337L205 416L137 466L82 447L52 497L34 576L84 649L92 738L155 663L111 635L125 574L209 581L238 545L281 404L268 378L264 321Z',
    center: [158, 514],
    population: 4810,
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
    outline: 'M361 311L262 291L261 292L275 322L274 325L389 345Z',
    center: [325, 320],
    population: 3176,
    hectares: 102.41,
    places: [HEALTH_STATION],
  },
  {
    name: 'Santa Cruz',
    slug: 'santa-cruz',
    outline: 'M369 813L290 837L276 890L281 950L374 1000L399 983L413 852Z',
    center: [347, 903],
    population: 1386,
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
    outline: 'M361 311L371 260L302 226L262 291Z',
    center: [321, 274],
    population: 3574,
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
    outline: 'M302 226L285 142L246 145L141 179L215 272L261 292L262 291Z',
    center: [229, 206],
    population: 7982,
    hectares: 199.97,
    places: ['Santo Rosario Elementary School', `${HEALTH_STATION}, Central`],
  },
];
