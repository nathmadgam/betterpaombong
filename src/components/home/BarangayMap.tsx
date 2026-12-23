import { useId, useState } from 'react';
import { Link } from 'react-router';
import {
  MAP_VIEW,
  bay,
  outlines,
  rivers,
  roads,
  townBorders,
} from '../../data/barangayMap';
import { barangays, type Barangay } from '../../data/barangays';
import { town } from '../../data/population';
import { cn } from '../../lib/utils';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import SmartLink from '../ui/SmartLink';
import PopulationChart from './PopulationChart';

const linkClass =
  'text-ed-navy underline underline-offset-4 decoration-1 hover:decoration-2';

const format = (value: number) => value.toLocaleString('en-US');

const WHOLE_TOWN = 'All of Paombong';
const largest = (by: (barangay: Barangay) => number) =>
  barangays.reduce((top, b) => (by(b) > by(top) ? b : top));
const mostPeople = largest(b => b.population);
const mostLand = largest(b => b.hectares);

/** Places around the town, for finding your bearings. */
const surroundings: [string, number, number][] = [
  ['Calumpit', 60, -18],
  ['Malolos', 462, 190],
  ['Hagonoy', -30, 560],
];

/** Barangays too small for their own name: where the name goes instead. */
const callouts: Record<string, [number, number]> = {
  poblacion: [424, 302],
  malumot: [424, 352],
};

interface MapProps {
  selected?: Barangay;
  onSelect: (slug: string) => void;
}

/** The map itself. Screen readers get the list of names instead. */
function Map({ selected, onSelect }: MapProps) {
  return (
    <svg
      viewBox={MAP_VIEW}
      aria-hidden="true"
      className="block w-full select-none bg-[#e9eef6]"
    >
      <path d={bay} className="fill-[#b9d3f7]" />
      <path
        d={townBorders}
        fill="none"
        strokeWidth="1.5"
        strokeDasharray="6 5"
        className="stroke-ed-rule-strong"
      />

      {barangays.map(({ name, slug }) => (
        <path
          key={slug}
          d={outlines[slug]}
          onClick={() => onSelect(slug)}
          className={cn(
            'cursor-pointer transition-colors',
            slug === selected?.slug
              ? 'fill-ed-navy'
              : 'fill-ed-paper hover:fill-[#d5e2fb]'
          )}
        >
          <title>{name}</title>
        </path>
      ))}

      <g
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="pointer-events-none"
      >
        <path d={rivers} strokeWidth="2.5" className="stroke-[#8db6f0]" />
        <path d={roads} strokeWidth="2" className="stroke-[#c9a86a]" />
        {barangays.map(({ slug }) => (
          <path
            key={slug}
            d={outlines[slug]}
            strokeWidth="1.75"
            className="stroke-[#5f7fb8]"
          />
        ))}
        {selected && (
          <path
            d={outlines[selected.slug]}
            strokeWidth="3"
            className="stroke-ed-navy-ink"
          />
        )}
      </g>

      <g
        strokeLinejoin="round"
        className="pointer-events-none text-[17px] [paint-order:stroke] max-lg:hidden"
      >
        {surroundings.map(([name, x, y]) => (
          <text
            key={name}
            x={x}
            y={y}
            textAnchor="middle"
            className="fill-ed-ink-2 italic"
          >
            {name}
          </text>
        ))}
        <text
          x="110"
          y="1046"
          textAnchor="middle"
          className="fill-ed-navy-ink italic"
        >
          Manila Bay
        </text>
        {barangays.map(barangay => {
          const { name, slug, center } = barangay;
          const isSelected = barangay === selected;
          const callout = callouts[slug];
          if (callout) {
            return (
              <g key={slug}>
                <path
                  d={`M${center[0]} ${center[1]}L${callout[0] - 6} ${callout[1] - 6}`}
                  className="stroke-ed-ink-2"
                />
                <circle
                  cx={center[0]}
                  cy={center[1]}
                  r="3.5"
                  className="fill-ed-ink"
                />
                <text
                  x={callout[0]}
                  y={callout[1]}
                  className={cn('fill-ed-ink', isSelected && 'font-semibold')}
                >
                  {name}
                </text>
              </g>
            );
          }
          return (
            <text
              key={slug}
              x={center[0]}
              y={center[1] + 6}
              textAnchor="middle"
              strokeWidth="5"
              className={
                isSelected
                  ? 'fill-white stroke-ed-navy font-semibold'
                  : 'fill-ed-ink stroke-ed-paper'
              }
            >
              {name}
            </text>
          );
        })}
      </g>
    </svg>
  );
}

function Figures({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-3 max-w-[420px] border-b border-ed-rule">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-ed-rule py-2.5"
        >
          <dt className="text-[15px] text-ed-ink-2">{label}</dt>
          <dd className="font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Details({ barangay }: { barangay?: Barangay }) {
  if (!barangay) {
    return (
      <>
        <h3 className="text-2xl font-bold tracking-[-0.01em]">{WHOLE_TOWN}</h3>
        <Figures
          rows={[
            [`People, ${town.censusYear} census`, format(town.population)],
            [`Households, ${town.censusYear} census`, format(town.households)],
            ['Barangays', String(barangays.length)],
            ['Land area', `${format(town.hectares)} hectares`],
          ]}
        />
        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ed-ink-2">
          {mostPeople.name} has the most people, and {mostLand.name} the most
          land. See{' '}
          <Link
            to="/government/departments/paombong-at-a-glance"
            className={linkClass}
          >
            Paombong at a glance
          </Link>{' '}
          for the full table.
        </p>
      </>
    );
  }

  return (
    <>
      <h3 className="text-2xl font-bold tracking-[-0.01em]">
        <span className="max-sm:sr-only">Barangay </span>
        {barangay.name}
      </h3>
      <Figures
        rows={[
          [`People, ${town.censusYear} census`, format(barangay.population)],
          ['Land, from tax maps', `${format(barangay.hectares)} hectares`],
        ]}
      />
      <h4 className="mt-5 text-base font-semibold">Found here</h4>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[15px] leading-snug text-ed-ink-2 marker:text-ed-rule-strong">
        {barangay.places.map(place => (
          <li key={place}>{place}</li>
        ))}
      </ul>
      <ul className="mt-4 space-y-2.5">
        <li>
          <Link
            to={`/government/departments/barangays#${barangay.slug}`}
            className={linkClass}
          >
            Barangay captain and officials
          </Link>
        </li>
        <li>
          <Link
            to={`/public-works?barangay=${barangay.slug}#projects`}
            className={linkClass}
          >
            Public works since 2016
          </Link>
        </li>
      </ul>
    </>
  );
}

/** A map of the 14 barangays with a few facts about each, and the town's growth. */
export default function BarangayMap() {
  // Empty means the whole town
  const [slug, setSlug] = useState('');
  const selected = barangays.find(b => b.slug === slug);
  const selectId = useId();

  const choices = [
    { slug: '', name: WHOLE_TOWN, population: town.population },
    ...barangays,
  ];

  return (
    <Section id="barangay-map" tone="tint" className="border-y border-ed-rule">
      <SectionHeader
        title="Find your barangay"
        description="From the rice fields in the north down to Manila Bay. Pick a barangay to see how many people live there, what is there and who its officials are."
      />

      <div className="mb-6 lg:hidden">
        <label
          htmlFor={selectId}
          className="block font-display text-base font-semibold"
        >
          Barangay
        </label>
        <select
          id={selectId}
          value={slug}
          onChange={e => setSlug(e.target.value)}
          className="mt-2 h-12 w-full border border-ed-ink-2 bg-ed-paper px-3 text-base sm:max-w-[340px]"
        >
          {choices.map(choice => (
            <option key={choice.slug} value={choice.slug}>
              {choice.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-5 gap-y-10 sm:gap-x-10 lg:grid-cols-[220px_minmax(0,360px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] xl:grid-cols-[240px_minmax(0,460px)_minmax(0,1fr)] xl:gap-x-14">
        <div className="hidden lg:row-span-2 lg:block">
          <p className="flex justify-between px-3 pb-2 text-sm text-ed-ink-2">
            <span>Barangay</span>
            <span>People in {town.censusYear}</span>
          </p>
          <ul className="border-b border-ed-rule">
            {choices.map(choice => (
              <li key={choice.slug} className="border-t border-ed-rule">
                <button
                  type="button"
                  aria-pressed={choice.slug === slug}
                  onClick={() => setSlug(choice.slug)}
                  className={cn(
                    'flex min-h-11 w-full items-center justify-between gap-3 px-3 text-left transition-colors',
                    choice.slug === slug
                      ? 'bg-ed-navy font-semibold text-white'
                      : 'hover:bg-ed-navy-tint hover:text-ed-navy'
                  )}
                >
                  {choice.name}
                  <span className="text-[15px] tabular-nums">
                    {format(choice.population)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:row-span-2">
          <Map
            selected={selected}
            // Clicking the same barangay again goes back to the whole town
            onSelect={next => setSlug(next === slug ? '' : next)}
          />
        </div>

        <div aria-live="polite" className="lg:min-h-[330px]">
          <Details barangay={selected} />
        </div>

        <div className="col-span-2 lg:col-span-1 lg:col-start-3">
          <PopulationChart />
        </div>
      </div>

      <div className="mt-10 grid max-w-[58ch] gap-x-14 gap-y-4 text-sm leading-relaxed text-ed-ink-2 lg:max-w-none lg:grid-cols-[repeat(2,minmax(0,58ch))]">
        <p>
          Map: ©{' '}
          <SmartLink
            href="https://www.openstreetmap.org/copyright"
            className={linkClass}
          >
            OpenStreetMap contributors
          </SmartLink>
          . Rivers are blue and main roads are brown. The outlines are
          volunteer-made and cannot settle a boundary question.
        </p>
        <p>
          Census counts: Philippine Statistics Authority,{' '}
          <SmartLink
            href="https://psa.gov.ph/classification/psgc/barangays/0301416000"
            className={linkClass}
          >
            2024 census by barangay
          </SmartLink>
          , the latest there is. Earlier totals are through{' '}
          <SmartLink
            href="https://en.wikipedia.org/wiki/Paombong"
            className={linkClass}
          >
            Wikipedia
          </SmartLink>
          .
        </p>
      </div>
    </Section>
  );
}
