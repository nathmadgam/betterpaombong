import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import SmartLink from './SmartLink';

export interface LinkListItem {
  label: string;
  to: string;
  description?: string;
}

/** Links with a line of explanation each, set between thin rules. */
export default function LinkList({
  links,
  className,
}: {
  links: LinkListItem[];
  className?: string;
}) {
  return (
    <ul className={cn('border-b border-ed-rule', className)}>
      {links.map(({ label, to, description }) => (
        <li key={to} className="border-t border-ed-rule">
          <SmartLink
            href={to}
            className="group flex items-center justify-between gap-6 py-5 no-underline"
          >
            <span>
              <span className="block font-display text-xl font-semibold text-ed-ink group-hover:text-ed-navy">
                {label}
              </span>
              {description && (
                <span className="mt-1.5 block max-w-[620px] text-[15px] leading-relaxed text-ed-ink-2">
                  {description}
                </span>
              )}
            </span>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-ed-navy transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
