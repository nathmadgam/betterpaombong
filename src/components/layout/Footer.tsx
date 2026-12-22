import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { footerColumns, socialLinks } from '../../data/navigation';
import { REPO_URL } from '../../data/site';
import Container from '../ui/Container';
import SmartLink from '../ui/SmartLink';

const linkClass =
  'text-white/80 no-underline underline-offset-4 transition-colors hover:text-white hover:underline';

const socialIcons: Record<string, typeof Facebook> = {
  Facebook,
  Twitter,
  Instagram,
  YouTube: Youtube,
};

export default function Footer() {
  const { t } = useTranslation('common');

  return (
    <footer className="on-dark mt-auto bg-ed-navy-ink pt-14 pb-8 text-[15px] text-white/80 max-md:pt-10 print:hidden">
      <Container>
        <div className="grid gap-x-8 gap-y-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_repeat(4,1fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}logo-white.svg`}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 shrink-0"
              />
              <div>
                <div className="font-display text-xl font-bold leading-tight text-white">
                  {t('site_name')}
                </div>
                <div className="text-sm text-white/70">
                  A BetterGov.ph community portal
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-[360px] leading-relaxed">
              Run by volunteers for the people of Paombong, Bulacan. This is not
              an official government website.
            </p>
            {socialLinks.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-6">
                {socialLinks.map(({ label, href }) => {
                  const Icon = socialIcons[label];
                  return (
                    <li key={label}>
                      <SmartLink
                        href={href}
                        className={`${linkClass} inline-flex min-h-11 items-center gap-2`}
                      >
                        {Icon && <Icon className="h-5 w-5" aria-hidden />}
                        {label}
                      </SmartLink>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {footerColumns.map(sections => (
            <div key={sections[0].title} className="space-y-9">
              {sections.map(section => (
                <div key={section.title}>
                  <h2 className="mb-3 font-display text-base font-semibold text-white">
                    {section.title}
                  </h2>
                  <ul>
                    {section.links.map(link => (
                      <li key={link.label}>
                        <SmartLink
                          href={link.href}
                          className={`${linkClass} inline-block py-1`}
                        >
                          {link.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
          <p className="max-w-[62ch] text-white/70">{t('footer.copyright')}</p>
          <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
            <SmartLink href={REPO_URL} className={linkClass}>
              Contribute on GitHub
            </SmartLink>
            <SmartLink href="/sitemap" className={linkClass}>
              Sitemap
            </SmartLink>
          </div>
        </div>
      </Container>
    </footer>
  );
}
