export const langs = ['en', 'it'] as const;
export type Lang = (typeof langs)[number];
/** Testo in due lingue */
export type L = { en: string; it: string };

export const langPaths = () => langs.map((lang) => ({ params: { lang } }));

/** Sceglie la lingua giusta da un testo bilingue (o restituisce la stringa così com'è) */
export const l = (lang: Lang, v: L | string) => (typeof v === 'string' ? v : v[lang]);

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Link interno: href('it', 'research/') → /it/research/ (con il base path dell'hosting) */
export const href = (lang: Lang, path = '') => `${BASE}/${lang}/${path}`;
/** File in /public: asset('img/x.webp') */
export const asset = (path: string) => `${BASE}/${path}`;
export const root = () => `${BASE}/`;

export const nav: { path: string; label: L }[] = [
  { path: 'research/', label: { en: 'Research', it: 'Ricerca' } },
  { path: 'people/', label: { en: 'People', it: 'Persone' } },
  { path: 'publications/', label: { en: 'Publications', it: 'Pubblicazioni' } },
  { path: 'books/', label: { en: 'Books', it: 'Libri' } },
  { path: 'media/', label: { en: 'Media', it: 'Media' } },
  { path: 'join/', label: { en: 'Join us', it: 'Unisciti a noi' } },
  { path: 'contact/', label: { en: 'Contact', it: 'Contatti' } },
];

export const ui = {
  skip: { en: 'Skip to content', it: 'Vai al contenuto' },
  menu: { en: 'Menu', it: 'Menu' },
  close: { en: 'Close', it: 'Chiudi' },
  labName: { en: 'Developmental Psychobiology Lab', it: 'Laboratorio di Psicobiologia dello Sviluppo' },
  tagline: { en: 'Explorers of the space between', it: 'Esploratori dello spazio tra noi' },
  families: { en: 'For families', it: 'Per le famiglie' },
  participate: { en: 'Take part in a study', it: 'Partecipa a uno studio' },
  readMore: { en: 'Read more', it: 'Scopri di più' },
  allProjects: { en: 'All projects', it: 'Tutti i progetti' },
  allPubs: { en: 'All publications', it: 'Tutte le pubblicazioni' },
  active: { en: 'Active', it: 'In corso' },
  completed: { en: 'Completed', it: 'Concluso' },
  ledBy: { en: 'Led by', it: 'Responsabile' },
  question: { en: 'Research question', it: 'Domanda di ricerca' },
  synopsis: { en: 'Synopsis', it: 'Sintesi' },
  budget: { en: 'Budget', it: 'Budget' },
  funding: { en: 'Funding', it: 'Finanziamento' },
  area: { en: 'Research area', it: 'Area di ricerca' },
  period: { en: 'Period', it: 'Periodo' },
  na: { en: 'n.a.', it: 'n.d.' },
  all: { en: 'All', it: 'Tutti' },
  demo: { en: 'Demo', it: 'Demo' },
  toVerify: {
    en: 'Content to be confirmed by the lab',
    it: 'Contenuto da confermare con il lab',
  },
  previewBanner: {
    en: 'Redesign proposal – unofficial preview.',
    it: 'Proposta di redesign – anteprima non ufficiale.',
  },
  previewLink: { en: 'What changes?', it: 'Cosa cambia?' },
  footerNote: {
    en: 'Developmental Psychobiology Lab · IRCCS Mondino Foundation & University of Pavia',
    it: 'Laboratorio di Psicobiologia dello Sviluppo · Fondazione IRCCS Mondino e Università di Pavia',
  },
  privacy: {
    en: 'This site uses no tracking cookies. External content (maps, videos) loads only after you ask for it.',
    it: 'Questo sito non usa cookie di profilazione. I contenuti esterni (mappe, video) si caricano solo su tua richiesta.',
  },
} satisfies Record<string, L>;

export const t = (lang: Lang, key: keyof typeof ui) => ui[key][lang];

export const fmtMoney = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

export const fmtCompact = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-GB', { style: 'currency', currency: 'EUR', notation: 'compact', maximumFractionDigits: 1 }).format(n);
