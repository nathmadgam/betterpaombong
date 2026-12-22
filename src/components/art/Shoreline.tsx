import { cn } from '../../lib/utils';
import { frond } from './nipa';
import { Jar, Tube } from './vinegar';

/** Where the ground meets the water, in the drawing's own units. */
const SHORE = 204;

// [x of the clump, then the length and lean of each frond]
const nipaClumps: [number, [number, number][]][] = [
  [
    64,
    [
      [128, -0.62],
      [158, -0.2],
      [150, 0.3],
      [80, 0.7],
    ],
  ],
  [
    206,
    [
      [76, -0.7],
      [142, -0.3],
      [170, 0.08],
      [134, 0.36],
      [70, 0.8],
    ],
  ],
  [
    352,
    [
      [72, -0.6],
      [138, -0.18],
      [122, 0.36],
      [84, 0.78],
    ],
  ],
];

const nipa = nipaClumps
  .flatMap(([x, fronds]) =>
    fronds.map(([length, lean], i) =>
      frond(x + (i - (fronds.length - 1) / 2) * 7, SHORE, length, lean)
    )
  )
  .join('');

const ripple = (x: number, y: number, waves: number) =>
  `M${x} ${y}q7-5 14 0${'t14 0'.repeat(waves - 1)}`;

/**
 * Paombong from its nipa swamps to Manila Bay, drawn for this site: sap tubes
 * and vinegar jars, a hut on a fishpond dike, salt and an outrigger boat. It
 * shows no real place. Decoration only, so screen readers skip it.
 */
export default function Shoreline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 240"
      // Narrow screens keep the nipa and the jars and lose the bay
      preserveAspectRatio="xMinYMax slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(
        'block w-full text-white [--art-ground:var(--color-ed-navy-2)]',
        className
      )}
    >
      {/* Nipa, with a tube hung on a cut stalk */}
      <path d={nipa} strokeWidth="1.5" />
      <path d="M276 204C272 164 280 142 301 139" />
      <path
        d="M294 138H308V178A7 2.6 0 0 1 294 178Z"
        fill="var(--art-ground)"
      />
      <path d="M294 152Q301 155 308 152" />
      <path
        d={
          ripple(14, 218, 4) +
          ripple(112, 224, 3) +
          ripple(196, 216, 4) +
          ripple(290, 225, 5) +
          ripple(388, 217, 2)
        }
        opacity="0.7"
      />
      <path d="M0 204H728L748 188H1006L1026 204" />

      <Jar x={478} y={SHORE} scale={0.94} />
      <Jar x={568} y={SHORE} scale={1.14} />
      <Jar x={652} y={SHORE} scale={0.86} />
      <Tube x={706} y={SHORE} height={72} tilt={-9} />
      <Tube x={724} y={SHORE} height={86} tilt={-14} />

      {/* Hut on the dike */}
      <path d="M806 188V148M838 188V148M876 188V148M908 188V148M806 170L838 150M876 150L908 170" />
      <path d="M798 148H916V110H798Z" fill="var(--art-ground)" />
      <path d="M826 122H852V138H826Z M826 122L818 131M874 148V118H894V148" />
      <path
        d="M782 114L818 66H896L932 114Q857 106 782 114Z"
        fill="var(--art-ground)"
      />
      <path
        d="M800 110L828 70M820 108L842 70M842 107L856 70M864 107L868 70M886 107L880 70M906 109L890 70"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path d="M884 188L880 148M894 188L890 148M883 178H893M882 168H892M881 158H891" />

      {/* Egret */}
      <path d="M963 188V158M970 188V157M944 158C950 146 968 142 979 149C975 159 957 164 944 158ZM976 147C988 137 972 126 978 113C981 107 989 108 990 113L1010 118L989 119" />

      {/* Fishpond */}
      <path d="M1048 204V168M1082 204V164M1116 204V168M1150 204V165M1184 204V169M1040 178Q1116 186 1192 178M1040 190Q1116 198 1192 190" />
      <path
        d={ripple(1046, 216, 3) + ripple(1112, 224, 4) + ripple(1180, 215, 2)}
        opacity="0.7"
      />
      <path d="M1026 204H1360" />

      {/* Salt */}
      <path
        d="M1208 204C1228 186 1240 164 1249 156C1258 164 1272 186 1290 204Z"
        fill="var(--art-ground)"
      />
      <path
        d="M1262 204C1284 180 1298 154 1309 144C1320 154 1336 180 1358 204Z"
        fill="var(--art-ground)"
      />
      <path
        d="M1303 164h.1M1313 174h.1M1300 184h.1M1322 188h.1M1309 194h.1M1288 194h.1M1247 176h.1M1240 188h.1M1254 192h.1M1336 197h.1"
        strokeWidth="3"
      />
      <path d="M1338 204L1370 128M1358 124L1382 134" />

      {/* Outrigger boat on the bay */}
      <path
        d="M1392 176C1420 196 1520 198 1564 170C1556 192 1540 202 1520 204H1430C1412 202 1398 192 1392 176Z"
        fill="var(--art-ground)"
      />
      <path d="M1438 190C1436 176 1428 178 1426 212M1516 190C1516 176 1524 178 1526 212M1404 213H1552" />
      <path d="M1470 186V132M1470 132L1510 180" opacity="0.7" />
      <path
        d={
          ripple(1376, 225, 3) +
          ripple(1444, 231, 5) +
          ripple(1530, 224, 3) +
          ripple(1566, 204, 3) +
          ripple(1572, 214, 2)
        }
        opacity="0.7"
      />
    </svg>
  );
}
