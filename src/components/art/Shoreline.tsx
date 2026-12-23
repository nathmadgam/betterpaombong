import { cn } from '../../lib/utils';
import { solidFrond } from './nipa';

/** Where the far bank meets the water, in the drawing's own units. */
const HORIZON = 176;

// [how far the tip reaches sideways, how high it stands] for each frond
type Clump = { x: number; y: number; fronds: [number, number][] };

const clump = ({ x, y, fronds }: Clump) =>
  fronds
    .map(([reach, height], i) => {
      const foot = x + (i - (fronds.length - 1) / 2) * 5;
      return solidFrond(
        [foot, y],
        [foot + reach * 0.3, y - height * 0.98],
        [foot + reach, y - height]
      );
    })
    .join('');

const near = [
  {
    x: 60,
    y: 268,
    fronds: [
      [-120, 130],
      [-66, 190],
      [16, 214],
      [96, 186],
      [150, 118],
    ],
  },
  {
    x: 212,
    y: 272,
    fronds: [
      [-96, 104],
      [-40, 158],
      [38, 166],
      [106, 104],
    ],
  },
  {
    x: 1392,
    y: 272,
    fronds: [
      [-112, 96],
      [-48, 150],
      [34, 160],
      [92, 100],
    ],
  },
  {
    x: 1548,
    y: 268,
    fronds: [
      [-152, 122],
      [-92, 184],
      [-8, 210],
      [78, 180],
    ],
  },
] satisfies Clump[];

const middle = [
  {
    x: 356,
    y: 196,
    fronds: [
      [-62, 58],
      [-26, 96],
      [22, 104],
      [66, 62],
    ],
  },
  {
    x: 1216,
    y: 196,
    fronds: [
      [-70, 60],
      [-30, 100],
      [18, 112],
      [64, 70],
    ],
  },
  {
    x: 1300,
    y: 198,
    fronds: [
      [-56, 56],
      [-14, 92],
      [40, 84],
    ],
  },
] satisfies Clump[];

const nearNipa = near.map(clump).join('');
const middleNipa = middle.map(clump).join('');

// Light on the water: [x, y, width]
const glints: [number, number, number][] = [
  [420, 192, 90],
  [650, 188, 150],
  [842, 196, 60],
  [1010, 190, 120],
  [340, 212, 130],
  [560, 218, 70],
  [716, 210, 44],
  [1080, 214, 150],
  [470, 236, 180],
  [740, 240, 110],
  [960, 232, 90],
  [1160, 242, 120],
];

/**
 * The nipa swamps of Paombong opening onto Manila Bay, in flat blues, drawn
 * for this site. It shows no real place. Decoration only, so screen readers
 * skip it.
 */
export default function Shoreline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 260"
      // Narrow screens keep the nipa and the house and lose the far side
      preserveAspectRatio="xMinYMax slice"
      aria-hidden="true"
      className={cn('block w-full', className)}
    >
      {/* Far bank */}
      <path
        d="M0 176V150Q90 138 190 146T400 150Q520 158 640 164T860 169Q980 168 1080 160T1290 148Q1420 138 1600 144V176Z"
        fill="#1f58cf"
      />
      <path d={`M0 ${HORIZON}H1600V260H0Z`} fill="#0b3da9" />
      {glints.map(([x, y, width]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={width}
          height="2.5"
          rx="1.25"
          fill="#2f69df"
        />
      ))}

      {/* Middle bank, with the house on stilts over the water */}
      <g fill="#0a3390">
        <path d="M250 198Q340 184 452 190T560 198Z" />
        <path d="M1130 198Q1210 186 1300 189T1430 198Z" />
        <path d={middleNipa} />
      </g>
      <g>
        <path
          d="M462 160H467V206H462ZM496 160H501V208H496ZM532 160H537V208H532ZM564 160H569V206H564Z"
          fill="#08286e"
        />
        <path d="M452 158H580V164H452Z" fill="#08286e" />
        <path d="M464 124H568V158H464Z" fill="#c9d9fb" />
        <path d="M480 133H502V148H480ZM528 131H546V158H528Z" fill="#0a3390" />
        <path d="M446 128L480 88H552L586 128Q516 121 446 128Z" fill="#fff" />
      </g>

      {/* Banca with its outrigger, under sail */}
      <path d="M822 106H825V190H822Z" fill="#08286e" />
      <path d="M826 110Q868 138 884 180Q852 174 826 179Z" fill="#fff" />
      <path
        d="M742 176Q768 188 824 188T910 174Q898 200 866 202H786Q754 200 742 176Z"
        fill="#08286e"
      />
      <path
        d="M786 190Q780 192 779 209M862 190Q868 192 869 209M758 209H890"
        fill="none"
        stroke="#c9d9fb"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Near bank */}
      <g fill="#08286e">
        <path d="M0 260V238Q120 226 236 240T420 260Z" />
        <path d="M1190 260Q1290 240 1400 238T1600 232V260Z" />
        <path d={nearNipa} />
      </g>
    </svg>
  );
}
