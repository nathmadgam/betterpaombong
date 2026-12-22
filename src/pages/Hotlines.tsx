import { Phone, Printer } from 'lucide-react';
import { Link } from 'react-router';
import PageHeader from '../components/sections/PageHeader';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import SmartLink from '../components/ui/SmartLink';
import { buttonClass } from '../components/ui/buttonClass';
import {
  CHECKED_ON,
  NATIONAL_EMERGENCY_NUMBER,
  hotlineGroups,
  telHref,
} from '../data/hotlines';

const description =
  'Emergency, rescue, ambulance, hospital and health center numbers for Paombong, Bulacan. Tap a number to call.';

const linkClass =
  'text-ed-navy underline underline-offset-4 decoration-1 hover:decoration-2';

export default function Hotlines() {
  return (
    <>
      <SEO
        title="Hotlines"
        description={description}
        keywords="hotlines, emergency, 911, MDRRMO, ambulance, rescue, hospital, police, fire"
      />
      <PageHeader title="Hotlines" description={description} />

      <section className="on-dark bg-ed-red py-8 text-white md:py-10 print:border-b-2 print:border-ed-ink print:bg-ed-paper print:text-ed-ink">
        <Container className="grid items-center gap-x-16 gap-y-6 lg:grid-cols-[auto_1fr]">
          <a
            href={telHref(NATIONAL_EMERGENCY_NUMBER)}
            className="group inline-flex items-center gap-5 text-current no-underline"
          >
            <Phone className="h-10 w-10 shrink-0 md:h-14 md:w-14" aria-hidden />
            <span className="font-display text-[clamp(64px,12vw,120px)] font-bold leading-none tracking-[-0.03em] group-hover:underline group-hover:decoration-4 group-hover:underline-offset-8">
              <span className="sr-only">Call </span>
              {NATIONAL_EMERGENCY_NUMBER}
            </span>
          </a>
          <div className="max-w-[58ch] leading-relaxed">
            <p className="text-xl font-semibold leading-snug">
              Police, fire and medical emergencies, anywhere in the Philippines
            </p>
            <p className="mt-2">
              Say where you are first: the barangay, the sitio and a landmark.
              Then say what happened, how many people need help and the number
              you are calling from. Stay on the line until they tell you to hang
              up.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="space-y-14 md:space-y-16">
          {hotlineGroups.map(
            ({ id, title, description: note, hotlines, sources }) => (
              <section
                key={id}
                id={id}
                className="grid gap-x-16 gap-y-5 lg:grid-cols-[2fr_5fr]"
              >
                <div>
                  <h2 className="text-[clamp(24px,3vw,32px)] font-bold leading-tight tracking-[-0.02em]">
                    {title}
                  </h2>
                  {note && (
                    <p className="mt-3 max-w-[44ch] leading-relaxed text-ed-ink-2">
                      {note}
                    </p>
                  )}
                </div>
                <div>
                  <ul className="border-b border-ed-rule">
                    {hotlines.map(({ name, detail, numbers }) => (
                      <li
                        key={name}
                        className="grid gap-x-10 gap-y-2 border-t border-ed-rule py-4 md:grid-cols-[1fr_260px] print:break-inside-avoid"
                      >
                        <div>
                          <h3 className="text-lg font-semibold leading-snug">
                            {name}
                          </h3>
                          {detail && (
                            <p className="mt-1 max-w-[56ch] text-[15px] leading-relaxed text-ed-ink-2">
                              {detail}
                            </p>
                          )}
                        </div>
                        <ul className="-my-2 print:my-0">
                          {numbers.map(({ number, note: numberNote }) => (
                            <li key={number}>
                              <a
                                href={telHref(number)}
                                className="inline-flex min-h-11 items-center gap-3 font-display text-xl font-semibold tabular-nums text-ed-navy underline-offset-4 hover:underline print:min-h-0"
                              >
                                {number}
                                {numberNote && (
                                  <span className="font-sans text-sm font-normal text-ed-ink-2">
                                    {numberNote}
                                  </span>
                                )}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-ed-ink-2">
                    Sources:{' '}
                    {sources.map(({ label, url }, i) => (
                      <span key={url}>
                        {i > 0 && ', '}
                        <SmartLink href={url} className={linkClass}>
                          {label}
                        </SmartLink>
                      </span>
                    ))}
                    .
                  </p>
                </div>
              </section>
            )
          )}
        </div>
      </Container>

      <section className="border-t border-ed-rule bg-ed-paper-2 py-12 md:py-14">
        <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_5fr]">
          <h2 className="max-w-[16ch] text-[clamp(24px,3vw,32px)] font-bold leading-tight tracking-[-0.02em]">
            Numbers we could not find
          </h2>
          <div className="max-w-[58ch] space-y-4 leading-relaxed text-ed-ink-2">
            <p>
              We found no published number for the Paombong police station or
              fire station. For police or fire, call 911. If you know the right
              numbers and where they are posted,{' '}
              <Link to="/about#contact" className={linkClass}>
                tell us
              </Link>{' '}
              and we will add them.
            </p>
            <p>
              We last checked this page against its sources on {CHECKED_ON}. We
              did not call the numbers ourselves.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className={`${buttonClass.secondary} print:hidden`}
            >
              <Printer className="h-5 w-5" aria-hidden />
              Print this list
            </button>
          </div>
        </Container>
      </section>
    </>
  );
}
