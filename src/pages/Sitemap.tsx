import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import PageHeader from '../components/sections/PageHeader';
import Section from '../components/ui/Section';
import { Heading } from '../components/ui/Heading';
import SEO from '../components/SEO';
import {
  loadSiteSections,
  portalPages,
  type SiteSection,
} from '../data/siteIndex';

const linkClass =
  'text-ed-navy underline underline-offset-4 decoration-1 hover:decoration-2';

export default function Sitemap() {
  const [sections, setSections] = useState<SiteSection[]>([]);

  useEffect(() => {
    loadSiteSections().then(setSections).catch(console.error);
  }, []);

  return (
    <>
      <SEO
        title="Sitemap"
        description="Every page on Better Paombong, grouped by section."
        keywords="sitemap, pages, services, government"
      />

      <PageHeader
        title="Sitemap"
        description="Every page on this site, grouped by section."
      />

      <Section>
        <div className="space-y-14">
          {sections.map(section => (
            <div key={section.to}>
              <Heading level={2} className="mb-8 border-b border-ed-ink pb-4">
                <Link
                  to={section.to}
                  className="text-ed-ink no-underline hover:text-ed-navy"
                >
                  {section.label}
                </Link>
              </Heading>
              <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
                {section.groups.map(group => (
                  <div key={group.to}>
                    <h3 className="font-display text-xl font-semibold text-ed-ink">
                      <Link
                        to={group.to}
                        className="text-ed-ink no-underline hover:text-ed-navy"
                      >
                        {group.label}
                      </Link>
                    </h3>
                    <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                      {group.pages.map(page => (
                        <li key={page.to}>
                          <Link to={page.to} className={linkClass}>
                            {page.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <Heading level={2} className="mb-8 border-b border-ed-ink pb-4">
              More on this site
            </Heading>
            <ul className="grid gap-x-10 gap-y-2 text-[15px] leading-relaxed md:grid-cols-2 xl:grid-cols-3">
              {portalPages.map(page => (
                <li key={page.to}>
                  <Link to={page.to} className={linkClass}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
