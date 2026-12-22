import {
  serviceCategories,
  governmentCategories,
  getCategorySubcategories,
  type Category,
} from './yamlLoader';

/**
 * A list of every page on the site, read from the same YAML files as the menus.
 * The sitemap shows all of it; the finder on the home page searches it.
 */
export interface PageLink {
  label: string;
  to: string;
  description?: string;
}

export interface PageGroup extends PageLink {
  pages: PageLink[];
}

export interface SiteSection extends PageLink {
  groups: PageGroup[];
}

/**
 * Pages that sit outside the Services and Government sections. A new file in
 * content/pages/ needs a line here to show up in the sitemap and the finder.
 */
export const portalPages: PageLink[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Hotlines',
    to: '/hotlines',
    description:
      'Emergency numbers: police, fire, ambulance, rescue, disaster office, hospital and health centers.',
  },
  {
    label: 'Transparency',
    to: '/transparency',
    description:
      'Budget, spending and procurement: what is published and how to ask for a record.',
  },
  {
    label: 'Public works',
    to: '/public-works',
    description:
      'National DPWH projects in Paombong: roads, bridges, flood control, school buildings and covered courts, with the cost, contractor and status of each contract.',
  },
  {
    label: 'Explore Paombong',
    to: '/explore',
    description:
      'Tourism: places to see, food to try, events and how to get there. The church, the chapel in Kapitangan and vinegar.',
  },
  {
    label: 'Barangay map',
    to: '/#barangay-map',
    description:
      'A map of the 14 barangays, with the population, land area, schools and health centers of each.',
  },
  {
    label: 'Population chart',
    to: '/#population',
    description: 'Every census count of the town since 1903.',
  },
  {
    label: 'History and culture',
    to: '/history-and-culture',
    description:
      'How the town got its name, how it began, the church, nipa vinegar and Holy Week in Kapitangan.',
  },
  {
    label: 'Get involved',
    to: '/get-involved',
    description:
      'Volunteer, share information, help with the website or join the Discord chat.',
  },
  {
    label: 'About Better Paombong',
    to: '/about',
    description: 'Who makes this site and how to contact us.',
  },
  {
    label: 'Sources and methods',
    to: '/methodology',
    description: 'Where our information comes from.',
  },
  {
    label: 'Corrections',
    to: '/corrections',
    description: 'How to report a mistake on this site.',
  },
  { label: 'Privacy', to: '/privacy' },
  { label: 'Accessibility', to: '/accessibility' },
];

/** Every category in a section with the pages listed in its index. */
async function loadSection(
  label: string,
  basePath: string,
  categories: Category[]
): Promise<SiteSection> {
  const groups = await Promise.all(
    categories.map(async category => {
      const index = await getCategorySubcategories(category.slug);
      return {
        label: category.category,
        to: `${basePath}/${category.slug}`,
        description: category.description,
        pages: index.pages.map(page => ({
          label: page.name,
          to: `${basePath}/${category.slug}/${page.slug}`,
          description: page.description,
        })),
      };
    })
  );
  return { label, to: basePath, groups };
}

export function loadSiteSections(): Promise<SiteSection[]> {
  return Promise.all([
    loadSection('Services', '/services', serviceCategories.categories),
    loadSection('Government', '/government', governmentCategories.categories),
  ]);
}
