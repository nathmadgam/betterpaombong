import type { PublicWork } from '../../data/publicWorks';

/**
 * A small dial that fills up as the work gets done: dashed before there is a
 * contractor, empty before the work starts, ticked when it is finished.
 */
export default function StatusIcon({
  work: { status, progress = 0 },
}: {
  work: PublicWork;
}) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0 stroke-ed-ink-2"
    >
      <circle
        cx="9"
        cy="9"
        r="7.5"
        strokeWidth="1.5"
        strokeDasharray={status === 'not-awarded' ? '2.6 2.11' : undefined}
        className={status === 'finished' ? 'fill-ed-ink-2' : undefined}
      />
      {status === 'finished' && (
        <path
          d="m5.6 9.3 2.3 2.3 4.5-4.9"
          strokeWidth="1.75"
          className="stroke-ed-paper"
        />
      )}
      {status === 'under-way' && (
        <circle
          cx="9"
          cy="9"
          r="2.5"
          strokeWidth="5"
          pathLength="100"
          strokeDasharray={`${progress} 100`}
          transform="rotate(-90 9 9)"
        />
      )}
    </svg>
  );
}
