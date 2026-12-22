import { useEffect, useRef, useState } from 'react';
import { parseAsString, parseAsStringLiteral, useQueryStates } from 'nuqs';
import { Link } from 'react-router';
import SEO from '../components/SEO';
import CostByType from '../components/public-works/CostByType';
import WorksList from '../components/public-works/WorksList';
import PageHeader from '../components/sections/PageHeader';
import Notice from '../components/ui/Notice';
import Section from '../components/ui/Section';
import SmartLink from '../components/ui/SmartLink';
import { barangays } from '../data/barangays';
import {
  PORTAL_URL,
  READ_ON,
  loadPublicWorks,
  workStatuses,
  workTypes,
  type PublicWork,
  type WorkStatus,
  type WorkType,
} from '../data/publicWorks';

const title = 'Public works in Paombong';
const description =
  'What the national government builds in Paombong, Bulacan, from roads to flood control and schools, with the cost, contractor and status of each contract.';

const linkClass =
  'text-ed-navy underline underline-offset-4 decoration-1 hover:decoration-2';
const headingClass =
  'text-[clamp(24px,3vw,32px)] font-bold leading-tight tracking-[-0.02em]';

/** What can be set in the address, as in /public-works?barangay=masukol. */
const filterParams = {
  q: parseAsString.withDefault(''),
  type: parseAsStringLiteral(Object.keys(workTypes) as WorkType[]),
  barangay: parseAsStringLiteral(barangays.map(({ slug }) => slug)),
  status: parseAsStringLiteral(Object.keys(workStatuses) as WorkStatus[]),
  sort: parseAsStringLiteral(['newest', 'cost']).withDefault('newest'),
};

export default function PublicWorks() {
  const [works, setWorks] = useState<PublicWork[]>();
  const [failed, setFailed] = useState(false);
  const [filters, setFilters] = useQueryStates(filterParams);
  const listRef = useRef<HTMLElement>(null);

  useEffect(() => {
    loadPublicWorks().then(setWorks, () => setFailed(true));
  }, []);

  // Links to a filtered list end in #projects, which is only there by now
  useEffect(() => {
    if (works && window.location.hash === '#projects') {
      listRef.current?.scrollIntoView();
    }
  }, [works]);

  return (
    <>
      <SEO
        title={title}
        description={description}
        keywords="Paombong projects, DPWH, public works, flood control, roads, contractors, Bulacan"
      />
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Transparency', href: '/transparency' },
          { label: 'Public works' },
        ]}
      />

      {failed && (
        <Section>
          <Notice
            title="The list did not load"
            description={
              <>
                Check your connection and reload the page, or search for
                &ldquo;Paombong&rdquo; on the{' '}
                <SmartLink href={PORTAL_URL} className={linkClass}>
                  DPWH portal
                </SmartLink>
                .
              </>
            }
          />
        </Section>
      )}

      {/* Holds the footer in place until the list is there */}
      {!works && !failed && <div className="min-h-screen" />}

      {works && (
        <>
          <CostByType
            works={works}
            onSelect={type => {
              setFilters({ q: '', barangay: null, status: null, type });
              listRef.current?.scrollIntoView();
            }}
          />
          <section
            id="projects"
            ref={listRef}
            className="border-t border-ed-rule py-12 md:py-16"
          >
            <div className="mx-auto w-full max-w-page px-4 md:px-6 xl:px-8">
              <h2 className={`mb-8 ${headingClass}`}>Find a project</h2>
              <WorksList
                works={works}
                filters={filters}
                onChange={setFilters}
              />
            </div>
          </section>
        </>
      )}

      <Section tone="tint" className="border-t border-ed-rule">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[2fr_5fr]">
          <h2 className={headingClass}>About this list</h2>
          <div className="max-w-[58ch] space-y-4 leading-relaxed text-ed-ink-2">
            <p>
              <strong>Where it comes from.</strong> We copied it from the{' '}
              <SmartLink href={PORTAL_URL} className={linkClass}>
                transparency portal
              </SmartLink>{' '}
              of the Department of Public Works and Highways (DPWH) on {READ_ON}
              . Records there can change, so open the official record before you
              quote a figure. The short titles are ours.
            </p>
            <p>
              <strong>What is not here.</strong> We searched the portal for
              &ldquo;Paombong&rdquo;, so a contract that does not name the town
              can be missing. Works paid for by the municipality, the province
              or a barangay are not on the portal. We looked for the
              municipality&rsquo;s own contracts and{' '}
              <Link to="/transparency" className={linkClass}>
                did not find them published
              </Link>
              .
            </p>
            <p>
              <strong>What the cost means.</strong> It is what the contract is
              worth, not how much has been paid so far.
            </p>
            <p>
              <strong>Which barangay.</strong> We took it from the official
              wording. A contract that covers several barangays is listed under
              each of them, at its full cost. We left out six contracts that
              have Paombong only in the name of the road: the work was in
              Malolos, Hagonoy and Calumpit.
            </p>
            <p>
              <strong>Status and dates.</strong> They are as the portal gives
              them, even where they look out of date.
            </p>
            <p>
              <strong>Contractors.</strong> Being on this list does not mean
              that anything is wrong. &ldquo;REVOKED&rdquo; after a name is the
              portal&rsquo;s own mark. The board that licenses contractors{' '}
              <SmartLink
                href="https://mb.com.ph/2025/09/03/pcab-revokes-licenses-of-9-discaya-led-construction-firms"
                className={linkClass}
              >
                revoked the licenses of these companies
              </SmartLink>{' '}
              in September 2025, after the work listed here was finished.
            </p>
            <p>
              <strong>To report a problem with a project,</strong> open its
              official record and choose Report. The DPWH asks what is wrong,
              and your name is optional. For a mistake on this page,{' '}
              <Link to="/about#contact" className={linkClass}>
                tell us
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
