import { Link } from 'react-router';
import { frond } from '../art/nipa';
import { Jar, Tube } from '../art/vinegar';
import Section from '../ui/Section';
import { buttonClass } from '../ui/buttonClass';

const FLOOR = 214;

/** What the town is known for, leading to the pages about it. */
export default function VinegarStory() {
  return (
    <Section tone="tint" className="border-t border-ed-rule">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="max-w-[18ch] text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em]">
            Sukang Paombong comes from here
          </h2>
          <div className="mt-4 max-w-[58ch] space-y-3 text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            <p>
              The sap of the nipa palm is gathered at daybreak and left to sour
              in clay jars covered with cloth. Ordinary vinegar is ready in
              about two weeks. The dark kind, called puro, takes months more.
            </p>
            <p>
              The town also makes patis and salt, and raises bangus, prawns and
              mud crab in the fishponds that cover most of its land.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/explore" className={buttonClass.primary}>
              Explore Paombong
            </Link>
            <Link to="/history-and-culture" className={buttonClass.secondary}>
              Read its history
            </Link>
          </div>
        </div>
        <svg
          viewBox="0 0 440 220"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="block w-full max-w-[520px] text-ed-navy-ink [--art-ground:var(--color-ed-paper-2)] lg:justify-self-end"
        >
          <path
            d={
              frond(350, FLOOR, 190, 0.34) +
              frond(340, FLOOR, 200, -0.06) +
              frond(332, FLOOR, 168, -0.42)
            }
            strokeWidth="1.5"
            className="text-ed-sage"
            stroke="currentColor"
          />
          <Jar x={78} y={FLOOR} scale={1.24} />
          <Jar x={186} y={FLOOR} scale={1.62} />
          <Jar x={292} y={FLOOR} scale={1.16} />
          <Tube x={366} y={FLOOR} height={104} tilt={-10} />
          <Tube x={390} y={FLOOR} height={124} tilt={-15} />
          <path d={`M10 ${FLOOR}H430`} />
        </svg>
      </div>
    </Section>
  );
}
