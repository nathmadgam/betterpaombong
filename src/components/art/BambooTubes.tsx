import { cn } from '../../lib/utils';
import { frond } from './nipa';

// [x of the left edge, y of the top, y of each joint]
const tubes: [number, number, number[]][] = [
  [112, 118, [196, 280]],
  [152, 74, [150, 236, 312]],
  [192, 44, [128, 214, 296]],
  [232, 92, [172, 262]],
  [272, 62, [140, 230, 314]],
  [312, 134, [214, 300]],
];

const WIDTH = 40;
const FLOOR = 372;

/**
 * Bamboo tubes tied in a row. One story says the town is named after them:
 * "bumbong" is the tube that nipa sap is gathered in. Decoration only.
 */
export default function BambooTubes({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('block', className)}
    >
      <path
        d={
          frond(330, FLOOR, 316, 0.3) +
          frond(136, FLOOR, 300, -0.34) +
          frond(132, FLOOR, 176, -0.62)
        }
        strokeWidth="1.5"
        opacity="0.6"
      />
      {tubes.map(([x, top, joints]) => (
        <g key={x}>
          <path
            d={`M${x} ${top}A20 7 0 0 1 ${x + WIDTH} ${top}V${FLOOR}A20 7 0 0 1 ${x} ${FLOOR}Z`}
            className="fill-ed-navy-2"
          />
          <path d={`M${x} ${top}A20 7 0 0 0 ${x + WIDTH} ${top}`} />
          {joints.map(y => (
            <path
              key={y}
              d={`M${x} ${y}q20 8 ${WIDTH} 0M${x} ${y + 6}q20 8 ${WIDTH} 0`}
            />
          ))}
        </g>
      ))}
      {/* The cord that holds them together */}
      <path d="M112 246Q232 262 352 246M112 254Q232 270 352 254M352 250C366 240 376 256 362 262C356 266 350 258 358 252M360 262L372 292M356 262L356 296" />
    </svg>
  );
}
