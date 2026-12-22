import { Link } from 'react-router';
import ContactForm from '../components/about/ContactForm';
import BambooTubes from '../components/art/BambooTubes';
import ClosingCall from '../components/sections/ClosingCall';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import LinkList from '../components/ui/LinkList';
import Section from '../components/ui/Section';
import SmartLink from '../components/ui/SmartLink';
import {
  CONTACT_EMAIL,
  DISCORD_NAME,
  DISCORD_URL,
  FACEBOOK_URL,
  OFFICIAL_SITE_URL,
  REPO_URL,
} from '../data/site';

const description =
  'Better Paombong is a volunteer-run guide to the municipal government of Paombong, Bulacan: its services, offices, officials and public records.';

const linkClass =
  'text-ed-navy underline underline-offset-4 decoration-1 hover:decoration-2';

const thingsToDo = [
  {
    label: 'Find out how to get a service',
    to: '/services',
    description:
      'Requirements, fees and steps for permits, certificates, health care and assistance.',
  },
  {
    label: 'See who is in office',
    to: '/government',
    description:
      'The Mayor, the Vice Mayor, the Sangguniang Bayan, the heads of municipal offices, and the officials of all 14 barangays.',
  },
  {
    label: 'Find a number to call',
    to: '/hotlines',
    description:
      'Emergency, rescue, ambulance and health numbers for Paombong and Bulacan.',
  },
  {
    label: 'Look for public records',
    to: '/transparency',
    description:
      'What the municipality has published about its money and projects, and how to ask for the rest.',
  },
  {
    label: 'Get to know the town',
    to: '/explore',
    description:
      'Places, food, events, history, and a map of the barangays with their population.',
  },
];

// A real sequence, so these are numbered
const steps = [
  {
    title: 'Find a public source',
    text: "The municipality's Citizen's Charter, a government list, an official post or a news report. When we cannot find one, we say so instead of guessing.",
  },
  {
    title: 'Write it in plain words',
    text: 'What to bring, what it costs, which office to go to and how long it takes, without the forms and codes that only the office needs.',
  },
  {
    title: 'Show where it came from',
    text: 'Pages with facts end with links to their sources and the date we read them, so you can check for yourself.',
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Better Paombong"
        description={description}
        keywords="about, better paombong, volunteers, contact, bettergov"
      />

      <section className="bg-ed-navy-2 text-white">
        <Container className="flex items-end justify-between gap-12">
          <div className="max-w-[720px] py-14 md:py-20">
            <h1 className="text-[clamp(36px,6vw,68px)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              About Better Paombong
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/90 md:text-xl">
              A volunteer-run guide to the municipal government of Paombong,
              Bulacan. It puts services, offices, officials and public records
              in one place, in plain words.
            </p>
          </div>
          <BambooTubes className="mt-10 hidden w-[340px] shrink-0 text-white md:block lg:w-[400px] xl:w-[440px]" />
        </Container>
      </section>

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-12">
        <Container className="grid gap-x-16 gap-y-4 lg:grid-cols-[2fr_3fr]">
          <h2 className="max-w-[18ch] text-2xl font-bold leading-tight tracking-[-0.01em] md:text-[28px]">
            This is not an official government website
          </h2>
          <div className="max-w-[58ch] space-y-3 text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
            <p>
              Better Paombong is not run by, funded by or endorsed by the
              Municipality of Paombong.
            </p>
            <p>
              For official announcements and transactions, go to{' '}
              <SmartLink href={OFFICIAL_SITE_URL} className={linkClass}>
                paombong.gov.ph
              </SmartLink>{' '}
              or contact the{' '}
              <Link
                to="/government/departments/municipal-offices"
                className={linkClass}
              >
                municipal offices
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="max-w-[16ch] text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em]">
              What you can do here
            </h2>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-ed-ink-2">
              Many service pages are still short. They name the office to ask
              and link to the municipality&rsquo;s own documents, and volunteers
              add details over time.
            </p>
          </div>
          <LinkList links={thingsToDo} />
        </div>
      </Section>

      <Section tone="tint">
        <h2 className="max-w-[24ch] text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em]">
          How a page gets made
        </h2>
        <ol className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="flex gap-4 md:block">
              <span
                aria-hidden
                className="font-display text-3xl font-bold leading-none tabular-nums text-ed-navy"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold leading-snug md:mt-4">
                  {title}
                </h3>
                <p className="mt-2 max-w-[44ch] leading-relaxed text-ed-ink-2">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-[58ch] leading-relaxed text-ed-ink-2">
          Offices can change their fees, staff and schedules after a page is
          written, so confirm with the office before you travel or pay. Read
          more about our{' '}
          <Link to="/methodology" className={linkClass}>
            sources and methods
          </Link>{' '}
          and how we handle{' '}
          <Link to="/corrections" className={linkClass}>
            corrections
          </Link>
          .
        </p>
      </Section>

      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(24px,3vw,32px)] font-bold leading-tight tracking-[-0.02em]">
              Who makes it
            </h2>
            <div className="mt-4 max-w-[58ch] space-y-4 leading-relaxed text-ed-ink-2">
              <p>
                Volunteers maintain Better Paombong. It is part of the{' '}
                <SmartLink
                  href="https://about.bettergov.ph/"
                  className={linkClass}
                >
                  BetterGov.ph
                </SmartLink>{' '}
                community, a volunteer civic technology movement, and it is
                built on that community&rsquo;s open-source template for local
                government portals.
              </p>
              <p>
                The{' '}
                <SmartLink href={REPO_URL} className={linkClass}>
                  code and the text are public on GitHub
                </SmartLink>
                . They are in the public domain, so another town can take them
                and start its own.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-[clamp(24px,3vw,32px)] font-bold leading-tight tracking-[-0.02em]">
              Take part
            </h2>
            <div className="mt-4 max-w-[58ch] space-y-4 leading-relaxed text-ed-ink-2">
              <p>
                You do not need to know how to code. Checking a phone number,
                sending a clear photo of a posted fee list or translating a page
                into Filipino all help.
              </p>
              <p>
                <Link to="/get-involved" className={linkClass}>
                  See how to get involved
                </Link>
                , follow our{' '}
                <SmartLink href={FACEBOOK_URL} className={linkClass}>
                  Facebook page
                </SmartLink>
                , or say hello in the{' '}
                <SmartLink href={DISCORD_URL} className={linkClass}>
                  {DISCORD_NAME}
                </SmartLink>
                .
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="contact" tone="tint" className="border-y border-ed-rule">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em]">
              Write to us
            </h2>
            <div className="mt-4 max-w-[52ch] space-y-4 leading-relaxed text-ed-ink-2">
              <p>
                This form sends nothing by itself. It fills in{' '}
                {CONTACT_EMAIL
                  ? 'a GitHub issue or an email'
                  : 'a GitHub issue'}{' '}
                for you to read over and post.
              </p>
              <p>
                <strong className="font-semibold text-ed-ink">
                  GitHub issues are public
                </strong>{' '}
                and need a free account. Leave out phone numbers, home addresses
                and other private details. No account? Copy the message and post
                it in the{' '}
                <SmartLink href={DISCORD_URL} className={linkClass}>
                  {DISCORD_NAME}
                </SmartLink>
                .
              </p>
              <p>
                We cannot process permits, payments or complaints. For those, go
                to the{' '}
                <Link
                  to="/government/departments/municipal-offices"
                  className={linkClass}
                >
                  municipal office
                </Link>{' '}
                that handles the service. In an emergency,{' '}
                <a href="tel:911" className={linkClass}>
                  call 911
                </a>
                .
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <ClosingCall
        lang="fil"
        title="May alam ka ba tungkol sa Paombong? Ibahagi mo."
        links={[
          { label: 'Paano tumulong', href: '/get-involved' },
          { label: 'Sumali sa Discord', href: DISCORD_URL },
        ]}
      >
        Hindi mo kailangang marunong mag-code. Malaking tulong na ang isang
        tamang numero ng telepono o malinaw na litrato ng bagong paskil sa
        munisipyo.
      </ClosingCall>
    </>
  );
}
