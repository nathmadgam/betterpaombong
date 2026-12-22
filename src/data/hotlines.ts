import type { SourceLink } from './yamlLoader';

/**
 * Emergency and public health numbers, shown in the red bar at the top of
 * every page and on /hotlines. Every group names where its numbers come from.
 *
 * Before changing a number, find it in a public source and update the source
 * link and CHECKED_ON. People may call these in an emergency.
 */
export const CHECKED_ON = '22 December 2026';

export interface PhoneNumber {
  /** Written the way people dial it, e.g. (044) 761-3199. */
  number: string;
  /** What sets this number apart, e.g. "Globe" or "Text". */
  note?: string;
}

export interface Hotline {
  name: string;
  detail?: string;
  numbers: PhoneNumber[];
}

export interface HotlineGroup {
  id: string;
  title: string;
  description?: string;
  hotlines: Hotline[];
  sources: SourceLink[];
}

/** Turns a local number into a tel: link that also works on roaming phones. */
export function telHref(number: string): string {
  const digits = number.replace(/\D/g, '');
  return `tel:${digits.startsWith('0') ? `+63${digits.slice(1)}` : digits}`;
}

export const NATIONAL_EMERGENCY_NUMBER = '911';

const MDRRMO_LANDLINE = '(044) 761-3199';
const AMBULANCE = '0939-402-7467';

/** The numbers in the bar at the top of every page, most urgent first. */
export const barHotlines = [
  { label: 'Emergency', number: NATIONAL_EMERGENCY_NUMBER },
  { label: 'MDRRMO', number: MDRRMO_LANDLINE },
  { label: 'Ambulance', number: AMBULANCE },
];

export const hotlineGroups: HotlineGroup[] = [
  {
    id: 'paombong',
    title: 'In Paombong',
    description:
      'Municipal offices and health centers. We could not confirm which of these are answered at night. If nobody picks up, call 911.',
    hotlines: [
      {
        name: 'Disaster office (MDRRMO)',
        detail:
          'Floods, storms, rescue and evacuation. MDRRMO Building, Poblacion.',
        numbers: [{ number: MDRRMO_LANDLINE }, { number: '0920-617-8343' }],
      },
      {
        name: 'Rural Health Unit ambulance',
        numbers: [{ number: AMBULANCE }],
      },
      {
        name: 'Municipal Health Office and Rural Health Unit I',
        detail: 'Poblacion.',
        numbers: [{ number: '(044) 760-4041' }],
      },
      {
        name: 'Rural Health Unit II',
        detail: 'Pinagtulayan, San Isidro II.',
        numbers: [{ number: '(044) 764-6101' }],
      },
      {
        name: 'Super Health Center',
        detail: 'Hangga, San Isidro II.',
        numbers: [{ number: '0918-352-5076' }],
      },
      {
        name: 'San Pascual Baylon Maternity and General Hospital',
        detail:
          "Private. The only hospital in Paombong on the Department of Health's list. Provincial Road, Santo Niño.",
        numbers: [{ number: '(044) 665-2818' }],
      },
      {
        name: 'Social Welfare Office (MSWDO)',
        detail: 'Relief, crisis assistance, and abuse of women or children.',
        numbers: [{ number: '(044) 760-7029' }],
      },
      {
        name: "Mayor's Office",
        numbers: [{ number: '(044) 794-0052' }],
      },
    ],
    sources: [
      {
        label: 'Municipality of Paombong, Contact Us',
        url: 'https://paombong.gov.ph/contact-us/',
      },
      {
        label: 'MDRRMO page',
        url: 'https://paombong.gov.ph/departments/municipal-disaster-risk-reduction-and-management-office/',
      },
      {
        label: 'Municipal Health Office page',
        url: 'https://paombong.gov.ph/departments/municipal-health-office/',
      },
      {
        label: 'Department of Health facility registry',
        url: 'https://nhfr.doh.gov.ph/',
      },
    ],
  },
  {
    id: 'bulacan',
    title: 'Province of Bulacan',
    hotlines: [
      {
        name: 'Bulacan Rescue',
        detail:
          "The province's disaster office and rescue team. Its operations center is open 24 hours.",
        numbers: [
          { number: '(044) 791-0566' },
          { number: '0905-333-3319', note: 'Globe' },
          { number: '0942-367-1455', note: 'Sun' },
        ],
      },
    ],
    sources: [
      {
        label: 'Bulacan PDRRMO',
        url: 'https://pdrrmo.bulacan.gov.ph/about-us/',
      },
    ],
  },
  {
    id: 'national',
    title: 'National',
    hotlines: [
      {
        name: 'Philippine Red Cross',
        detail: 'Emergency response, disaster relief and blood.',
        numbers: [{ number: '143' }],
      },
      {
        name: 'NCMH Crisis Hotline',
        detail:
          'National Center for Mental Health, open 24 hours. For emotional distress, or if you are worried about someone.',
        numbers: [
          { number: '1553' },
          { number: '0917-899-8727' },
          { number: '0919-057-1553' },
        ],
      },
      {
        name: 'Philippine Coast Guard',
        detail: 'Rescue and safety at sea.',
        numbers: [
          { number: '(02) 8527-3877' },
          { number: '0917-724-3682', note: 'Text' },
        ],
      },
      {
        name: "Citizens' Complaint Hotline",
        detail:
          'Red tape or corruption in national government offices. Not for emergencies.',
        numbers: [{ number: '8888' }],
      },
    ],
    sources: [
      {
        label: 'BetterGov.ph hotlines list',
        url: 'https://bettergov.ph/philippines/hotlines',
      },
      {
        label: 'Manila Bulletin on the NCMH hotline',
        url: 'https://mb.com.ph/2026/01/03/doh-nearly-1000-callers-seek-help-from-mental-health-hotline',
      },
      {
        label: 'Executive Order No. 6, s. 2016',
        url: 'https://lawphil.net/executive/execord/eo2016/eo_6_2016.html',
      },
    ],
  },
];
