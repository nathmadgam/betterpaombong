import { useId, useState, type ReactNode } from 'react';
import { barangays } from '../../data/barangays';
import {
  workStatuses,
  workTypes,
  type PublicWork,
  type WorkStatus,
  type WorkType,
} from '../../data/publicWorks';
import {
  describeWorks,
  filterWorks,
  type WorkFilters,
} from '../../lib/filterWorks';
import { cn } from '../../lib/utils';
import { buttonClass } from '../ui/buttonClass';
import WorkRow, { rowColumns } from './WorkRow';

const PAGE_SIZE = 20;

const fieldClass =
  'mt-2 h-12 w-full border border-ed-ink-2 bg-ed-paper px-3 text-base text-ed-ink hover:border-ed-navy';

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block font-display text-base font-semibold"
      >
        {label}
      </label>
      {children(id)}
    </div>
  );
}

interface WorksListProps {
  works: PublicWork[];
  filters: WorkFilters;
  onChange: (change: Partial<WorkFilters>) => void;
}

/** Every contract, with filters. The filters are kept in the page's address. */
export default function WorksList({
  works,
  filters,
  onChange,
}: WorksListProps) {
  const [shown, setShown] = useState(PAGE_SIZE);
  const update = (change: Partial<WorkFilters>) => {
    setShown(PAGE_SIZE);
    onChange(change);
  };
  const clear = () =>
    update({ q: '', type: null, barangay: null, status: null });

  const matches = filterWorks(works, filters);
  // The number on each status button counts what it would show
  const anyStatus = filterWorks(works, { ...filters, status: null });
  const statuses: [WorkStatus | null, string, number][] = [
    [null, 'All', anyStatus.length],
    ...(Object.entries(workStatuses) as [WorkStatus, string][]).map(
      ([status, label]): [WorkStatus, string, number] => [
        status,
        label,
        anyStatus.filter(work => work.status === status).length,
      ]
    ),
  ];
  const isFiltered =
    matches.length < works.length || filters.q.trim().length > 0;

  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_5fr]">
      <form
        role="search"
        aria-label="Public works"
        onSubmit={e => e.preventDefault()}
        className="grid grid-cols-2 gap-x-4 gap-y-5 self-start lg:sticky lg:top-[calc(var(--header-height,76px)+1.5rem)] lg:max-w-[340px] lg:grid-cols-1"
      >
        <Field label="Search" className="max-lg:col-span-2">
          {id => (
            <input
              id={id}
              type="search"
              autoComplete="off"
              placeholder="Try covered court"
              value={filters.q}
              onChange={e => update({ q: e.target.value })}
              className={cn(fieldClass, 'placeholder:text-ed-ink-2')}
            />
          )}
        </Field>
        <Field label="Barangay">
          {id => (
            <select
              id={id}
              value={filters.barangay ?? ''}
              onChange={e => update({ barangay: e.target.value || null })}
              className={fieldClass}
            >
              <option value="">All</option>
              {barangays.map(({ slug, name }) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Type of work">
          {id => (
            <select
              id={id}
              value={filters.type ?? ''}
              onChange={e =>
                update({ type: (e.target.value as WorkType) || null })
              }
              className={fieldClass}
            >
              <option value="">All</option>
              {Object.entries(workTypes).map(([type, { label }]) => (
                <option key={type} value={type}>
                  {label}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Sort by">
          {id => (
            <select
              id={id}
              value={filters.sort}
              onChange={e =>
                update({ sort: e.target.value as WorkFilters['sort'] })
              }
              className={fieldClass}
            >
              <option value="newest">Newest</option>
              <option value="cost">Highest cost</option>
            </select>
          )}
        </Field>
      </form>

      <div>
        <div
          role="group"
          aria-label="Status"
          className="flex flex-wrap gap-2 md:gap-2.5"
        >
          {statuses.map(([status, label, count]) => (
            <button
              key={label}
              type="button"
              aria-pressed={filters.status === status}
              onClick={() => update({ status })}
              className={cn(
                'flex min-h-11 items-center gap-2 border px-3.5 text-base transition-colors',
                filters.status === status
                  ? 'border-ed-navy bg-ed-navy font-semibold text-white'
                  : 'border-ed-rule-strong hover:border-ed-navy hover:text-ed-navy'
              )}
            >
              {label}
              <span className="tabular-nums">{count}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex min-h-11 flex-wrap items-center justify-between gap-x-6">
          <p role="status" className="text-ed-ink-2">
            {matches.length > 0
              ? describeWorks(matches)
              : 'No contract matches these filters.'}
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={clear}
              className="min-h-11 text-ed-navy underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              Clear the filters
            </button>
          )}
        </div>

        {matches.length > 0 && (
          <>
            <div
              aria-hidden="true"
              className={cn(
                'mt-2 hidden pb-2 text-sm text-ed-ink-2 md:grid',
                rowColumns
              )}
            >
              <span>Project</span>
              <span className="text-right">Cost</span>
              <span>Status</span>
            </div>
            <ul className="border-b border-ed-rule max-md:mt-2">
              {matches.slice(0, shown).map(work => (
                <WorkRow key={work.id} work={work} />
              ))}
            </ul>
          </>
        )}

        {matches.length > shown && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => setShown(shown + PAGE_SIZE)}
              className={buttonClass.secondary}
            >
              Show {Math.min(PAGE_SIZE, matches.length - shown)} more
            </button>
            <p className="text-ed-ink-2">
              Showing {shown} of {matches.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
