import data from '../data/publications.json';
import type { Person } from '../data/people';

export interface Work {
  id: string; title: string; year: number; date: string | null; type: string; venue: string | null;
  doi: string | null; url: string; oa: boolean; citations: number; authors: string[];
}

export const works = data.works as Work[];
export const pubsUpdated = data.updated;

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();

/** Un autore corrisponde alla persona se ha lo stesso cognome e la stessa iniziale del nome */
export function isAuthor(author: string, p: Pick<Person, 'name'>) {
  const [first, ...rest] = norm(p.name).split(' ');
  const last = rest.join(' ');
  const a = norm(author);
  return a.endsWith(last) && a.startsWith(first[0]);
}

export const worksBy = (p: Pick<Person, 'name'>) => works.filter((w) => w.authors.some((a) => isAuthor(a, p)));

/** "Rossi M, Bianchi L, … Provenzi L" (al massimo 6 autori) */
export function shortAuthors(list: string[], max = 6) {
  const fmt = (n: string) => {
    const parts = n.split(' ');
    const last = parts.pop();
    return `${last} ${parts.map((x) => x[0]).join('')}`;
  };
  if (list.length <= max) return list.map(fmt).join(', ');
  return [...list.slice(0, max - 1).map(fmt), '…', fmt(list[list.length - 1])].join(', ');
}

export const typeLabel: Record<string, { en: string; it: string }> = {
  article: { en: 'Article', it: 'Articolo' },
  review: { en: 'Review', it: 'Review' },
  'book-chapter': { en: 'Book chapter', it: 'Capitolo' },
  book: { en: 'Book', it: 'Libro' },
  letter: { en: 'Letter', it: 'Lettera' },
  editorial: { en: 'Editorial', it: 'Editoriale' },
};
