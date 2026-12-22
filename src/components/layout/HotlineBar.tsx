import { ChevronRight, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { barHotlines, telHref } from '../../data/hotlines';
import { cn } from '../../lib/utils';
import Container from '../ui/Container';
import LanguageSelect from './LanguageSelect';

const linkClass =
  'inline-flex min-h-10 items-center gap-1.5 text-white underline-offset-4 hover:underline';

/**
 * The emergency numbers above the menu. Alert Red is kept for urgency, and
 * this is the one place every page uses it. The bar scrolls away; the menu
 * under it stays.
 */
export default function HotlineBar() {
  return (
    <div className="on-dark bg-ed-red text-white print:hidden">
      <Container className="flex items-center justify-between gap-6 text-[13px] sm:text-sm">
        <ul className="flex min-w-0 flex-1 items-center justify-between gap-x-3 whitespace-nowrap sm:justify-start sm:gap-x-7">
          {barHotlines.map(({ label, number }, i) => (
            <li
              key={number}
              // A phone only has room for the first two
              className={cn(i > 1 && 'hidden md:block')}
            >
              <a href={telHref(number)} className={linkClass}>
                {i === 0 && <Phone className="h-4 w-4" aria-hidden />}
                {/* On a phone, the icon and "911" say enough */}
                <span className={cn(i === 0 && 'max-sm:sr-only')}>{label}</span>
                <span className="font-semibold tabular-nums">{number}</span>
              </a>
            </li>
          ))}
          <li>
            <Link to="/hotlines" className={linkClass}>
              <span>
                All<span className="max-[359px]:sr-only"> hotlines</span>
              </span>
              <ChevronRight className="-ml-1 h-4 w-4" aria-hidden />
            </Link>
          </li>
        </ul>
        <LanguageSelect className="hidden border border-white/50 bg-ed-red px-2 py-0.5 text-[13px] text-white hover:border-white lg:block" />
      </Container>
    </div>
  );
}
