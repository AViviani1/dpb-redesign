import type { L } from '../lib/i18n';

export const books = [
  {
    year: 2024, authors: 'L. Provenzi', title: 'Psychobiological Footprints through Human Development',
    subtitle: 'How Our Experiences Shape Who We Are', publisher: 'Routledge', lang: 'EN', cover: 'books/book-1.webp',
    url: 'https://www.amazon.it/dp/1032766158',
    text: {
      en: 'A concise overview of the guiding principles of our lab, rooted in the tradition of infant research and enriched by recent advances in socio-emotional neuroscience, psychobiology and environmental sciences.',
      it: 'Una sintesi dei principi che guidano il nostro lab, radicati nella tradizione dell’infant research e arricchiti dai recenti sviluppi delle neuroscienze socio-emotive, della psicobiologia e delle scienze ambientali.',
    },
  },
  {
    year: 2023, authors: 'L. Provenzi, S. Grumi, R. Borgatti', title: 'Family-Centered Care in Childhood Disability',
    subtitle: 'Theory, Research, Practice', publisher: 'Springer', lang: 'EN', cover: 'books/book-2.webp',
    url: 'https://www.amazon.it/dp/B0C5GRKX7F',
    text: {
      en: 'Contributions from leading researchers that shed new light on clinical practice with children with disabilities and their parents. Through case studies and practical examples, the book promotes family-centered care in childhood disability.',
      it: 'Contributi di ricercatori di primo piano che gettano nuova luce sulla pratica clinica con bambini con disabilità e i loro genitori. Con casi ed esempi pratici, il libro promuove la cura centrata sulla famiglia.',
    },
  },
  {
    year: 2021, authors: 'L. Provenzi', title: 'Psicobiologia dello sviluppo',
    subtitle: 'Principi, processi e contesti', publisher: 'Carocci', lang: 'IT', cover: 'books/book-3.webp',
    url: 'https://www.amazon.it/dp/8829011754',
    text: {
      en: 'An Italian-language overview of the principles that guide our lab, rooted in infant research and enriched by socio-emotional neuroscience, psychobiology and environmental sciences.',
      it: 'Una panoramica dei principi che guidano il nostro laboratorio, radicati nella tradizione dell’infant research e arricchiti dai recenti sviluppi delle neuroscienze socio-emotive, della psicobiologia e delle scienze ambientali.',
    },
  },
  {
    year: 2020, authors: 'L. Provenzi, R. Montirosso (eds.)', title: 'Developmental Human Behavioral Epigenetics',
    subtitle: 'Principles, Methods, Evidence, and Future Directions', publisher: 'Academic Press', lang: 'EN', cover: 'books/book-4.webp',
    url: 'https://www.amazon.it/dp/B08NDMTNWK',
    text: {
      en: 'Part of Elsevier’s Translational Epigenetics series: theoretical, methodological, research and clinical chapters on human behavioral epigenetics, with a specific focus on child development.',
      it: 'Parte della collana Translational Epigenetics di Elsevier: capitoli teorici, metodologici, di ricerca e clinici sull’epigenetica comportamentale umana, con un focus specifico sullo sviluppo infantile.',
    },
  },
];

export const podcast = {
  name: 'alias',
  tagline: { en: 'a life in academic science', it: 'una vita nella scienza accademica' },
  text: {
    en: 'Our first podcast (in Italian): eight established researchers tell how a career in science can be a non-linear, surprising path – and why doing research can be the best job in the world.',
    it: 'Il nostro primo podcast: otto ricercatori affermati raccontano come una carriera nella scienza possa essere un percorso non lineare e sorprendente, e perché fare ricerca può essere il lavoro più bello del mondo.',
  },
  cover: 'media/m-2.webp',
  url: 'https://open.spotify.com/show/033dAy3whm50iXfLUlsgkS',
};

export const videos = [
  { id: 'KhDAoJUyrtw', title: 'Intervista prof. Livio Provenzi – genitori e devices', channel: 'bertimedicina33', lang: 'IT' },
  { id: 'jVKTTHa6rb0', title: 'Oltre i genitori. Inquinanti, spazi verdi e possibile influenza sullo sviluppo – Sarah Nazzari', channel: 'BabyBrains IPP', lang: 'IT' },
  { id: 'PCcfEXnoi84', title: 'Impronte psicobiologiche della pandemia – con Livio Provenzi', channel: 'Uppa', lang: 'IT' },
  { id: 'IIInyPYdJ3I', title: 'Livio Provenzi – The 2022 Swedish Conference on Ultra-Early Intervention', channel: 'NIDCAP Sweden', lang: 'EN' },
  { id: 'JTlaLmG_e8E', title: 'Lì nel mezzo. Superpoteri della genitorialità e costruzione di significati', channel: 'BabyBrains IPP', lang: 'IT' },
  { id: 'oVnly14Ug_o', title: 'How does our life experience shape the DNA? – Livio Provenzi', channel: 'BabyBrains IPP', lang: 'EN' },
  { id: 'Pvk-99e9eaA', title: 'Dr Livio Provenzi – In touch with experts: live', channel: 'The Zaky', lang: 'EN' },
];

export const press: { outlet: string; title: string; year: number; lang: string; url?: string }[] = [
  { outlet: 'la Repubblica', year: 2025, lang: 'IT', title: 'Lo smartphone tra mamma e neonato, ecco cosa succede al bimbo', url: 'https://www.repubblica.it/salute/2025/04/15/news/bambini_mamme_smartphone_stress_pediatria_psicologia-424127598/' },
  { outlet: 'Il Sole 24 Ore', year: 2025, lang: 'IT', title: 'Sostenibilità: il 95% dei bambini è preoccupato per il futuro della Terra', url: 'https://www.ilsole24ore.com/art/sostenibilita-95percento-bambini-e-preoccupato-il-futuro-terra-AGxGZ9mD' },
  { outlet: 'Corriere della Sera', year: 2025, lang: 'IT', title: 'Generazione eco-ansiosi: il 95% dei bambini è preoccupato per il futuro del Pianeta' },
  { outlet: 'Nature', year: 2022, lang: 'EN', title: "The COVID generation: how is the pandemic affecting kids' brains?", url: 'https://www.nature.com/articles/d41586-022-00027-4' },
  { outlet: 'Le Scienze', year: 2022, lang: 'IT', title: 'Generazione COVID: la pandemia sta influenzando il cervello dei bambini?', url: 'https://www.lescienze.it/mind/2022/01/25/news/covid_bambini_sviluppo_cervello_deficit_motricita_comportamento_recupero-7566796/' },
  { outlet: 'Domani', year: 2022, lang: 'IT', title: 'Così la pandemia sta influenzando lo sviluppo dei neonati e dei bambini', url: 'https://www.editorialedomani.it/fatti/pandemia-sviluppo-bambini-giovani-ix496dtt' },
  { outlet: 'la Repubblica', year: 2022, lang: 'IT', title: 'Covid: lo stress in gravidanza "modifica" il Dna del neonato?', url: 'https://www.repubblica.it/salute/dossier/labrevolution/2022/01/28/news/covid_lo_stress_in_gravidanza_modifica_il_dna_del_neonato_-335567599/' },
  { outlet: 'Rai Play Sound', year: 2022, lang: 'IT', title: 'Conseguenze dello stress delle donne in gravidanza durante il Covid', url: 'https://www.raiplaysound.it/audio/2022/02/che-giorno-e---Conseguenze-dello-stress-delle-donne-in-gravidanza-durante-il-Covid-b39414ed-3f33-4efc-a3c2-b05ea693f1b7.html' },
  { outlet: 'ABS-CBN', year: 2022, lang: 'EN', title: 'COVID-19 pandemic poses short- and long-term risks to babies', url: 'https://news.abs-cbn.com/spotlight/03/24/22/pandemic-poses-short-and-long-term-risks-to-babies' },
  { outlet: 'UP Magazine', year: 2022, lang: 'FR', title: 'La pandémie aurait affecté le cerveau des enfants', url: 'https://up-magazine.info/le-vivant/sciences/98414-la-pandemie-aurait-affecte-le-cerveau-des-enfants/' },
  { outlet: 'State of Mind', year: 2021, lang: 'IT', title: 'Lo stress da pandemia può influenzare il benessere di mamma e bambino, agendo a livello di DNA', url: 'https://www.stateofmind.it/2021/11/confinati-gravidanza-covid/' },
  { outlet: 'Vox', year: 2021, lang: 'EN', title: 'Citizen science is booming during the pandemic', url: 'https://www.vox.com/future-perfect/22177247/citizen-science-amateur-backyard-birding-astronomy-covid-pandemic' },
  { outlet: 'Psychology Today', year: 2020, lang: 'EN', title: 'Repairing social interactions in a time of isolation', url: 'https://www.psychologytoday.com/za/blog/hope-resilience/202007/repairing-social-interactions-in-time-isolation' },
  { outlet: 'DR (Denmark)', year: 2020, lang: 'DA', title: 'Dit DNA kan huske: Du arver måske dine forældres smerter', url: 'https://www.dr.dk/nyheder/viden/kroppen/dit-dna-kan-huske-du-arver-maaske-dine-foraeldres-smerter' },
];

// La testimonianza di Giorgia Anceresi non è riportata: sul sito attuale è identica a quella di Luisa Vercellino.
export const testimonials: { name: string; now: string; photo: string; quote: string }[] = [
  { name: 'Yaren Gunay', now: 'PhD Candidate · Aix-Marseille University', photo: 'testimonials/yaren-gunay.webp',
    quote: 'During my time as a master’s student at the dpb lab, I got the chance to work closely on EEG data collection and the Still-Face Paradigm with parent-infant dyads. What really stayed with me, though, was how much I learned beyond the protocols: what research truly entails, how to collaborate in a team, and how to find confidence in my own ideas. I came in with a passion for multidisciplinary work, and the lab not only supported that — it made it real. The dpb lab was a transformative place, where I was treated not just as a student, but as a colleague.' },
  { name: 'Eleonora Fullone', now: 'PhD Candidate · University of Pavia', photo: 'testimonials/eleonora-fullone.webp',
    quote: 'I spent two years in the lab. The genuine enthusiasm of everyone, the relaxed and positive atmosphere, the involvement in every stage of the research process, and the attention given both to science communication and to the well-being of the team — all of these aspects sparked my passion for the world of research. Thanks to that enthusiasm and constant support, I decided to continue on this path.' },
  { name: 'Nachiket Buaria', now: 'PhD Candidate · Technische Universität Dresden', photo: 'testimonials/nachiket-buaria.webp',
    quote: 'Being part of the dpb lab was a truly formative experience in my academic journey. Working on the ARIEL and 2-BRAINED projects allowed me to experience the realities of research and grow significantly in confidence and as a scientist. The guidance and support of the senior researchers, alongside the lab’s collaborative environment, helped me develop a deeper appreciation for developmental research, and the “space in between”. I am incredibly grateful for how this experience has shaped me and strengthened my love for developmental science.' },
  { name: 'Betania Y. Georlette', now: 'PhD Candidate · Université de Picardie Jules Verne', photo: 'testimonials/betania-georlette.webp',
    quote: 'This lab allowed me to lay the foundation for my research career in a welcoming and supportive environment. The projects are engaging, diverse, and always connected to fundamental questions about development. Here, you learn to work as part of a team, to conduct research rigorously yet humanely.' },
  { name: 'Beatrice Riva', now: 'Research Assistant · ASST FBF Sacco, Milan', photo: 'testimonials/beatrice-riva.webp',
    quote: 'In my two years at the dpb lab, I learned that everyone, no matter how big or small, has a voice — and how beautiful it is to let those voices collaborate to create something together, something connected.' },
  { name: 'Luisa Vercellino', now: 'Research Assistant · ASST FBF Sacco, Milan', photo: 'testimonials/luisa-vercellino.webp',
    quote: 'While staying at the lab I gained experience in research design, data analysis, and clinical work in developmental assessment and parenting support. This formative experience deepened both my scientific skills and personal growth, thanks to a collaborative and supportive team.' },
  { name: 'Lucia Cagliero', now: 'Research Assistant · University of Turin', photo: 'testimonials/lucia-cagliero.webp',
    quote: 'Being part of the lab was a great opportunity for my personal and academic growth. Participating in the “lab life” taught me how to approach research with enthusiasm and curiosity, and it was a great preparation for my professional life.' },
];

export const gallery = Array.from({ length: 19 }, (_, i) => `gallery/g-${String(i + 1).padStart(2, '0')}.webp`);

export const sdgs = [
  { n: 3, img: 'sdg/sdg-1.webp', name: 'Good health and well-being' },
  { n: 4, img: 'sdg/sdg-2.webp', name: 'Quality education' },
  { n: 5, img: 'sdg/sdg-3.webp', name: 'Gender equality' },
  { n: 13, img: 'sdg/sdg-4.webp', name: 'Climate action' },
  { n: 16, img: 'sdg/sdg-5.webp', name: 'Peace, justice and strong institutions' },
  { n: 17, img: 'sdg/sdg-6.webp', name: 'Partnerships for the goals' },
];

// Sezione news: costruita da fatti reali presi dal sito attuale. Nel sito finale la gestirà il lab dal CMS.
export const news: { date: string; title: L; text: L; link?: string }[] = [
  {
    date: '2026',
    title: { en: 'UNIVERSE is funded', it: 'UNIVERSE è finanziato' },
    text: {
      en: 'Funded by the Italian Science Fund (FIS 3), the five-year programme led by Sarah Nazzari studies how environmental unpredictability shapes early stress regulation.',
      it: 'Finanziato dal Fondo Italiano per la Scienza (FIS 3), il programma quinquennale guidato da Sarah Nazzari studia come l’imprevedibilità ambientale influenzi la regolazione precoce dello stress.',
    },
    link: 'research/universe/',
  },
  {
    date: '2026',
    title: { en: 'BEYOND: a €1M FRRB Consolidator Grant', it: 'BEYOND: un Consolidator Grant FRRB da 1 milione' },
    text: {
      en: 'We will follow large longitudinal cohorts up to 6 years of age to study the epigenetic footprints of stress, pollution and green spaces.',
      it: 'Seguiremo ampie coorti longitudinali fino ai 6 anni per studiare le impronte epigenetiche di stress, inquinamento e spazi verdi.',
    },
    link: 'research/beyond/',
  },
  {
    date: '2025-04',
    title: { en: 'Our research in la Repubblica', it: 'La nostra ricerca su la Repubblica' },
    text: {
      en: 'What happens to a baby when the smartphone gets between mother and infant? Our research on technoference reached the national press.',
      it: 'Cosa succede al bambino quando lo smartphone si mette tra mamma e neonato? La nostra ricerca sulla tecnoferenza arriva sulla stampa nazionale.',
    },
    link: 'media/',
  },
];
