import type { NavigationItem } from '../types';
import { serviceCategories } from './yamlLoader';
import {
  DISCORD_NAME,
  DISCORD_URL,
  FACEBOOK_URL,
  OFFICIAL_SITE_URL,
} from './site';

const serviceLinks: NavigationItem[] = serviceCategories.categories.map(
  category => ({
    label: category.category,
    href: `/services/${category.slug}`,
  })
);

/**
 * The main menu. The names of the top items are translated through
 * navbar.<name> in public/locales/<language>/common.json.
 */
export const mainNavigation: NavigationItem[] = [
  {
    label: 'Services',
    href: '/services',
    children: [{ label: 'All services', href: '/services' }, ...serviceLinks],
  },
  {
    label: 'Government',
    href: '/government',
    children: [
      { label: 'All government pages', href: '/government' },
      {
        label: 'Mayor and Vice Mayor',
        href: '/government/departments/executive',
      },
      {
        label: 'Sangguniang Bayan',
        href: '/government/departments/legislative',
      },
      {
        label: 'Council committees',
        href: '/government/departments/sangguniang-bayan-committees',
      },
      {
        label: 'Municipal offices and numbers',
        href: '/government/departments/municipal-offices',
      },
      {
        label: 'Barangay officials',
        href: '/government/departments/barangays',
      },
    ],
  },
  {
    label: 'Transparency',
    href: '/transparency',
    children: [
      { label: 'Public records', href: '/transparency' },
      { label: 'Public works', href: '/public-works' },
    ],
  },
  {
    label: 'Explore',
    href: '/explore',
    children: [
      { label: 'Places, food and events', href: '/explore' },
      { label: 'History and culture', href: '/history-and-culture' },
      { label: 'Barangay map', href: '/#barangay-map' },
      {
        label: 'Paombong at a glance',
        href: '/government/departments/paombong-at-a-glance',
      },
    ],
  },
  { label: 'About', href: '/about' },
];

/** The button at the end of the main menu. */
export const callToAction: NavigationItem = {
  label: 'Get involved',
  href: '/get-involved',
};

interface FooterSection {
  title: string;
  links: NavigationItem[];
}

/** Footer columns, each holding one or more groups of links. */
export const footerColumns: FooterSection[][] = [
  [
    {
      title: 'This site',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Get involved', href: '/get-involved' },
        { label: 'Contact us', href: '/about#contact' },
        { label: 'Transparency', href: '/transparency' },
        { label: 'Public works', href: '/public-works' },
        { label: 'Explore Paombong', href: '/explore' },
        { label: 'History and culture', href: '/history-and-culture' },
      ],
    },
  ],
  [
    {
      title: 'Services',
      links: [
        { label: 'Hotlines', href: '/hotlines' },
        { label: 'All services', href: '/services' },
        ...serviceLinks.slice(0, 5),
      ],
    },
  ],
  [
    {
      title: 'Official sources',
      links: [
        { label: 'Municipality of Paombong', href: OFFICIAL_SITE_URL },
        { label: 'Province of Bulacan', href: 'https://bulacan.gov.ph/' },
        { label: 'GOV.PH', href: 'https://www.gov.ph' },
        { label: 'Open Data Philippines', href: 'https://data.gov.ph' },
        { label: 'Freedom of Information', href: 'https://www.foi.gov.ph' },
        {
          label: 'Contact Center ng Bayan',
          href: 'https://contactcenterngbayan.gov.ph',
        },
        {
          label: 'Official Gazette',
          href: 'https://www.officialgazette.gov.ph',
        },
      ],
    },
  ],
  [
    {
      title: 'Our policies',
      links: [
        { label: 'Sources and methods', href: '/methodology' },
        { label: 'Corrections', href: '/corrections' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Accessibility', href: '/accessibility' },
      ],
    },
    {
      title: 'BetterGov.ph',
      links: [
        { label: 'About BetterGov.ph', href: 'https://bettergov.ph/about' },
        {
          label: 'Volunteer nationwide',
          href: 'https://about.bettergov.ph/volunteer',
        },
        // National pages kept by BetterGov.ph; this portal has no copy of them
        {
          label: 'National hotlines',
          href: 'https://bettergov.ph/philippines/hotlines',
        },
        {
          label: 'National holidays',
          href: 'https://bettergov.ph/philippines/holidays',
        },
        { label: DISCORD_NAME, href: DISCORD_URL },
      ],
    },
  ],
];

/** The project's own accounts, shown in the footer. */
export const socialLinks: NavigationItem[] = [
  { label: 'Facebook', href: FACEBOOK_URL },
];
