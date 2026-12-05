import type { L } from '../lib/i18n';

export type AreaId = 'stress' | 'together' | 'translation';

export const areas: { id: AreaId; title: L; short: L; text: L; icon: string }[] = [
  {
    id: 'stress',
    icon: 'dna',
    short: { en: 'Stress & care', it: 'Stress e cure' },
    title: { en: 'Psychobiology of stress and care exposures', it: 'Psicobiologia dello stress e delle esposizioni di cura' },
    text: {
      en: 'How early adversity, environmental exposures and caregiving leave biological footprints – from epigenetics to stress physiology.',
      it: 'Come le avversità precoci, l’ambiente e le cure lasciano impronte biologiche: dall’epigenetica alla fisiologia dello stress.',
    },
  },
  {
    id: 'together',
    icon: 'brain',
    short: { en: 'Togetherness', it: 'Stare insieme' },
    title: { en: 'Social and behavioral neuroscience of togetherness', it: 'Neuroscienze sociali e comportamentali dello stare insieme' },
    text: {
      en: 'How parents and infants tune in to each other – brain-to-brain synchrony, co-regulation and shared meaning-making.',
      it: 'Come genitori e bambini si sintonizzano: sincronia cervello-cervello, co-regolazione e costruzione condivisa di significati.',
    },
  },
  {
    id: 'translation',
    icon: 'hands',
    short: { en: 'Parenting support', it: 'Sostegno ai genitori' },
    title: { en: 'Nurturing translations into parenting support', it: 'Tradurre la ricerca in sostegno alla genitorialità' },
    text: {
      en: 'Turning evidence into concrete tools for families: apps, telecare, video-feedback and continuity of care after the NICU.',
      it: 'Trasformare le evidenze in strumenti concreti per le famiglie: app, telemedicina, video-feedback e continuità di cura dopo la TIN.',
    },
  },
];

export interface Project {
  slug: string;
  acronym: string;
  title: string;
  start: number;
  end: number;
  lead: string; // slug dello staff
  area: AreaId;
  question: L;
  synopsis: L;
  budget?: number;
  funding?: string;
  /** Contenuto non verificato: mostrato con avviso */
  toVerify?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'universe', acronym: 'UNIVERSE', start: 2026, end: 2031, lead: 'sarah-nazzari', area: 'stress',
    title: 'Understanding the Neurobiological Impact of Environmental Unpredictability on Early Stress and Emotion Regulation',
    question: {
      en: 'How do unpredictable environmental exposures – from the digitalization of the caregiving niche to polluted and green environments – affect the psychobiology and neurobehavioral development of infants in the first year of life?',
      it: 'In che modo le esposizioni ambientali imprevedibili – dalla digitalizzazione della nicchia di cura agli ambienti inquinati o verdi – influenzano la psicobiologia e lo sviluppo neurocomportamentale dei bambini nel primo anno di vita?',
    },
    synopsis: {
      en: 'Through four studies we investigate how prenatal exposure to stress, pollution and greenness affects the trajectories of socio-cognitive and socio-affective development through diverse psychobiological mechanisms. The programme combines innovative approaches from neuroscience (hyperscanning) and psychobiology (behavioral epigenetics) within a framework inspired by infant research.',
      it: 'Attraverso quattro studi indaghiamo come l’esposizione prenatale a stress, inquinamento e aree verdi influenzi le traiettorie dello sviluppo socio-cognitivo e socio-affettivo attraverso diversi meccanismi psicobiologici. Il programma unisce approcci innovativi delle neuroscienze (hyperscanning) e della psicobiologia (epigenetica comportamentale) in una cornice ispirata all’infant research.',
    },
    budget: 1294500, funding: 'Fondo Italiano per la Scienza (FIS 3), 2025',
  },
  {
    slug: 'beyond', acronym: 'BEYOND', start: 2026, end: 2029, lead: 'livio-provenzi', area: 'stress',
    title: 'Biosocial Exposures in Youth: Omics of Neuropsychological Development',
    question: {
      en: 'How do prenatal and postnatal exposure to stress, pollution and environmental greenness affect long-term development at 6 years? Which epigenetic mechanisms are involved?',
      it: 'In che modo l’esposizione prenatale e postnatale a stress, inquinamento e aree verdi influenza lo sviluppo a lungo termine a 6 anni? Quali meccanismi epigenetici sono coinvolti?',
    },
    synopsis: {
      en: 'We explore the epigenetic correlates (DNA methylation and mitochondrial allostatic load markers) of prenatal and postnatal exposure to pandemic-related stress, environmental pollution and green spaces, and their contribution to emotional, social and cognitive development at 6 years in large longitudinal cohorts.',
      it: 'Studiamo i correlati epigenetici (metilazione del DNA e marcatori mitocondriali di carico allostatico) dell’esposizione prenatale e postnatale allo stress legato alla pandemia, all’inquinamento e agli spazi verdi, e il loro contributo allo sviluppo emotivo, sociale e cognitivo a 6 anni in ampie coorti longitudinali.',
    },
    budget: 1000000, funding: 'FRRB Consolidator Grant 2025',
  },
  {
    slug: 'piccoli', acronym: 'PICCOLI', start: 2026, end: 2029, lead: 'alessandra-provera', area: 'translation',
    title: 'Parent-Infant Continuity of Care through On-Line Intervention',
    question: {
      en: 'How can we support continuity of family-centered care for parents of preterm infants after discharge from the Neonatal Intensive Care Unit (NICU)?',
      it: 'Come possiamo sostenere la continuità della cura centrata sulla famiglia per i genitori di bambini nati pretermine dopo la dimissione dalla Terapia Intensiva Neonatale (TIN)?',
    },
    synopsis: {
      en: 'We co-design, develop, deploy and test a companion app for caregivers of preterm infants to support the transition from the NICU to home.',
      it: 'Co-progettiamo, sviluppiamo, distribuiamo e testiamo un’app di accompagnamento per i genitori di bambini pretermine, per sostenere il passaggio dalla TIN a casa.',
    },
    budget: 150000, funding: 'Ricerca Finalizzata Starting Grant 2024, Italian Ministry of Health',
  },
  {
    slug: 'con-tatto', acronym: 'CON:TATTO', start: 2026, end: 2027, lead: 'livio-provenzi', area: 'translation',
    title: "Exploring Needs of Preterm Infants' Parents after the NICU Discharge",
    question: {
      en: 'What are the priorities, needs, challenges and resources of families of preterm infants after they leave the NICU?',
      it: 'Quali sono le priorità, i bisogni, le difficoltà e le risorse delle famiglie di bambini pretermine dopo l’uscita dalla TIN?',
    },
    synopsis: {
      en: 'This survey explores the challenges and resources reported by parents of preterm infants, their need for continuity of care and their daily caregiving experience after NICU hospitalization. The project also includes communication outputs such as webinars and podcasts.',
      it: 'Questa indagine esplora le difficoltà e le risorse riportate dai genitori di bambini pretermine, il loro bisogno di continuità di cura e l’esperienza quotidiana di accudimento dopo il ricovero in TIN. Il progetto prevede anche webinar e podcast.',
    },
    budget: 30000, funding: 'Liberal contribution by Chiesi Italia',
  },
  {
    slug: 'mille', acronym: 'MILLE', start: 2025, end: 2026, lead: 'livio-provenzi', area: 'translation',
    title: 'The Companion App for Parents, from Pregnancy to the First Thousand Days',
    question: {
      en: 'How can we translate our knowledge about development and early infant-parent interactions into a reliable companion app that supports parenting and nurtures the parentome?',
      it: 'Come possiamo tradurre ciò che sappiamo sullo sviluppo e sulle prime interazioni genitore-bambino in un’app affidabile che sostenga la genitorialità e nutra il “parentoma”?',
    },
    synopsis: {
      en: 'We co-design, develop, deploy and test an app for Android and Apple featuring a range of functions: from monitoring development together with parents to tailored remote support through chat and video tools.',
      it: 'Co-progettiamo, sviluppiamo, distribuiamo e testiamo un’app per Android e Apple con diverse funzioni: dal monitoraggio dello sviluppo insieme ai genitori al supporto personalizzato a distanza tramite chat e video.',
    },
    budget: 60000, funding: 'Liberal contributions by Fondazione Banca del Monte di Lombardia and Welcomed',
  },
  {
    slug: 'hippos', acronym: 'HIPPOS', start: 2025, end: 2026, lead: 'alessandra-raspanti', area: 'together',
    title: 'Hidden Insights into Pretend Play: an Observational Study',
    question: {
      en: 'How do caregivers contribute to the emergence of symbolic play through behavioral and autonomic co-regulation?',
      it: 'In che modo i genitori contribuiscono alla comparsa del gioco simbolico attraverso la co-regolazione comportamentale e autonomica?',
    },
    synopsis: {
      en: 'By exploring the behavioral and autonomic correlates of parental sensitivity and mind-mindedness, the project studies the emergence of symbolic play in preschool children.',
      it: 'Esplorando i correlati comportamentali e autonomici della sensibilità genitoriale e della mind-mindedness, il progetto studia la comparsa del gioco simbolico nei bambini in età prescolare.',
    },
  },
  {
    slug: 'sea-urchin', acronym: 'SEA-URCHIN', start: 2025, end: 2026, lead: 'alessandra-provera', area: 'stress',
    title: 'Scanning the Environmental Acoustics to Unveil Roots of Communication in Human Interactions with Newborns',
    question: {
      en: 'What role do acoustic elements play in shaping infant relational meaning-making? How do acoustic inputs from the physical and social environment contribute to the emotional and cognitive development of infants with typical and less typical developmental conditions?',
      it: 'Che ruolo hanno gli elementi acustici nei processi relazionali di costruzione di significato del bambino? In che modo gli stimoli acustici dell’ambiente fisico e sociale contribuiscono allo sviluppo emotivo e cognitivo dei bambini con sviluppo tipico e atipico?',
    },
    synopsis: {
      en: 'We explore features of the acoustic environment that surrounds infants in their first and second year, and how they relate to emotional and cognitive development – including stress regulation, socio-cognitive precursors and language outcomes.',
      it: 'Esploriamo le caratteristiche dell’ambiente acustico che circonda i bambini nel primo e secondo anno di vita e come si collegano allo sviluppo emotivo e cognitivo: regolazione dello stress, precursori socio-cognitivi e linguaggio.',
    },
  },
  {
    slug: 'ariel', acronym: 'ARIEL', start: 2024, end: 2027, lead: 'sarah-nazzari', area: 'together',
    title: 'Autonomic Regulation through Interactions in Early Life',
    question: {
      en: 'How do infants and caregivers co-regulate their body temperature during face-to-face exchanges? How is this physiological co-regulation affected by technoference – the caregiver’s smartphone use during the interaction?',
      it: 'Come regolano insieme la temperatura corporea bambino e genitore durante gli scambi faccia a faccia? Come cambia questa co-regolazione fisiologica con la “tecnoferenza”, cioè l’uso dello smartphone da parte del genitore durante l’interazione?',
    },
    synopsis: {
      en: 'Using plug-in thermal cameras we record mother-infant interactions with and without technoference, obtaining synchronous layers of behavioral and physiological co-regulation, and explore how smartphone use affects these dyadic regulatory processes.',
      it: 'Con termocamere registriamo interazioni madre-bambino con e senza tecnoferenza, ottenendo livelli sincronizzati di co-regolazione comportamentale e fisiologica, ed esploriamo come l’uso dello smartphone influenzi questi processi di regolazione diadica.',
    },
  },
  {
    slug: '2-brained', acronym: '2-BRAINED', start: 2023, end: 2027, lead: 'livio-provenzi', area: 'together',
    title: '2-Brain Regulation to Achieve Improved Neuroprotection during Early Development',
    question: {
      en: 'How do parents and infants synchronize their brains? What happens to brain-to-brain synchrony when developmental risk conditions (e.g. preterm birth) are present? Can an early parenting intervention protect synchrony in at-risk conditions?',
      it: 'Come si sincronizzano i cervelli di genitori e bambini? Cosa succede alla sincronia cervello-cervello in presenza di condizioni di rischio (ad esempio la nascita pretermine)? Un intervento precoce sulla genitorialità può proteggerla?',
    },
    synopsis: {
      en: 'This study integrates video-feedback intervention and EEG hyperscanning to investigate how the brains of parents and infants couple and resonate during face-to-face interactions in full-term and preterm infants.',
      it: 'Lo studio integra l’intervento di video-feedback e l’hyperscanning EEG per indagare come i cervelli di genitori e bambini si accoppiano e risuonano durante le interazioni faccia a faccia, in bambini nati a termine e pretermine.',
    },
    budget: 450000, funding: 'Ricerca Finalizzata Giovani Ricercatori 2021, Italian Ministry of Health',
  },
  {
    slug: 'sphere', acronym: 'SPHERE', start: 2021, end: 2025, lead: 'serena-grumi', area: 'translation',
    title: 'Supporting Parenting at Home: Empowering Rehabilitation Engagement',
    // Sul sito attuale il testo di SPHERE è una copia di 2-BRAINED: non lo riportiamo.
    question: {
      en: 'Description coming soon – the lab will provide the research question for this project.',
      it: 'Descrizione in arrivo: il lab fornirà la domanda di ricerca di questo progetto.',
    },
    synopsis: {
      en: 'SPHERE focuses on supporting parents at home and empowering their engagement in their child’s rehabilitation. A full synopsis will be added by the lab.',
      it: 'SPHERE si occupa di sostenere i genitori a casa e di rafforzare il loro coinvolgimento nella riabilitazione del bambino. La sintesi completa sarà aggiunta dal lab.',
    },
    toVerify: true,
  },
];

export const NOW_YEAR = 2026;
export const isActive = (p: Project) => p.end >= NOW_YEAR && p.start <= NOW_YEAR + 1;
