import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_B1_RELATIFS = buildStandaloneModule({
  id: 'b1-pronoms-relatifs',
  slug: 'pronoms-relatifs-qui-que-ou-dont',
  title: 'Pronoms relatifs : qui, que, où, dont',
  subtitle: 'Relier vos idées avec fluidité sans hacher vos phrases (niveau B1)',
  level: 'B1',
  levelTag: 'B1 · LIVE',
  category: 'Grammaire & Pronoms',
  duration: '30 min',
  objective:
    'Choisir instantanément entre qui (sujet), que (COD), où (lieu/moment) et dont (« de ») pour construire des phrases riches.',
  skill: 'cod-pronouns',
  concept: {
    badge: 'Relatifs B1',
    title: 'Regardez juste APRÈS le trou pour choisir le bon relatif !',
    summary:
      'Le secret B1 : observez ce qui suit immédiatement le pronom relatif (verbe ? sujet ? expression avec « de » ?).',
    formula: 'QUI + verbe  |  QUE + sujet  |  OÙ = lieu/temps  |  DONT = verbe/expression avec « de »',
    bullets: [
      'QUI (sujet, suivi d’un verbe) : C’est une ville qui attire beaucoup de visiteurs.',
      'QUE / QU’ (COD, suivi d’un sujet) : C’est l’application que j’utilise.',
      'OÙ (lieu ou moment) : La région où nous sommes allés / Le jour où je suis parti.',
      'DONT (remplace « de » : parler de, avoir besoin de, rêver de) : Le livre dont je t’ai parlé.',
    ],
    tip: '« qui » ne s’élide JAMAIS (« qui arrive »), mais « que » devient « qu’ » devant une voyelle (« qu’elle aime »).',
    audioText:
      "C'est le guide dont je t'ai parlé hier, qui présente des villages où les touristes ne vont jamais et que j'adore.",
  },
  choices: [
    {
      prompt: '« Voici le billet ___ j’ai réservé sur Internet. » (suivi du sujet « je »)',
      options: ['qui', 'que', 'dont', 'où'],
      correctIndex: 1,
      explanation: '« j’ai réservé le billet » → le billet est COD, suivi du sujet « je » → « que ».',
    },
    {
      prompt: '« C’est un hôtel ___ se trouve au bord de la mer. » (suivi du verbe « se trouve »)',
      options: ['que', 'dont', 'qui', 'où'],
      correctIndex: 2,
      explanation: 'Le pronom est sujet du verbe « se trouve » → « qui ».',
    },
    {
      prompt: '« C’est l’application ___ j’ai besoin pour mon circuit. » (avoir besoin DE)',
      options: ['que', 'qui', 'où', 'dont'],
      correctIndex: 3,
      explanation: '« avoir besoin de » contient « de » → on utilise obligatoirement « dont ».',
    },
    {
      prompt: '« C’est le village ___ j’ai passé mon enfance. » (lieu)',
      options: ['dont', 'qui', 'que', 'où'],
      correctIndex: 3,
      explanation: 'Remplace un complément de lieu (« dans ce village ») → « où ».',
    },
  ],
  typed: [
    {
      prompt: 'Complétez avec qui, que, qu’, où ou dont :',
      context: 'C’est le film ___ tout le monde parle ! (parler de)',
      placeholder: 'dont',
      accepted: ['dont', "c'est le film dont tout le monde parle"],
      modelAnswer: 'dont',
      explanation: '« parler de » → pronom relatif « dont ».',
    },
    {
      prompt: 'Complétez avec qui, que, qu’, où ou dont :',
      context: 'Avignon est une ville ___ propose un festival célèbre.',
      placeholder: 'qui',
      accepted: ['qui'],
      modelAnswer: 'qui',
      explanation: 'Suivi directement du verbe « propose » → sujet « qui ».',
    },
    {
      prompt: 'Complétez avec l’élision si nécessaire :',
      context: 'Voici les photos ___ elle a prises en Provence.',
      placeholder: "qu'",
      accepted: ["qu'", "qu'elle"],
      modelAnswer: "qu'",
      explanation: 'COD suivi du sujet « elle » (voyelle) → « qu’ ».',
    },
    {
      prompt: 'Complétez pour indiquer un moment :',
      context: 'Je me souviens du jour ___ nous sommes arrivés à Brest.',
      placeholder: 'où',
      accepted: ['où'],
      modelAnswer: 'où',
      explanation: 'Pour un moment précis (« le jour », « l’année »), on utilise « où ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Repérez le pronom relatif « dont » :',
      transcript: "C'est le livre dont j'ai besoin.",
      accepted: ["c'est le livre dont j'ai besoin"],
      explanation: '« avoir besoin de » → « dont ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Repérez « où » (lieu) :',
      transcript: "C'est la région où nous allons cet été.",
      accepted: ["c'est la région où nous allons cet été"],
      explanation: 'Lieu → « où » (avec accent grave sur le ù !).',
    },
    {
      prompt: 'Écoute aveugle #3 — « qui » vs « que » :',
      transcript: "J'aime les villes qui ont une histoire riche.",
      accepted: ["j'aime les villes qui ont une histoire riche"],
      explanation: 'Sujet du verbe « ont » → « qui » (jamais d’élision).',
    },
  ],
  simulator: [
    {
      questionText: 'Parle-moi d’une ville que tu aimes beaucoup !',
      modelAudioText: "J'adore Lyon : c'est une ville qui est dynamique et où on mange très bien.",
      modelAnswers: ["C'est une ville qui est très belle.", "C'est une ville où il fait bon vivre."],
      requiredKeyword: 'qui',
      verbHint: 'c’est une ville qui... / où...',
      explanation: 'Reliez vos idées avec « qui », « que » ou « où ».',
    },
    {
      questionText: 'Quel est l’objet dont tu as toujours besoin en voyage ?',
      modelAudioText: "L'objet dont j'ai toujours besoin, c'est mon téléphone pour les cartes !",
      modelAnswers: ["L'objet dont j'ai besoin, c'est mon passeport.", "C'est mon sac dont j'ai besoin."],
      requiredKeyword: 'dont',
      verbHint: 'dont j’ai besoin',
      explanation: 'Réutilisez la structure B1 « dont j’ai besoin ».',
    },
    {
      questionText: 'Tu te souviens d’un voyage que tu as particulièrement aimé ?',
      modelAudioText: "Oui, c'est un voyage que j'ai fait en Bretagne et dont je garde un super souvenir.",
      modelAnswers: ["C'est un voyage que j'ai fait l'été dernier.", "C'est un pays que j'ai adoré."],
      requiredKeyword: 'que',
      verbHint: 'un voyage que j’ai fait...',
      explanation: 'Utilisez « que » (COD) suivi d’un sujet.',
    },
  ],
});
