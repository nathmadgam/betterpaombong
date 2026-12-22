import type { ReactNode } from 'react';
import Container from '../ui/Container';
import SmartLink from '../ui/SmartLink';
import { buttonClass } from '../ui/buttonClass';

interface ClosingCallProps {
  title: string;
  children: ReactNode;
  links: { label: string; href: string }[];
  /** Language of the title and text, for screen readers. */
  lang?: string;
}

/** The navy band that ends a page by asking the reader to do something. */
export default function ClosingCall({
  title,
  children,
  links,
  lang,
}: ClosingCallProps) {
  return (
    <section className="on-dark bg-ed-navy-2 py-14 text-white md:py-20 print:hidden">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div lang={lang}>
          <h2 className="max-w-[20ch] text-[clamp(28px,4vw,48px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
            {title}
          </h2>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-white/90 max-md:text-base">
            {children}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          {links.map(({ label, href }, i) => (
            <SmartLink
              key={href}
              href={href}
              className={
                i === 0 ? buttonClass.onDark : buttonClass.onDarkOutline
              }
            >
              {label}
            </SmartLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
