import { useId, useState } from 'react';
import { Link } from 'react-router';
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  barangays,
  type Barangay,
} from '../../data/barangays';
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
const total2020 = barangays.reduce((sum, b) => sum + b.population, 0);
const largest = (by: (barangay: Barangay) => number) =>
  barangays.reduce((top, b) => (by(b) > by(top) ? b : top));
const mostPeople = largest(b => b.population);
const mostLand = largest(b => b.hectares);

/** Places around the town, for finding your bearings. */
const surroundings: [string, number, number][] = [
  ['Calumpit', 228, -16],
  ['Malolos', 374, 128],
  ['Hagonoy', 40, 800],
  ['Manila Bay', 232, 1040],
];

interface MapProps {
  selected?: Barangay;
  onSelect: (slug: string) => void;
}

/** The map itself. Screen readers get the list of names instead. */
function Map({ selected, onSelect }: MapProps) {
  return (
    <svg
      viewBox={`-6 -40 ${MAP_WIDTH + 12} ${MAP_HEIGHT + 96}`}
      aria-hidden="true"
      className="block w-full select-none"
    >
      {barangays.map(({ name, slug, outline }) => (
        <path
          key={slug}
          d={outline}
          onClick={() => onSelect(slug)}
          strokeWidth="3"
          strokeLinejoin="round"
          className={cn(
            'cursor-pointer stroke-ed-paper transition-colors',
            slug === selected?.slug
              ? 'fill-ed-navy'
              : 'fill-[#cfdcf3] hover:fill-[#a9c0ea]'
          )}
        >
          <title>{name}</title>
        </path>
      ))}
      <g
        textAnchor="middle"
        className="pointer-events-none text-[17px] max-lg:hidden"
      >
        {surroundings.map(([name, x, y]) => (
          <text key={name} x={x} y={y} className="fill-ed-ink-2 italic">
            {name}
          </text>
        ))}
        {barangays
          .filter(b => !b.small && b !== selected)
          .map(({ name, slug, center: [x, y] }) => (
            <text key={slug} x={x} y={y + 6} className="fill-ed-ink">
              {name}
            </text>
          ))}
        {selected && (
          <text
            x={selected.center[0]}
            y={selected.center[1] + (selected.small ? 34 : 6)}
            strokeWidth={selected.small ? 5 : 0}
            strokeLinejoin="round"
            className={cn(
              'font-semibold [paint-order:stroke]',
              selected.small ? 'fill-ed-ink stroke-ed-paper' : 'fill-white'
            )}
          >
            {selected.name}
          </text>
        )}
      </g>
      {/* The bay, below the southern barangays */}
      <path
        d="M20 1010q14-9 28 0t28 0t28 0M128 1026q14-9 28 0t28 0M300 1030q14-9 28 0t28 0t28 0"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="stroke-ed-rule-strong"
      />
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
          ['People, 2020 census', format(barangay.population)],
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
    { slug: '', name: WHOLE_TOWN, population: total2020 },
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

      <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-5 gap-y-10 sm:gap-x-10 lg:grid-cols-[220px_minmax(0,320px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] xl:grid-cols-[240px_minmax(0,340px)_minmax(0,1fr)] xl:gap-x-14">
        <div className="hidden lg:row-span-2 lg:block">
          <p className="flex justify-between px-3 pb-2 text-sm text-ed-ink-2">
            <span>Barangay</span>
            <span>People in 2020</span>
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
          Barangay outlines: NAMRIA and the Philippine Statistics Authority,
          through{' '}
          <SmartLink
            href="https://data.humdata.org/dataset/cod-ab-phl"
            className={linkClass}
          >
            OCHA
          </SmartLink>{' '}
          (
          <SmartLink
            href="https://creativecommons.org/licenses/by/3.0/igo/"
            className={linkClass}
          >
            CC BY 3.0 IGO
          </SmartLink>
          ), simplified by{' '}
          <SmartLink
            href="https://github.com/faeldon/philippines-json-maps"
            className={linkClass}
          >
            James Faeldon
          </SmartLink>
          . They are rough and cannot settle a boundary question.
        </p>
        <p>
          Census counts: Philippine Statistics Authority, through the{' '}
          <SmartLink
            href="https://bulacan.gov.ph/cities-and-municipalities/paombong/"
            className={linkClass}
          >
            Province of Bulacan
          </SmartLink>
          ,{' '}
          <SmartLink
            href="https://www.citypopulation.de/en/philippines/luzon/admin/bulacan/031416__paombong/"
            className={linkClass}
          >
            City Population
          </SmartLink>{' '}
          and{' '}
          <SmartLink
            href="https://en.wikipedia.org/wiki/Paombong"
            className={linkClass}
          >
            Wikipedia
          </SmartLink>
          . The PSA has counts per barangay for 2024, but we have not found them
          published in full, so the barangays show 2020.
        </p>
      </div>
    </Section>
  );
}
