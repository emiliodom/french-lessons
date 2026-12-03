import type { CefrLevel } from './curriculumCatalog';

export interface ShadowingLine {
  id: string;
  audioUrl: string;
  voice: 'Thomas' | 'Amélie';
  rate: number;
  fr: string;
  en: string;
  grammarNote: string;
}

export interface ShadowingStory {
  id: string;
  level: CefrLevel;
  title: string;
  subtitle: string;
  focus: string;
  lines: ShadowingLine[];
}

export const SHADOWING_STORIES: ShadowingStory[] = [
  {
    id: 'story-a1',
    level: 'A1',
    title: 'Un matin à Lyon',
    subtitle: 'Comprehensible Input (i+1) — Articles, présent, café & transports',
    focus: 'Partitifs (du/de la), futur proche, transports (à pied / en métro)',
    lines: [
      {
        id: 'sh-a1-1',
        audioUrl: '/audio/shadowing/sh-a1-1.mp3',
        voice: 'Amélie',
        rate: 150,
        fr: "Le samedi matin, j'aime le calme : je vais au café à pied et je prends du pain avec de la confiture.",
        en: 'On Saturday morning, I love the quiet: I walk to the café and have bread with jam.',
        grammarNote: '« le calme » (goût) · « à pied » (sans -s) · « du pain / de la confiture » (partitifs)',
      },
      {
        id: 'sh-a1-2',
        audioUrl: '/audio/shadowing/sh-a1-2.mp3',
        voice: 'Amélie',
        rate: 150,
        fr: "Je ne bois pas de sucre dans mon café, mais je voudrais une carafe d'eau, s'il vous plaît.",
        en: 'I do not take sugar in my coffee, and I would like a carafe of water, please.',
        grammarNote: '« pas de sucre » (négation = de) · « Je voudrais… s’il vous plaît » (politesse)',
      },
      {
        id: 'sh-a1-3',
        audioUrl: '/audio/shadowing/sh-a1-3.mp3',
        voice: 'Amélie',
        rate: 150,
        fr: "Je viens de finir mon petit-déjeuner, alors je vais prendre le métro pour aller au musée.",
        en: 'I just finished my breakfast, so I am going to take the metro to go to the museum.',
        grammarNote: '« je viens de finir » (passé récent) · « je vais prendre » (futur proche)',
      },
    ],
  },
  {
    id: 'story-a2',
    level: 'A2',
    title: 'Week-end improvisé en Provence',
    subtitle: 'Comprehensible Input (i+1) — COD/COI, Y/EN & Passé composé / Imparfait',
    focus: 'Pronoms COD/COI (la, lui, leur), Y/EN, décor (imparfait) vs action (PC)',
    lines: [
      {
        id: 'sh-a2-1',
        audioUrl: '/audio/shadowing/sh-a2-1.mp3',
        voice: 'Thomas',
        rate: 158,
        fr: "Samedi dernier, il faisait très beau quand nous sommes arrivés à Aix-en-Provence.",
        en: 'Last Saturday, the weather was lovely when we arrived in Aix-en-Provence.',
        grammarNote: '« il faisait beau » (imparfait décor) · « nous sommes arrivés » (PC avec être)',
      },
      {
        id: 'sh-a2-2',
        audioUrl: '/audio/shadowing/sh-a2-2.mp3',
        voice: 'Thomas',
        rate: 158,
        fr: "J'ai téléphoné à mon amie Claire : je lui ai demandé des conseils et elle m'a recommandé une chambre d'hôtes.",
        en: 'I called my friend Claire: I asked her for advice and she recommended a B&B to me.',
        grammarNote: '« je lui ai demandé » (COI singulier) · « elle m’a recommandé » (COI me)',
      },
      {
        id: 'sh-a2-3',
        audioUrl: '/audio/shadowing/sh-a2-3.mp3',
        voice: 'Thomas',
        rate: 158,
        fr: "La région est magnifique : nous y retournerons bientôt et nous en garderons un souvenir inoubliable !",
        en: 'The region is magnificent: we will go back there soon and keep an unforgettable memory of it!',
        grammarNote: '« y » (lieu : la région) · « en » (de + ce voyage)',
      },
    ],
  },
  {
    id: 'story-b1',
    level: 'B1',
    title: 'Voyager autrement : le choix du train',
    subtitle: 'Comprehensible Input (i+1) — Relatifs, Subjonctif, Connecteurs & Hypothèses',
    focus: 'qui/que/dont, il faut que + subjonctif, certes… pourtant, si + imparfait',
    lines: [
      {
        id: 'sh-b1-1',
        audioUrl: '/audio/shadowing/sh-b1-1.mp3',
        voice: 'Amélie',
        rate: 162,
        fr: "À mon avis, le train est le transport dont nous avons le plus besoin aujourd'hui, même s'il coûte parfois plus cher.",
        en: 'In my opinion, the train is the transport we need most today, even if it sometimes costs more.',
        grammarNote: '« À mon avis » (opinion) · « dont nous avons besoin » (relatif dont = avoir besoin de)',
      },
      {
        id: 'sh-b1-2',
        audioUrl: '/audio/shadowing/sh-b1-2.mp3',
        voice: 'Amélie',
        rate: 162,
        fr: "Certes, l'avion est plus rapide, pourtant il faut que nous fassions des choix plus responsables pour le climat.",
        en: 'Admittedly, flying is faster; however, we must make more responsible choices for the climate.',
        grammarNote: '« Certes…, pourtant… » (nuance B1) · « il faut que nous fassions » (subjonctif de faire)',
      },
      {
        id: 'sh-b1-3',
        audioUrl: '/audio/shadowing/sh-b1-3.mp3',
        voice: 'Amélie',
        rate: 162,
        fr: "Si j'avais un mois entier de vacances, je traverserais toute l'Europe en train et je te l'expliquerais dans mon carnet !",
        en: 'If I had a whole month of vacation, I would cross all of Europe by train and explain it to you in my journal!',
        grammarNote: '« Si j’avais… je traverserais » (si + imparfait → cond.) · « je te l’expliquerais » (double pronom)',
      },
    ],
  },
];
