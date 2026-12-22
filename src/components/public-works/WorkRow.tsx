import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  recordUrl,
  workStatuses,
  workTypes,
  type PublicWork,
} from '../../data/publicWorks';
import { exactPeso, shortPeso } from '../../lib/peso';
import SmartLink from '../ui/SmartLink';
import StatusIcon from './StatusIcon';

const formatDay = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', options);
const monthOf = (date: string) =>
  formatDay(date, { month: 'long', year: 'numeric' });
const dayOf = (date: string) =>
  formatDay(date, { day: 'numeric', month: 'long', year: 'numeric' });

function describeStatus({ status, finished, progress }: PublicWork) {
  if (status === 'finished' && finished) return `Finished ${monthOf(finished)}`;
  if (status === 'under-way') return `Under way, ${progress}% done`;
  return workStatuses[status];
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-ed-ink-2">{label}</dt>
      <dd className="mt-0.5 leading-snug">{children}</dd>
    </div>
  );
}

/** Column widths shared by the rows and the headings above them. */
export const rowColumns =
  'md:grid-cols-[minmax(0,1fr)_8rem_14rem_1.25rem] md:gap-x-6';

/** One contract: a line to scan, which opens to show the whole record. */
export default function WorkRow({ work }: { work: PublicWork }) {
  const { id, title, record, type, cost, started, finished, contractors } =
    work;

  return (
    <li className="border-t border-ed-rule">
      <details className="group">
        <summary
          className={`grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.25rem] items-start gap-x-4 gap-y-1.5 py-4 -outline-offset-2 hover:text-ed-navy ${rowColumns} [&::-webkit-details-marker]:hidden`}
        >
          <span>
            <span className="block font-semibold leading-snug">{title}</span>
            <span className="mt-0.5 block text-[15px] text-ed-ink-2">
              {workTypes[type].label}
            </span>
          </span>
          <span className="tabular-nums max-md:order-1 max-md:col-span-2 md:text-right">
            {cost === null ? (
              <span className="text-ed-ink-2">
                <span className="md:sr-only">No cost listed yet</span>
                <span aria-hidden="true" className="max-md:hidden">
                  –
                </span>
              </span>
            ) : (
              shortPeso(cost)
            )}
          </span>
          <span className="flex items-start gap-2 text-ed-ink-2 max-md:order-1 max-md:col-span-2">
            <span className="mt-[3px]">
              <StatusIcon work={work} />
            </span>
            {describeStatus(work)}
          </span>
          <ChevronDown
            className="mt-0.5 h-5 w-5 text-ed-navy transition-transform group-open:rotate-180"
            aria-hidden
          />
        </summary>

        <div className="pb-6 pt-1">
          <dl className="grid gap-x-8 gap-y-4 bg-ed-paper-2 p-4 sm:grid-cols-2 md:p-6 xl:grid-cols-3">
            <div className="sm:col-span-2 xl:col-span-3">
              <dt className="text-sm text-ed-ink-2">Official wording</dt>
              <dd className="mt-0.5 max-w-[70ch] break-words text-[15px] leading-relaxed">
                {record}
              </dd>
            </div>
            <Fact label={contractors.length > 1 ? 'Contractors' : 'Contractor'}>
              {contractors.length === 0
                ? workStatuses['not-awarded']
                : contractors.map(({ name, revoked }) => (
                    <span key={name} className="block">
                      {name}
                      {revoked && (
                        <span className="text-ed-ink-2">
                          {' '}
                          (marked &ldquo;REVOKED&rdquo; on the portal)
                        </span>
                      )}
                    </span>
                  ))}
            </Fact>
            <Fact label="Contract cost">
              <span className="tabular-nums">
                {cost === null ? 'Not listed yet' : exactPeso(cost)}
              </span>
              {work.shared && (
                <span className="text-ed-ink-2">
                  {' '}
                  (includes work in other towns)
                </span>
              )}
            </Fact>
            <Fact label="National budget of">{work.budgetYear}</Fact>
            {started && <Fact label="Started">{dayOf(started)}</Fact>}
            {finished && <Fact label="Finished">{dayOf(finished)}</Fact>}
            <Fact label="Contract ID">{id}</Fact>
            <div className="self-end sm:col-span-2 xl:col-span-3">
              <SmartLink
                href={recordUrl(id)}
                className="inline-flex min-h-11 items-center text-ed-navy underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                Official record on the DPWH portal
                <span className="sr-only">: {title}</span>
              </SmartLink>
            </div>
          </dl>
        </div>
      </details>
    </li>
  );
}
