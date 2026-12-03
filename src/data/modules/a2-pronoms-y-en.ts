import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A2_Y_EN = buildStandaloneModule({
  id: 'a2-pronoms-y-en',
  slug: 'pronoms-y-et-en',
  title: 'Les pronoms Y et EN',
  subtitle: 'Remplacer un lieu / « à + chose » (y) ou une quantité / « de » (en)',
  level: 'A2',
  levelTag: 'A2 · LIVE',
  category: 'Grammaire & Pronoms',
  duration: '25 min',
  objective:
    'Utiliser « y » pour les lieux et « en » pour les quantités (du, un, deux, beaucoup de) sans répéter le nom.',
  skill: 'cod-pronouns',
  concept: {
    badge: 'Pronoms A2',
    title: 'Y = lieu / « à + chose »  ·  EN = quantité / « de + chose »',
    summary:
      'Ces deux petits pronoms se placent exactement comme COD/COI (juste devant le verbe) et rendent votre français immédiatement naturel !',
    formula: 'à Paris → j’y vais   |   du café / trois billets → j’en prends / j’en ai trois',
    bullets: [
      'Y remplace un lieu (à Lyon, en France, chez Paul, dans le parc) OU « à + chose » (Je pense à mon voyage → J’y pense).',
      'EN remplace un partitif (du, de la, des), un nombre (un, deux, trois) ou « de + chose » (Je parle de ce film → J’en parle).',
      'Avec un nombre ou une quantité précise, gardez le nombre à la fin : « J’en ai deux. »',
    ],
    tip: 'Pour une PERSONNE après « à », on utilise COI (lui/leur), PAS « y » ! (« à Paul » → lui ; « à Paris » → y).',
    audioText:
      "Tu vas souvent à Nantes ? — Oui, j'y vais chaque été. Et tu prends des photos ? — Oui, j'en prends beaucoup !",
  },
  choices: [
    {
      prompt: '« Tu vas en Bretagne cet été ? — Oui, j’___ vais en juillet ! »',
      options: ['en', 'y', 'le', 'lui'],
      correctIndex: 1,
      explanation: '« en Bretagne » est un lieu → on le remplace par « y » (« j’y vais »).',
    },
    {
      prompt: '« Tu bois du café le matin ? — Oui, j’___ bois deux tasses. »',
      options: ['y', 'le', 'en', 'les'],
      correctIndex: 2,
      explanation: 'Quantité / partitif « du café » → on utilise « en » (« j’en bois deux tasses »).',
    },
    {
      prompt: '« Tu as des guides touristiques ? — Oui, j’___ ai trois. »',
      options: ['y', 'en', 'les', 'leur'],
      correctIndex: 1,
      explanation: 'Avec « des » ou un nombre, on remplace par « en » et on répète le nombre à la fin.',
    },
    {
      prompt: '« Tu penses à tes prochaines vacances ? — Oui, j’___ pense souvent ! »',
      options: ['en', 'leur', 'y', 'les'],
      correctIndex: 2,
      explanation: '« penser à + chose » (tes vacances) → « y » (« j’y pense »).',
    },
  ],
  typed: [
    {
      prompt: 'Répondez avec « y » :',
      context: 'Tu habites à Marseille ? → Oui, j’... depuis trois ans.',
      placeholder: "j'y habite",
      accepted: ["j'y habite", "oui, j'y habite", "oui j'y habite", "j'y habite depuis trois ans"],
      modelAnswer: "j'y habite",
      explanation: '« à Marseille » (lieu) → « y » devant « habite ».',
    },
    {
      prompt: 'Répondez avec « en » :',
      context: 'Tu manges du fromage ? → Oui, j’...',
      placeholder: "j'en mange",
      accepted: ["j'en mange", "oui, j'en mange", "oui j'en mange"],
      modelAnswer: "j'en mange",
      explanation: 'Partitif « du fromage » → « j’en mange ».',
    },
    {
      prompt: 'Répondez à la négation avec « en » :',
      context: 'Tu as une voiture ? → Non, je n’... pas.',
      placeholder: "je n'en ai pas",
      accepted: ["je n'en ai pas", "non, je n'en ai pas", "non je n'en ai pas"],
      modelAnswer: "je n'en ai pas",
      explanation: '« une voiture » à la négation → « je n’en ai pas ».',
    },
    {
      prompt: 'Répondez avec « en » + le nombre :',
      context: 'Tu as combien de valises ? (2) → J’... deux.',
      placeholder: "j'en ai deux",
      accepted: ["j'en ai deux", "en ai"],
      modelAnswer: "j'en ai deux",
      explanation: 'On utilise « en » et on garde le nombre « deux » à la fin.',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la phrase entendue :',
      transcript: "Oui, j'y vais tous les étés.",
      accepted: ["oui, j'y vais tous les étés", "oui j'y vais tous les étés"],
      explanation: 'Pronom « y » pour remplacer un lieu.',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la phrase entendue :',
      transcript: "J'en prends deux pour le voyage.",
      accepted: ["j'en prends deux pour le voyage"],
      explanation: 'Pronom « en » + quantité « deux » en fin de proposition.',
    },
    {
      prompt: 'Écoute aveugle #3 — Attention à la négation !',
      transcript: "Non, je n'en bois jamais.",
      accepted: ["non, je n'en bois jamais", "non je n'en bois jamais"],
      explanation: 'Négation « ne … jamais » autour de « en bois ».',
    },
  ],
  simulator: [
    {
      questionText: 'Tu vas souvent à Paris pour le travail ?',
      modelAudioText: "Oui, j'y vais une fois par mois. Ou : Non, je n'y vais pas souvent.",
      modelAnswers: ["Oui, j'y vais souvent.", "Non, je n'y vais pas souvent."],
      requiredKeyword: 'y',
      verbHint: 'j’y vais / je n’y vais pas',
      explanation: 'Remplacez « à Paris » par « y ».',
    },
    {
      questionText: 'Tu prends du sucre dans ton café ?',
      modelAudioText: "Non, je n'en prends pas. Ou : Oui, j'en prends un peu.",
      modelAnswers: ["Oui, j'en prends un peu.", "Non, je n'en prends pas."],
      requiredKeyword: 'en',
      verbHint: 'j’en prends / je n’en prends pas',
      explanation: 'Remplacez « du sucre » par « en ».',
    },
    {
      questionText: 'Tu as des amis en France ?',
      modelAudioText: "Oui, j'en ai plusieurs !",
      modelAnswers: ["Oui, j'en ai deux.", "Oui, j'en ai beaucoup.", "Non, je n'en ai pas encore."],
      requiredKeyword: 'en',
      verbHint: 'j’en ai + quantité',
      explanation: 'Remplacez « des amis » par « en ».',
    },
  ],
});
