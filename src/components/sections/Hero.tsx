import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Shoreline from '../art/Shoreline';
import PageFinder from '../home/PageFinder';
import Container from '../ui/Container';

/** Common errands, in the words people use for them. */
const errands = [
  {
    label: 'Birth, marriage or death certificate',
    to: '/services/civil-registry/get-a-copy-of-a-birth-marriage-or-death-certificate',
  },
  {
    label: 'Cedula',
    to: '/services/taxes-clearances/get-a-community-tax-certificate-cedula',
  },
  {
    label: 'Business permit',
    to: '/services/business/apply-for-barangay-clearance-and-mayors-business-permits',
  },
  {
    label: 'Amilyar (real property tax)',
    to: '/services/taxes-clearances/pay-real-property-tax-and-get-a-tax-clearance',
  },
  {
    label: 'Check-ups, medicines and vaccines',
    to: '/services/health-services/get-free-check-ups-basic-medicines-and-vaccines',
  },
  {
    label: 'Help for seniors, PWDs and solo parents',
    to: '/services/social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance',
  },
];

// Band Navy, flat, never a gradient. The search results hang over the next
// section, so the band sits above it.
export default function Hero() {
  const { t } = useTranslation('common');
  return (
    <section className="on-dark relative z-10 bg-ed-navy-2 text-white">
      <Container className="grid grid-cols-1 gap-x-20 gap-y-10 pt-12 md:pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:pt-20">
        <div>
          <h1 className="max-w-[14ch] text-[clamp(38px,6.2vw,80px)] font-bold leading-none tracking-[-0.03em] text-white">
            {t('hero.title')}
          </h1>
          <p className="mb-8 mt-5 max-w-[52ch] text-lg leading-relaxed text-white/90 md:text-xl">
            {t('hero.subtitle')}
          </p>
          <PageFinder />
        </div>
        <nav aria-labelledby="errands" className="lg:self-end">
          <h2 id="errands" className="text-lg font-semibold text-white">
            Or start with one of these
          </h2>
          <ul className="mt-2 border-t border-white/30">
            {errands.map(({ label, to }) => (
              <li key={to} className="border-b border-white/30">
                <Link
                  to={to}
                  className="flex min-h-12 items-center py-2 text-white underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Shoreline className="mt-8 aspect-[1600/240] min-h-[132px] animate-draw-across md:mt-10" />
    </section>
  );
}
