/**
 * Gives every page of the site its own HTML file in dist/, so that a static
 * host answers each page with a normal 200 status.
 *
 * This is a single-page app: the build writes one dist/index.html. A static
 * host with no rewrite rules (GitHub Pages) only finds a file for the home
 * page. Every other address falls through to 404.html, which draws the right
 * page but answers "404 Not Found", and search engines skip pages that answer
 * 404.
 *
 * GitHub Pages serves /services/education from dist/services/education.html,
 * so this script writes a copy of dist/index.html at that path for every page.
 * The list of pages comes from the same files the app reads:
 *
 *   src/data/services.yaml, src/data/government.yaml    the categories
 *   content/<section>/<category>/index.yaml             the pages in a category
 *   content/<section>/<category>/<slug>.md              a page
 *   content/<section>/<category>/<slug>/index.yaml      a page that is a listing
 *   content/pages/<slug>.md                             a standalone page, /<slug>
 *
 * Pages the app builds itself, such as /about, are listed in APP_PAGES.
 *
 * Each copy gets its own title, description and canonical address, because
 * link previews (Facebook, Messenger) read the HTML without running the app.
 *
 * An address the site links to but has nothing to show for (a category with no
 * pages, a listed page with no content file) gets no HTML file. It keeps
 * answering 404, which is the honest answer, and is reported at the end.
 *
 * Usage, after `vite build`:
 *   node scripts/write-route-pages.mjs
 */

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import * as yaml from 'js-yaml';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

// The sections of the site: the URL prefix and the file listing its categories
const SECTIONS = [
  { path: 'services', categoriesFile: 'src/data/services.yaml' },
  { path: 'government', categoriesFile: 'src/data/government.yaml' },
];

// Pages with their own component in src/App.tsx, and the title and description
// each one shows in search results and link previews
const APP_PAGES = {
  '/about': {
    title: 'About Better Paombong',
    description:
      'Better Paombong is a volunteer-run guide to the municipal government of Paombong, Bulacan: its services, offices, officials and public records.',
  },
  '/hotlines': {
    title: 'Hotlines',
    description:
      'Emergency, rescue, ambulance, hospital and health center numbers for Paombong, Bulacan. Tap a number to call.',
  },
  '/public-works': {
    title: 'Public works in Paombong',
    description:
      'What the national government builds in Paombong, Bulacan, from roads to flood control and schools, with the cost, contractor and status of each contract.',
  },
  '/sitemap': {
    title: 'Sitemap',
    description: 'Every page on Better Paombong, grouped by section.',
  },
};

// Standalone pages: content/pages/privacy.md is served at /privacy
const PAGES_DIR = 'content/pages';

// Slugs become file names, so anything unusual is left out rather than written
const SAFE_SLUG = /^[a-z0-9][a-z0-9-]*$/;

const exists = (...parts) => existsSync(join(ROOT, ...parts));
const SITE_URL = (process.env.SITE_URL || 'https://betterpaombong.org').replace(
  /\/$/,
  ''
);
const SITE_NAME = 'Better Paombong';

const readText = file =>
  readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
const readYaml = file => yaml.load(readFileSync(join(ROOT, file), 'utf8'));

/** The title and first paragraph of a markdown page, as plain text. */
function readMarkdownMeta(file) {
  const match = readText(file).match(
    /^\s*#\s+(.+)\n+(?:(?!#|\||[-*+]\s|\d+\.\s|```|---)([\s\S]+?)(?:\n{2,}|\n?$))?/
  );
  const plain = text =>
    text
      ?.replace(/^>\s?/gm, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/(\*\*|__|`)/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  return { title: plain(match?.[1]), description: plain(match?.[2]) };
}

/** Cuts a description where search results do, at a whole word. */
function shorten(text, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:]+$/, '')}…`;
}

const escapeHtml = text =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** The built page with one address's own title, description and canonical. */
function renderPage(template, route, { title, description } = {}) {
  const tag = (name, attrs) => `<${name} data-static ${attrs} />`;
  const url = escapeHtml(`${SITE_URL}${route}`);
  let page = template;
  if (title) {
    title = escapeHtml(
      title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
    );
    page = page.replace(
      /<title>[\s\S]*?<\/title>/,
      () => `<title>${title}</title>`
    );
  } else {
    title = template.match(/<title>([\s\S]*?)<\/title>/)[1].trim();
  }
  const descriptionTag = /<meta[^>]*\sname="description"[^>]*>/;
  if (description) {
    description = escapeHtml(shorten(description));
    page = page.replace(descriptionTag, () =>
      tag('meta', `name="description" content="${description}"`)
    );
  } else {
    description = template
      .match(descriptionTag)[0]
      .match(/content="([^"]*)"/)[1];
  }
  const extra = [
    tag('link', `rel="canonical" href="${url}"`),
    tag('meta', `property="og:type" content="website"`),
    tag('meta', `property="og:url" content="${url}"`),
    tag('meta', `property="og:title" content="${title}"`),
    tag('meta', `property="og:description" content="${description}"`),
    tag('meta', `property="twitter:card" content="summary_large_image"`),
  ];
  return page.replace('</head>', () => `  ${extra.join('\n    ')}\n  </head>`);
}

/** Sorts every address the content files link to into pages and dead ends. */
function collectRoutes() {
  const routes = Object.keys(APP_PAGES);
  const empty = [];
  const meta = {
    ...APP_PAGES,
    '/services': {
      title: 'Services',
      description:
        'Services of the municipal government of Paombong, by topic: what to bring, what it costs and which office to go to.',
    },
    '/government': {
      title: 'Government',
      description: 'Officials and offices of the local government of Paombong.',
    },
  };

  if (exists(PAGES_DIR)) {
    for (const file of readdirSync(join(ROOT, PAGES_DIR)).sort()) {
      const slug = file.replace(/\.md$/, '');
      if (file.endsWith('.md') && SAFE_SLUG.test(slug)) {
        routes.push(`/${slug}`);
        meta[`/${slug}`] = readMarkdownMeta(`${PAGES_DIR}/${file}`);
      }
    }
  }

  for (const section of SECTIONS) {
    routes.push(`/${section.path}`);

    const categories = readYaml(section.categoriesFile)?.categories ?? [];
    for (const { slug, category, description } of categories) {
      const categoryRoute = `/${section.path}/${slug}`;
      const categoryDir = `content/${section.path}/${slug}`;
      const hasIndex =
        SAFE_SLUG.test(slug) && exists(categoryDir, 'index.yaml');
      const pages = hasIndex
        ? (readYaml(`${categoryDir}/index.yaml`)?.pages ?? [])
        : [];

      if (pages.length === 0) {
        empty.push(categoryRoute);
        continue;
      }
      routes.push(categoryRoute);
      meta[categoryRoute] = { title: category, description };

      for (const page of pages) {
        const route = `${categoryRoute}/${page.slug}`;
        const safe = SAFE_SLUG.test(page.slug);
        const markdown = `${categoryDir}/${page.slug}.md`;
        const listing = `${categoryDir}/${page.slug}/index.yaml`;
        let found;
        if (safe && exists(markdown)) found = readMarkdownMeta(markdown);
        else if (safe && exists(listing)) found = readYaml(listing);

        if (!found) {
          empty.push(route);
          continue;
        }
        routes.push(route);
        meta[route] = {
          title: found.title || page.name,
          description: found.description || page.description,
        };
      }
    }
  }

  return { routes, empty, meta };
}

const indexFile = join(DIST, 'index.html');
if (!existsSync(indexFile)) {
  console.error('dist/index.html is missing. Run the build first.');
  process.exit(1);
}
const html = readFileSync(indexFile, 'utf8');
if (html.includes('rel="canonical"')) {
  console.error('The route pages are already written. Run the build first.');
  process.exit(1);
}

const { routes, empty, meta } = collectRoutes();
let written = 0;

for (const route of routes) {
  const file = join(DIST, `${route}.html`);
  // Leave a real file of the same name alone, such as one from public/
  if (existsSync(file)) {
    console.warn(`Skipped ${route}: dist${route}.html already exists`);
    continue;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, renderPage(html, route, meta[route]));
  written++;
}

writeFileSync(indexFile, renderPage(html, '/'));

console.log(`Wrote ${written} route pages to dist/`);

// The sitemap and robots.txt list the same pages, so search engines find every
// page without following links
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', ...routes]
  .map(
    route =>
      `  <url><loc>${SITE_URL}${route}</loc><lastmod>${today}</lastmod></url>`
  )
  .join('\n');
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);
writeFileSync(
  join(DIST, 'robots.txt'),
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
);
console.log(`Wrote sitemap.xml with ${routes.length + 1} addresses`);
if (empty.length > 0) {
  console.log(
    `${empty.length} linked addresses have no content yet and still answer 404:`
  );
  for (const route of empty) console.log(`  ${route}`);
}
