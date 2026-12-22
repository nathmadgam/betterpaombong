import { barangays } from '../data/barangays';
import {
  loadSiteSections,
  portalPages,
  type PageLink,
} from '../data/siteIndex';
import { normalize } from './normalize';

export interface FinderPage extends PageLink {
  /** The part of the site the page is in, e.g. "Civil Registry". */
  section?: string;
}

/**
 * Words people may type, many of them Filipino, and the words our pages use for
 * the same thing. Add to it whenever someone says they could not find a page.
 */
const SYNONYMS: Record<string, string[]> = {
  aksidente: ['ambulance', 'rescue'],
  alkalde: ['mayor'],
  ayuda: ['assistance', 'relief', 'aid'],
  bagyo: ['disaster', 'relief'],
  baha: ['flood', 'disaster'],
  bahay: ['housing', 'building permit'],
  bakuna: ['vaccine'],
  basura: ['garbage', 'waste'],
  botika: ['medicine'],
  bukid: ['farm', 'agricultur'],
  bumbero: ['fire'],
  buwis: ['tax'],
  councilor: ['sangguniang'],
  daan: ['road'],
  doctor: ['check-up', 'health center'],
  doktor: ['check-up', 'health center'],
  eskwela: ['school'],
  eskwelahan: ['school'],
  fiesta: ['event'],
  flood: ['disaster'],
  gamot: ['medicine'],
  gastos: ['budget', 'spending'],
  hanapbuhay: ['livelihood', 'job'],
  hayop: ['veterinary', 'animal', 'livestock'],
  isda: ['fish'],
  iskolar: ['scholarship'],
  iskolarship: ['scholarship'],
  kabuhayan: ['livelihood'],
  kalsada: ['road'],
  kapanganakan: ['birth'],
  kapansanan: ['pwd'],
  kapitan: ['barangay captain', 'barangays'],
  kasal: ['marriage'],
  kasaysayan: ['history'],
  konsehal: ['sangguniang'],
  kontrata: ['contract'],
  kontratista: ['contractor'],
  lisensya: ['license', 'permit'],
  lupa: ['land', 'property'],
  mangingisda: ['fish'],
  magsasaka: ['farm', 'agricultur'],
  mapa: ['map'],
  matanda: ['senior'],
  munisipyo: ['municipal'],
  negosyo: ['business'],
  ospital: ['hospital'],
  paaralan: ['school'],
  palengke: ['market'],
  pasyalan: ['tourism'],
  patay: ['death'],
  phone: ['number', 'hotlines'],
  pista: ['event'],
  pondo: ['budget', 'spending'],
  proyekto: ['project', 'public works'],
  puno: ['tree'],
  pulis: ['police'],
  reklamo: ['complaint'],
  sasakyan: ['tricycle', 'transport'],
  sedula: ['cedula'],
  simbahan: ['church'],
  suka: ['vinegar'],
  sukang: ['vinegar'],
  sumbong: ['complaint'],
  sunog: ['fire'],
  tindahan: ['business', 'stall'],
  trabaho: ['job', 'livelihood', 'internship'],
  traysikel: ['tricycle'],
  tubig: ['water'],
  tulay: ['bridge'],
  tulong: ['assistance', 'aid'],
  typhoon: ['disaster'],
};

const STOP_WORDS = new Set(
  'a an and ang are can do for get how i in is ko kumuha ano mga my na need ng of or paano po sa saan the to want what where'.split(
    ' '
  )
);

/** True when the word starts a word of the text: "tax" finds "taxes". */
const hasWord = (text: string, word: string) =>
  ` ${text.replace(/[^a-z0-9-]+/g, ' ')}`.includes(` ${word}`);

/** Every page of the site, ready to search. */
export async function loadFinderPages(): Promise<FinderPage[]> {
  const sections = await loadSiteSections();
  return [
    ...sections.flatMap(section =>
      section.groups.flatMap(group => [
        { ...group, section: section.label },
        ...group.pages.map(page => ({ ...page, section: group.label })),
      ])
    ),
    ...portalPages.filter(page => page.to !== '/'),
    ...barangays.map(({ name, slug }) => ({
      label: `Barangay ${name}`,
      to: `/government/departments/barangays#${slug}`,
      section: 'Barangay officials',
    })),
  ];
}

/** The pages that match most of the words typed, best match first. */
export function findPages(pages: FinderPage[], query: string, limit = 6) {
  const words = normalize(query)
    .split(/[^a-z0-9-]+/)
    .filter(word => word.length > 1 && !STOP_WORDS.has(word));
  if (words.length === 0) return [];

  return pages
    .map(page => {
      const label = normalize(page.label);
      const section = normalize(page.section ?? '');
      const description = normalize(page.description ?? '');
      let matched = 0;
      let score = 0;
      for (const word of words) {
        const forms = [word, ...(SYNONYMS[word] ?? [])];
        const inText = (text: string) => forms.some(w => hasWord(text, w));
        const opensLabel = forms.some(w => label.startsWith(w));
        const points =
          (opensLabel ? 3 : 0) +
          (inText(label) ? 6 : 0) +
          (inText(description) ? 2 : 0) +
          (inText(section) ? 1 : 0);
        if (points > 0) matched += 1;
        score += points;
      }
      return { page, matched, score };
    })
    .filter(({ matched }) => matched > 0)
    .sort(
      (a, b) =>
        b.matched - a.matched ||
        b.score - a.score ||
        a.page.label.length - b.page.label.length
    )
    .filter(({ matched }, _, [best]) => matched === best.matched)
    .slice(0, limit)
    .map(({ page }) => page);
}
