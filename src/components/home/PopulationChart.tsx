import { useState } from 'react';
import { census } from '../../data/population';
import { useWidth } from '../../hooks/useWidth';

const HEIGHT = 240;
const TOP = 26;
const BOTTOM = 28;
/** Room at both ends for the dots and their labels. */
const SIDE = 8;
const MAX = 60000;

const [firstYear, firstCount] = census[0];
const [lastYear, lastCount] = census[census.length - 1];

const format = (count: number) => count.toLocaleString('en-US');

/** Every census count of the town as one line, to scale in time. */
export default function PopulationChart() {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  const x = (year: number) =>
    SIDE + ((year - firstYear) / (lastYear - firstYear)) * (width - 2 * SIDE);
  const y = (count: number) =>
    HEIGHT - BOTTOM - (count / MAX) * (HEIGHT - BOTTOM - TOP);

  const line = census
    .map(([year, count]) => `${x(year).toFixed(1)} ${y(count).toFixed(1)}`)
    .join('L');
  const years =
    width < 460
      ? [firstYear, 1960, lastYear]
      : [firstYear, 1940, 1960, 1980, 2000, lastYear];

  const pointAt = (clientX: number, element: Element) => {
    const left = clientX - element.getBoundingClientRect().left;
    let nearest = 0;
    census.forEach(([year], i) => {
      if (Math.abs(x(year) - left) < Math.abs(x(census[nearest][0]) - left)) {
        nearest = i;
      }
    });
    setActive(nearest);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = census.length - 1;
    const current = active ?? last;
    const next = {
      ArrowLeft: Math.max(0, current - 1),
      ArrowRight: Math.min(last, current + 1),
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
  };

  const shown = active ?? census.length - 1;
  const [shownYear, shownCount] = census[shown];

  return (
    <figure id="population">
      <figcaption>
        <h3 className="text-xl font-semibold leading-snug">
          Almost seven times as many people as in {firstYear}
        </h3>
        <p className="mt-1 text-[15px] text-ed-ink-2">
          People counted in Paombong at each census, {firstYear} to {lastYear}
        </p>
      </figcaption>

      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label="Census year"
        aria-valuemin={firstYear}
        aria-valuemax={lastYear}
        aria-valuenow={shownYear}
        aria-valuetext={`${shownYear}: ${format(shownCount)} people`}
        onKeyDown={onKeyDown}
        onFocus={() => setActive(shown)}
        onBlur={() => setActive(null)}
        onPointerMove={e => pointAt(e.clientX, e.currentTarget)}
        onPointerDown={e => pointAt(e.clientX, e.currentTarget)}
        onPointerLeave={() => setActive(null)}
        className="relative mt-4 touch-pan-y"
        style={{ height: HEIGHT }}
      >
        {width > 0 && (
          <svg
            width={width}
            height={HEIGHT}
            aria-hidden="true"
            className="block overflow-visible text-[13px] tabular-nums"
          >
            {[0, 20000, 40000, 60000].map(count => (
              <g key={count}>
                <line
                  x1={0}
                  x2={width}
                  y1={y(count)}
                  y2={y(count)}
                  className={
                    count === 0 ? 'stroke-ed-rule-strong' : 'stroke-ed-rule'
                  }
                />
                {count > 0 && (
                  <text x={0} y={y(count) - 6} className="fill-ed-ink-2">
                    {format(count)}
                  </text>
                )}
              </g>
            ))}
            {years.map(year => (
              <text
                key={year}
                x={year === firstYear ? 0 : year === lastYear ? width : x(year)}
                y={HEIGHT - 7}
                textAnchor={
                  year === firstYear
                    ? 'start'
                    : year === lastYear
                      ? 'end'
                      : 'middle'
                }
                className="fill-ed-ink-2"
              >
                {year}
              </text>
            ))}
            <path
              d={`M${line}L${x(lastYear)} ${y(0)}L${x(firstYear)} ${y(0)}Z`}
              className="fill-ed-navy/10"
            />
            <path
              d={`M${line}`}
              fill="none"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="stroke-ed-navy"
            />
            {active === null ? (
              <>
                <text
                  x={x(firstYear)}
                  y={y(firstCount) - 12}
                  className="fill-ed-ink text-sm font-semibold"
                >
                  {format(firstCount)}
                </text>
                <text
                  x={width}
                  y={y(lastCount) - 12}
                  textAnchor="end"
                  className="fill-ed-ink text-sm font-semibold"
                >
                  {format(lastCount)}
                </text>
              </>
            ) : (
              <line
                x1={x(shownYear)}
                x2={x(shownYear)}
                y1={TOP - 10}
                y2={y(0)}
                className="stroke-ed-ink-2"
              />
            )}
            <circle
              cx={x(shownYear)}
              cy={y(shownCount)}
              r="5"
              strokeWidth="2"
              className="fill-ed-navy stroke-ed-paper"
            />
          </svg>
        )}
        {active !== null && (
          <div
            className="pointer-events-none absolute whitespace-nowrap border border-ed-rule-strong bg-ed-paper px-3 py-1.5 text-sm"
            style={{
              top: Math.max(0, y(shownCount) - 64),
              ...(x(shownYear) > width / 2
                ? { right: width - x(shownYear) + 12 }
                : { left: x(shownYear) + 12 }),
            }}
          >
            <span className="text-ed-ink-2">{shownYear}:</span>{' '}
            <strong className="font-semibold tabular-nums">
              {format(shownCount)}
            </strong>{' '}
            people
          </div>
        )}
      </div>

      <details className="mt-4 text-[15px]">
        <summary className="w-fit cursor-pointer py-1 text-ed-navy underline underline-offset-4 hover:decoration-2">
          Show the counts as a table
        </summary>
        <table className="mt-3 w-full max-w-[280px] tabular-nums">
          <thead>
            <tr className="border-b border-ed-rule-strong text-left">
              <th scope="col" className="py-1.5 font-semibold">
                Census
              </th>
              <th scope="col" className="py-1.5 text-right font-semibold">
                People
              </th>
            </tr>
          </thead>
          <tbody>
            {census.map(([year, count]) => (
              <tr key={year} className="border-b border-ed-rule">
                <td className="py-1.5">{year}</td>
                <td className="py-1.5 text-right">{format(count)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
