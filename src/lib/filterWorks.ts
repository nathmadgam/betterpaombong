import { barangays } from '../data/barangays';
import {
  workTypes,
  type PublicWork,
  type WorkStatus,
  type WorkType,
} from '../data/publicWorks';
import { normalize } from './normalize';
import { shortPeso } from './peso';

export interface WorkFilters {
  q: string;
  type: WorkType | null;
  barangay: string | null;
  status: WorkStatus | null;
  sort: 'newest' | 'cost';
}

const barangayNames = new Map(barangays.map(({ slug, name }) => [slug, name]));

/** Everything about a contract that someone may type, ready to search. */
const searchText = (work: PublicWork) =>
  normalize(
    [
      work.id,
      work.title,
      work.record,
      workTypes[work.type].label,
      ...work.barangays.map(slug => barangayNames.get(slug)),
      ...work.contractors.map(({ name }) => name),
    ].join(' ')
  );

/** The contracts that match every filter, in the order asked for. */
export function filterWorks(works: PublicWork[], filters: WorkFilters) {
  const words = normalize(filters.q).split(/\s+/).filter(Boolean);

  return works
    .filter(
      work =>
        (!filters.type || work.type === filters.type) &&
        (!filters.barangay || work.barangays.includes(filters.barangay)) &&
        (!filters.status || work.status === filters.status) &&
        (words.length === 0 ||
          words.every(word => searchText(work).includes(word)))
    )
    .sort(
      (a, b) =>
        (filters.sort === 'cost' ? (b.cost ?? 0) - (a.cost ?? 0) : 0) ||
        // Contract IDs start with the year, so the highest is the newest
        b.id.localeCompare(a.id)
    );
}

export const totalCost = (works: PublicWork[]) =>
  works.reduce((sum, { cost }) => sum + (cost ?? 0), 0);

/** One line about a list: how many contracts and what they cost together. */
export function describeWorks(works: PublicWork[]) {
  const count = `${works.length} contract${works.length === 1 ? '' : 's'}`;
  const withoutCost = works.filter(({ cost }) => cost === null).length;
  if (withoutCost === works.length) return `${count}, with no cost listed yet`;

  const total = `${count}, ${shortPeso(totalCost(works))}`;
  return withoutCost > 0
    ? `${total} in total, not counting ${withoutCost} with no cost listed yet`
    : works.length > 1
      ? `${total} in total`
      : total;
}
