import { Link } from 'react-router';
import jars from '../../assets/vinegar-jars.webp';
import Section from '../ui/Section';
import { buttonClass } from '../ui/buttonClass';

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
        {/* Made with an AI image tool. Decoration only. */}
        <img
          src={jars}
          width={1256}
          height={616}
          alt=""
          loading="lazy"
          className="block h-auto w-full max-w-[560px] lg:justify-self-end"
        />
      </div>
    </Section>
  );
}
