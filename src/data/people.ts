import type { L } from '../lib/i18n';

export interface Person {
  slug: string;
  name: string;
  /** Titolo accademico, es. "PhD" */
  degree: string;
  /** Professione */
  profession: L;
  /** Ruolo nel lab / posizione */
  position: L;
  affiliation: 'unipv' | 'mondino';
  photo: string;
  /** Nome come appare nelle pubblicazioni (cognome + iniziale) per collegare i lavori */
  pubName?: string;
  orcid?: string;
  director?: boolean;
}

export interface Student {
  slug: string;
  name: string;
  from: L;
  program: L;
  photo: string;
}

const psy: L = { en: 'Psychologist', it: 'Psicologa' };

export const staff: Person[] = [
  {
    slug: 'livio-provenzi', name: 'Livio Provenzi', degree: 'PsyD, PhD', director: true,
    profession: { en: 'Psychologist, Psychotherapist', it: 'Psicologo, psicoterapeuta' },
    position: { en: 'Lab director · Associate Professor', it: 'Direttore del lab · Professore associato' },
    affiliation: 'unipv', photo: 'people/livio-provenzi.webp', pubName: 'Provenzi', orcid: '0000-0001-7424-8744',
  },
  {
    slug: 'sarah-nazzari', name: 'Sarah Nazzari', degree: 'PhD', profession: psy,
    position: { en: 'Assistant Professor', it: 'Ricercatrice (RTT)' },
    affiliation: 'unipv', photo: 'people/sarah-nazzari.webp', pubName: 'Nazzari', orcid: '0000-0002-7464-8024',
  },
  {
    slug: 'serena-grumi', name: 'Serena Grumi', degree: 'PhD', profession: psy,
    position: { en: 'Senior Research Fellow', it: 'Ricercatrice senior' },
    affiliation: 'mondino', photo: 'people/serena-grumi.webp', pubName: 'Grumi', orcid: '0000-0003-4353-3803',
  },
  {
    slug: 'alessandra-provera', name: 'Alessandra Provera', degree: 'PhD', profession: psy,
    position: { en: 'Research Fellow', it: 'Ricercatrice' },
    affiliation: 'mondino', photo: 'people/alessandra-provera.webp', pubName: 'Provera', orcid: '0000-0003-0352-3459',
  },
  {
    slug: 'alessandra-raspanti', name: 'Alessandra Raspanti', degree: 'PhD',
    profession: { en: 'Therapist, Neurobiologist', it: 'Terapista, neurobiologa' },
    position: { en: 'Research Fellow', it: 'Ricercatrice' },
    affiliation: 'mondino', photo: 'people/alessandra-raspanti.webp', pubName: 'Raspanti', orcid: '0000-0002-2394-8465',
  },
  {
    slug: 'giulia-dadamo', name: "Giulia D'Adamo", degree: 'PhD', profession: psy,
    position: { en: 'Research Fellow', it: 'Ricercatrice' },
    affiliation: 'mondino', photo: 'people/giulia-dadamo.webp', pubName: "D'Adamo",
  },
  {
    slug: 'elena-capelli', name: 'Elena Capelli', degree: 'PhD candidate',
    profession: { en: 'Psychologist, Speech therapist', it: 'Psicologa, logopedista' },
    position: { en: 'Doctoral Fellow', it: 'Dottoranda' },
    affiliation: 'unipv', photo: 'people/elena-capelli.webp', pubName: 'Capelli', orcid: '0000-0001-7273-6138',
  },
  {
    slug: 'beatrice-riva', name: 'Beatrice Riva', degree: 'PhD candidate', profession: psy,
    position: { en: 'Doctoral Fellow', it: 'Dottoranda' },
    affiliation: 'unipv', photo: 'people/beatrice-riva.webp', pubName: 'Riva',
  },
  {
    slug: 'irene-guglielminetti', name: 'Irene Guglielminetti', degree: 'PhD candidate', profession: psy,
    position: { en: 'Doctoral Fellow', it: 'Dottoranda' },
    affiliation: 'unipv', photo: 'people/irene-guglielminetti.webp', pubName: 'Guglielminetti',
  },
  {
    slug: 'beatrice-bianchi', name: 'Beatrice Bianchi', degree: 'MSc Psychology', profession: psy,
    position: { en: 'Research Assistant', it: 'Assistente di ricerca' },
    affiliation: 'mondino', photo: 'people/beatrice-bianchi.webp', pubName: 'Bianchi',
  },
];

const msc: L = { en: 'MSc Psychology', it: 'Laurea magistrale in Psicologia' };
const pnhs: L = { en: 'MSc Psychology, Neuroscience and Human Sciences', it: 'LM Psychology, Neuroscience and Human Sciences' };
const italy: L = { en: 'Italy', it: 'Italia' };

export const students: Student[] = [
  ['vera-ajolfi', 'Vera Ajolfi', italy, msc],
  ['khadija-boulahrajane', 'Khadija Boulahrajane', italy, msc],
  ['eugenia-donvito', 'Eugenia Donvito', italy, msc],
  ['ana-maria-guevara', 'Ana Maria Guevara', { en: 'Colombia', it: 'Colombia' }, pnhs],
  ['greta-li-volsi', 'Greta Li Volsi', italy, msc],
  ['gaia-piccini', 'Gaia Piccini', italy, msc],
  ['elisa-zabarini', 'Elisa Zabarini', italy, msc],
  ['giulia-bertacchini', 'Giulia Bertacchini', italy, pnhs],
  ['matilde-derrigo', "Matilde D'Errigo", italy, msc],
  ['alessia-gasperini', 'Alessia Gasperini', italy, msc],
  ['atlas-jafarova', 'Atlas Jafarova', { en: 'Azerbaijan', it: 'Azerbaigian' }, pnhs],
  ['matilde-milano', 'Matilde Milano', italy, msc],
  ['laithan-tucci', 'Laithan Tucci', { en: 'Australia', it: 'Australia' }, pnhs],
  ['alice-zorn', 'Alice Zorn', italy, pnhs],
].map(([slug, name, from, program]) => ({
  slug: slug as string, name: name as string, from: from as L, program: program as L, photo: `people/${slug}.webp`,
}));

export const guest = {
  name: 'Lella',
  photo: 'people/lella.webp',
  from: { en: 'ERROR – NOT FOUND', it: 'ERRORE – NON TROVATO' },
  role: { en: 'A researcher from another planet', it: 'Una ricercatrice da un altro pianeta' },
};

// Beatrice Riva è stata tolta dagli alumni: compare già nello staff (vedi /proposta).
export const alumni = [
  'Giorgia Anceresi', 'Sofia Attolini', 'Giulia Barani', 'Sara Belloni', 'Alessia Berardino', 'Nachiket Buaria',
  'Beril Calgan', 'Lucia Cagliero', 'Ekin Celik', 'Claudia Chichierchia', 'Martina Collura', 'Giacomo Cremaschi',
  "Silvia D'Alfonso", 'Fatemeh Darvehei', 'Beatrice De Censi', 'Sara De Monti', 'Camilla De Santis', 'Ida Eikeng',
  'Eleonora Fullone', 'Marika Fusarelli', 'Silvia Gagliostro', 'Betania Yvette Georlette', 'Shreya Ghosh',
  'Yaren Gunay', 'Ellie Nicole Jensen', 'Athen Leung', 'Giulia Libardo', 'Samuele Lucchin', 'Julia Maccarini',
  'Nina Mallia', 'Vanessa Manfredini', 'Samantha Mirenda', 'Giorgia Mulé', 'Vittoria Miriam Olivati',
  'Rosaria Palomba', 'Virginia Panichi', 'Giulia Pannuzzo', 'Shaghayegh Parsanejad', 'Giada Pettenati',
  'Federica Pisana', 'Sayreth A. Giovannetti Pulido', 'Elisa Rinaldi', 'Anastasiia Samoukina',
  'Aysel Bilgesu Sancar', 'Andrea Saporoso', 'Tanya Sinha', 'Silvia Tauriello', 'Elgin Bilge Tonga',
  'Elise Lucie Mylene Torterolo', 'Maria Leonor Toscano', 'Yigit Galip Unlu', 'Luisa Vercellino',
  'Nadja-Jennifer Wendelstorf',
];

export const visiting = [
  { year: 2025, name: 'Laura Cirelli', from: 'University of Toronto, Canada' },
  { year: 2025, name: 'Roser Palau Costafreda & Carlota Alcover Van de Walle', from: 'ESIMAr, Barcelona, Spain' },
  { year: 2024, name: 'Tiago Pinto & Ana Morais', from: 'Universidade Lusófona, Porto, Portugal' },
  { year: 2024, name: 'Linnea Karlsson', from: 'Turku University Hospital, Finland' },
  { year: 2023, name: 'Efthymios Papatzikis', from: 'OsloMet, Oslo, Norway' },
  { year: 2023, name: 'Lucia Raczova', from: 'Constantine the Philosopher University, Nitra, Slovakia' },
  { year: 2023, name: 'Charlotte Schoemig', from: 'University of Cologne, Germany' },
  { year: 2023, name: 'Beth Smith', from: 'University of Southern California, Los Angeles, USA' },
  { year: 2022, name: 'Moriah Thomason', from: 'NYU, New York, USA' },
];

export const affiliations = {
  unipv: { en: 'University of Pavia', it: 'Università di Pavia' },
  mondino: { en: 'IRCCS Mondino Foundation', it: 'Fondazione IRCCS Mondino' },
} satisfies Record<string, L>;
