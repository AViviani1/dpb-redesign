// Scarica le pubblicazioni del lab da OpenAlex (API pubblica e gratuita)
// e le salva in src/data/publications.json.
// Uso: npm run fetch:pubs
// Il sito usa sempre il file salvato: se OpenAlex non risponde, la build non si rompe.

import { writeFile } from 'node:fs/promises';

// Autori di riferimento (ID OpenAlex). Per il direttore prendiamo tutto,
// per gli altri membri solo dal 2019 (anno in cui il lab è attivo a Pavia).
const AUTHORS = [
  { id: 'A5056979966', name: 'Livio Provenzi', since: 0 },
  { id: 'A5046143902', name: 'Sarah Nazzari', since: 2019 },
  { id: 'A5060914356', name: 'Serena Grumi', since: 2019 },
  { id: 'A5030143580', name: 'Alessandra Provera', since: 2019 },
  { id: 'A5081245958', name: 'Elena Capelli', since: 2019 },
  { id: 'A5030225771', name: 'Alessandra Raspanti', since: 2019 },
];

const KEEP_TYPES = new Set(['article', 'review', 'book-chapter', 'book', 'letter', 'editorial']);
const SELECT = [
  'id', 'doi', 'title', 'publication_year', 'publication_date', 'type',
  'primary_location', 'authorships', 'cited_by_count', 'open_access',
].join(',');

async function fetchAuthor({ id, since }) {
  const out = [];
  // Chiave facoltativa (gratuita su openalex.org): alza i limiti giornalieri.
  const key = process.env.OPENALEX_API_KEY ? `&api_key=${process.env.OPENALEX_API_KEY}` : '';
  for (let page = 1; page <= 10; page++) {
    const filter = `author.id:${id}` + (since ? `,from_publication_date:${since}-01-01` : '');
    const url = `https://api.openalex.org/works?filter=${filter}&per-page=200&page=${page}&select=${SELECT}${key}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'dpb-site-build' } });
    if (!res.ok) throw new Error(`OpenAlex ${res.status} for ${id}: ${(await res.text()).slice(0, 300)}`);
    const data = await res.json();
    out.push(...data.results);
    if (out.length >= data.meta.count || !data.results.length) break;
  }
  return out;
}

function clean(work) {
  const title = (work.title || '').replace(/<[^>]+>/g, '').trim();
  return {
    id: work.id.split('/').pop(),
    title,
    year: work.publication_year,
    date: work.publication_date,
    type: work.type,
    venue: work.primary_location?.source?.display_name ?? null,
    doi: work.doi ? work.doi.replace('https://doi.org/', '') : null,
    url: work.doi ?? work.primary_location?.landing_page_url ?? work.id,
    oa: Boolean(work.open_access?.is_oa),
    citations: work.cited_by_count ?? 0,
    authors: (work.authorships || []).map((a) => a.author?.display_name).filter(Boolean),
  };
}

const all = new Map();
for (const author of AUTHORS) {
  const works = await fetchAuthor(author);
  console.log(`${author.name}: ${works.length}`);
  for (const w of works) {
    if (!KEEP_TYPES.has(w.type) || !w.title) continue;
    const c = clean(w);
    // deduplica per DOI o per titolo normalizzato
    const key = c.doi?.toLowerCase() || c.title.toLowerCase().replace(/\W+/g, '');
    if (!all.has(key)) all.set(key, c);
  }
}

const list = [...all.values()]
  .filter((w) => w.year)
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

await writeFile(
  new URL('../src/data/publications.json', import.meta.url),
  JSON.stringify({ updated: new Date().toISOString().slice(0, 10), source: 'OpenAlex', works: list }, null, 1),
);
console.log(`Saved ${list.length} publications`);
