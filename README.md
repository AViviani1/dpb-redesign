# dpb lab – proposta di nuovo sito

Proposta di redesign del sito del Developmental Psychobiology Lab
(IRCCS Mondino Foundation & University of Pavia), costruita con [Astro](https://astro.build).

> Anteprima non ufficiale: le pagine hanno `noindex` e `robots.txt` blocca i motori di ricerca.

## Usarlo in locale

Serve Node.js 22 o superiore.

```bash
npm install
npm run dev        # anteprima su http://localhost:4321
npm run build      # crea la cartella dist/ con il sito statico
npm run fetch:pubs # riscarica le pubblicazioni da OpenAlex
```

## Dove sono i contenuti

| Contenuto | File |
|---|---|
| Persone (staff, studenti, alumni, visiting) | `src/data/people.ts` |
| Progetti e aree di ricerca | `src/data/projects.ts` |
| Libri, podcast, video, stampa, testimonianze, news | `src/data/content.ts` |
| Pubblicazioni (generato, non modificare a mano) | `src/data/publications.json` |
| Testi dell'interfaccia in IT/EN | `src/lib/i18n.ts` |
| Foto e loghi | `public/img/` |

## Pubblicare su qualunque hosting

Il sito è statico: `npm run build` produce `dist/`, che si carica così com'è su qualunque server.

- **Alla radice di un dominio** (es. `https://www.devpsychobiology.com/`): `SITE_URL=https://www.devpsychobiology.com npm run build`
- **In una sottocartella** (es. GitHub Pages `https://utente.github.io/dpb-redesign/`): aggiungere `BASE_PATH=/dpb-redesign`

L'anteprima attuale è pubblicata da `.github/workflows/deploy.yml` su GitHub Pages.
Per il sito definitivo vanno tolti: la barra dell'anteprima con i menu Tema/Testo (`src/layouts/Base.astro`, `src/lib/demo.ts`, `src/styles/demo-fonts.css`), la pagina `src/pages/proposta.astro`, il tag `noindex` e `public/robots.txt`. Tema e carattere scelti si fissano in `src/styles/global.css`.

Nell'anteprima, tema e carattere si possono preimpostare nel link: `?theme=scuro&font=inter` (valori in `src/lib/demo.ts`).

## Pubblicazioni

`scripts/fetch-publications.mjs` scarica da OpenAlex i lavori del direttore e dei ricercatori senior
(ID OpenAlex nello script). Una chiave gratuita di OpenAlex, impostata come variabile `OPENALEX_API_KEY`,
alza i limiti giornalieri ma non è obbligatoria.
