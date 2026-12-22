/**
 * Contracts of the Department of Public Works and Highways (DPWH) for work in
 * Paombong, from its Transparency Portal. The portal does not let scripts read
 * it, so the list in publicWorks.json is updated by hand. CONTENT-MANAGEMENT.md
 * explains how.
 */
export const READ_ON = '22 December 2026';

export const PORTAL_URL = 'https://transparency.dpwh.gov.ph/';

/** The portal's own page about one contract. */
export const recordUrl = (id: string) => `${PORTAL_URL}?project=${id}`;

export const workTypes = {
  'flood-control': {
    label: 'Flood control',
    detail: 'Bank protection, dikes, seawalls and drainage',
  },
  roads: { label: 'Roads', detail: 'Barangay, farm and provincial roads' },
  buildings: {
    label: 'Buildings',
    detail: 'Schools, covered courts, barangay halls and offices',
  },
  bridges: { label: 'Bridges', detail: 'For vehicles and for people on foot' },
  water: {
    label: 'Water supply',
    detail: 'A solar water system and rainwater collectors',
  },
};

export type WorkType = keyof typeof workTypes;

/** In the order people are most likely to ask about them. */
export const workStatuses = {
  'under-way': 'Under way',
  'not-started': 'Not started',
  'not-awarded': 'Not awarded yet',
  finished: 'Finished',
};

export type WorkStatus = keyof typeof workStatuses;

export interface PublicWork {
  /** The contract ID on the portal. */
  id: string;
  /** What it is and where, in our own plain words. */
  title: string;
  /** The description exactly as the portal has it. */
  record: string;
  type: WorkType;
  /** Slugs from barangays.ts; empty when the record names none. */
  barangays: string[];
  status: WorkStatus;
  /** How much of the work is done, in percent. Only while it is under way. */
  progress?: number;
  /** The contract cost in pesos; null until the contract is awarded. */
  cost: number | null;
  started: string | null;
  finished: string | null;
  budgetYear: number;
  /** `revoked` copies the "[REVOKED]" mark the portal puts by some names. */
  contractors: { name: string; revoked?: boolean }[];
  /** Part of the work is in another town. */
  shared?: boolean;
}

/** Loaded only on the page that shows it, because the list is long. */
export async function loadPublicWorks(): Promise<PublicWork[]> {
  const { default: works } = await import('./publicWorks.json');
  return works as PublicWork[];
}
