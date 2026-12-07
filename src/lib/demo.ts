/**
 * SOLO PER L'ANTEPRIMA: temi e caratteri da provare dalla barra scura in cima.
 * Nel sito definitivo si sceglie una combinazione e si eliminano questo file,
 * src/styles/demo-fonts.css e la barra in src/layouts/Base.astro.
 */

type Palette = {
  cream: string; cream2: string; paper: string;
  teal: string; tealSoft: string; tealInk: string;
  ink: string; ink2: string;
  coral: string; coralInk: string; coralSoft: string;
  line: string; footer: string; goldSoft: string; goldInk: string;
  dark?: boolean;
};

export const themes: { id: string; label: string; p?: Palette }[] = [
  { id: 'default', label: 'Originale dpb (crema e verde acqua)' },
  { id: 'chiaro', label: 'Chiaro', p: {
    cream: '#f7f8f9', cream2: '#eceff1', paper: '#ffffff', teal: '#3a8f8a', tealSoft: '#dcefed', tealInk: '#1f6b66',
    ink: '#1d2124', ink2: '#50575c', coral: '#e0603f', coralInk: '#b23f22', coralSoft: '#fbe3dc', line: '#dde2e5',
    footer: '#1d2124', goldSoft: '#f3ead2', goldInk: '#74581a' } },
  { id: 'scuro', label: 'Scuro', p: {
    cream: '#16191b', cream2: '#252a2d', paper: '#1e2225', teal: '#6fb5b0', tealSoft: '#22403e', tealInk: '#8fd3cc',
    ink: '#ece8e1', ink2: '#b5b1aa', coral: '#e8775f', coralInk: '#f4a08d', coralSoft: '#4a2a23', line: '#363c40',
    footer: '#0e1011', goldSoft: '#3d3420', goldInk: '#e5c779', dark: true } },
  { id: 'zucchero', label: 'Carta da zucchero', p: {
    cream: '#eef3f8', cream2: '#e0e8f1', paper: '#fbfdff', teal: '#6f93b8', tealSoft: '#d8e4f0', tealInk: '#30567d',
    ink: '#1f2a36', ink2: '#4b5766', coral: '#d98a5c', coralInk: '#9a4b26', coralSoft: '#f6e1d3', line: '#d2dde8',
    footer: '#1f2a36', goldSoft: '#efe7d3', goldInk: '#6f561c' } },
  { id: 'acquerello', label: 'Acquerello (salvia e rosa)', p: {
    cream: '#faf6f0', cream2: '#f0e9df', paper: '#fffdfa', teal: '#86ab9f', tealSoft: '#e0ece6', tealInk: '#3f665a',
    ink: '#33363b', ink2: '#5b5f66', coral: '#cf8a93', coralInk: '#9c4855', coralSoft: '#f5e0e3', line: '#e6ddd0',
    footer: '#3a3f44', goldSoft: '#f3e8cf', goldInk: '#77591a' } },
  { id: 'terracotta', label: 'Salvia e terracotta', p: {
    cream: '#f3f1ea', cream2: '#e7e4d9', paper: '#fbfaf6', teal: '#7a9473', tealSoft: '#e0e8dc', tealInk: '#465f40',
    ink: '#2b2f2a', ink2: '#555b54', coral: '#c86b45', coralInk: '#9c4a29', coralSoft: '#f3ddd2', line: '#dcd8cb',
    footer: '#2b2f2a', goldSoft: '#eee5cc', goldInk: '#6e5418' } },
  { id: 'accademico', label: 'Blu accademico', p: {
    cream: '#f7f7f5', cream2: '#ecedf0', paper: '#ffffff', teal: '#4a6fa5', tealSoft: '#dfe6f2', tealInk: '#1e3a66',
    ink: '#1b1f27', ink2: '#4f5663', coral: '#c8963e', coralInk: '#835b14', coralSoft: '#f4e8cf', line: '#dcdfe5',
    footer: '#1e3a66', goldSoft: '#f1e6c8', goldInk: '#7a5a12' } },
  { id: 'pastello', label: 'Pastello (infanzia)', p: {
    cream: '#fff9f2', cream2: '#fdeee0', paper: '#ffffff', teal: '#7bb3c9', tealSoft: '#def0f6', tealInk: '#2b6880',
    ink: '#2e3440', ink2: '#5a6170', coral: '#f0a050', coralInk: '#9c5512', coralSoft: '#fde5cc', line: '#f0e2d2',
    footer: '#2e3440', goldSoft: '#f7ecd0', goldInk: '#725617' } },
  { id: 'grafite', label: 'Grafite (grigio e rosso)', p: {
    cream: '#f4f4f2', cream2: '#e8e8e5', paper: '#ffffff', teal: '#6b7b83', tealSoft: '#e1e6e8', tealInk: '#3d4b52',
    ink: '#222426', ink2: '#55595d', coral: '#d0574a', coralInk: '#a5372c', coralSoft: '#f6dcd8', line: '#dadad6',
    footer: '#222426', goldSoft: '#eee7d4', goldInk: '#6e5718' } },
];

export const fonts: { id: string; label: string; head?: string; body?: string }[] = [
  { id: 'default', label: 'Fraunces + Atkinson (proposta)' },
  { id: 'attuale', label: 'Poppins + Barlow (come il sito attuale)', head: "'Poppins', sans-serif", body: "'Barlow', sans-serif" },
  { id: 'arial', label: 'Arial', head: 'Arial, Helvetica, sans-serif', body: 'Arial, Helvetica, sans-serif' },
  { id: 'inter', label: 'Inter (moderno)', head: "'Inter Variable', sans-serif", body: "'Inter Variable', sans-serif" },
  { id: 'source', label: 'Source Serif + Source Sans (editoriale)', head: "'Source Serif 4 Variable', Georgia, serif", body: "'Source Sans 3 Variable', sans-serif" },
  { id: 'playfair', label: 'Playfair + Lato (elegante)', head: "'Playfair Display Variable', Georgia, serif", body: "'Lato', sans-serif" },
  { id: 'lora', label: 'Lora + Nunito Sans (morbido)', head: "'Lora Variable', Georgia, serif", body: "'Nunito Sans Variable', sans-serif" },
  { id: 'georgia', label: 'Georgia (tradizionale)', head: 'Georgia, serif', body: 'Georgia, serif' },
];

/** CSS generato: un blocco per tema e uno per carattere, così ogni combinazione funziona. */
export const demoCss = [
  ...themes.filter((t) => t.p).map(({ id, p }) => `html[data-theme="${id}"]{${p!.dark ? 'color-scheme:dark;' : ''}--cream:${p!.cream};--cream-2:${p!.cream2};--paper:${p!.paper};--teal:${p!.teal};--teal-soft:${p!.tealSoft};--teal-ink:${p!.tealInk};--ink:${p!.ink};--ink-2:${p!.ink2};--coral:${p!.coral};--coral-ink:${p!.coralInk};--coral-soft:${p!.coralSoft};--line:${p!.line};--footer-bg:${p!.footer};--gold-soft:${p!.goldSoft};--gold-ink:${p!.goldInk}}`),
  ...fonts.filter((f) => f.head).map(({ id, head, body }) => `html[data-font="${id}"]{--font-head:${head};--font-body:${body}}`),
].join('\n');
