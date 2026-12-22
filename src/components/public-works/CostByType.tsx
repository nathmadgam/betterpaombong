import {
  workTypes,
  type PublicWork,
  type WorkType,
} from '../../data/publicWorks';
import { totalCost } from '../../lib/filterWorks';
import { shortPeso } from '../../lib/peso';
import Section from '../ui/Section';

const count = (works: PublicWork[]) =>
  `${works.length} contract${works.length === 1 ? '' : 's'}`;

/** What the money is for: one bar per type of work, longest first. */
export default function CostByType({
  works,
  onSelect,
}: {
  works: PublicWork[];
  onSelect: (type: WorkType) => void;
}) {
  const total = totalCost(works);
  const shared = works.filter(work => work.shared);
  const rows = (Object.keys(workTypes) as WorkType[])
    .map(type => {
      const ofType = works.filter(work => work.type === type);
      return { type, works: ofType, cost: totalCost(ofType) };
    })
    .sort((a, b) => b.cost - a.cost);
  const [top] = rows;

  return (
    <Section>
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_5fr]">
        <div>
          <h2 className="max-w-[18ch] text-[clamp(24px,3vw,32px)] font-bold leading-tight tracking-[-0.02em]">
            {Math.round((top.cost / total) * 100)}% of the cost is for{' '}
            {workTypes[top.type].label.toLowerCase()}
          </h2>
          <p className="mt-3 max-w-[44ch] leading-relaxed text-ed-ink-2">
            The list has {count(works)} since 2016, worth {shortPeso(total)} so
            far. Of these, {shared.length} are shared with nearby towns, and
            count here at their full cost.
          </p>
        </div>

        <ul className="border-b border-ed-rule">
          {rows.map(({ type, works: ofType, cost }) => (
            <li
              key={type}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-ed-rule py-4"
            >
              <button
                type="button"
                onClick={() => onSelect(type)}
                className="relative justify-self-start text-left font-display text-lg font-semibold leading-snug text-ed-navy underline decoration-1 underline-offset-4 after:absolute after:-inset-x-2 after:-inset-y-2.5 hover:decoration-2"
              >
                {workTypes[type].label}
              </button>
              <p className="text-right font-semibold tabular-nums">
                {shortPeso(cost)}
              </p>
              <div aria-hidden="true" className="col-span-2 mt-2.5 h-3">
                <div
                  className="h-full min-w-0.5 bg-ed-navy"
                  style={{ width: `${(cost / top.cost) * 100}%` }}
                />
              </div>
              <p className="col-span-2 mt-2 text-[15px] leading-snug text-ed-ink-2">
                {count(ofType)}. {workTypes[type].detail}.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
