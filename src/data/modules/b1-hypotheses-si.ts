import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_B1_HYPOTHESES = buildStandaloneModule({
  id: 'b1-hypotheses-si',
  slug: 'hypotheses-avec-si',
  title: 'Les hypothèses avec SI',
  subtitle: 'Si + présent → futur · Si + imparfait → conditionnel présent (niveau B1)',
  level: 'B1',
  levelTag: 'B1 · LIVE',
  category: 'Communication & Débats',
  duration: '25 min',
  objective:
    'Formuler des conditions réelles et des scénarios imaginaires sans jamais mettre le futur ou le conditionnel juste après « si ».',
  skill: 'word-order',
  concept: {
    badge: 'Hypothèses B1',
    title: 'La règle absolue : « Les SI n’aiment pas les -RAIS ! »',
    summary:
      'En français, on ne met JAMAIS de futur ni de conditionnel immédiatement après « si ». Choisissez entre présent (probable) ou imparfait (imaginaire).',
    formula: 'Probable : Si + présent → futur / impératif  |  Imaginaire : Si + imparfait → conditionnel présent',
    bullets: [
      'Condition réelle : Si tu réserves aujourd’hui, tu paieras moins cher.',
      'Condition imaginaire : Si j’avais un vélo, je visiterais toute la Provence.',
      'Élision uniquement devant « il / ils » : S’il fait beau, S’ils viennent (mais « Si elle vient » !).',
    ],
    tip: 'Astuce mnémotechnique célèbre des profs français : « Les SI n’aiment pas les RAI(S) ! » (jamais « si j’aurais » → toujours « si j’avais »).',
    audioText:
      "S'il fait beau demain, nous irons à la plage. Et si nous avions un mois entier, nous ferions le tour de France !",
  },
  choices: [
    {
      prompt: '« Si j’___ (avoir) plus de temps, je partirais en Bretagne. » (imaginaire)',
      options: ['aurais', 'avais', 'aurai', 'ai'],
      correctIndex: 1,
      explanation: 'Jamais de conditionnel après « si » ! Imaginaire → Si + imparfait (« si j’avais »).',
    },
    {
      prompt: '« S’il pleut demain, nous ___ (aller) au musée. » (probable)',
      options: ['allions', 'irons', 'irions', 'sommes allés'],
      correctIndex: 1,
      explanation: 'Si + présent (« il pleut ») → futur simple (« nous irons »).',
    },
    {
      prompt: '« Si nous ___ (être) en vacances, nous dormirions jusqu’à midi ! »',
      options: ['serions', 'étions', 'serons', 'sommes'],
      correctIndex: 1,
      explanation: 'Imaginaire (suivi du conditionnel « dormirions ») → Si + imparfait (« si nous étions »).',
    },
    {
      prompt: 'Quelle élision est CORRECTE ?',
      options: ["S'elle vient", "S'il vient", "S'on vient"],
      correctIndex: 1,
      explanation: '« si » s’élide UNIQUEMENT devant « il » et « ils » → « S’il vient » (jamais « s’elle »).',
    },
  ],
  typed: [
    {
      prompt: 'Complétez l’hypothèse imaginaire (Si + imparfait) :',
      context: 'Si je ___ (pouvoir), je voyagerais toute l’année !',
      placeholder: 'pouvais',
      accepted: ['pouvais', 'si je pouvais'],
      modelAnswer: 'pouvais',
      explanation: 'Si + imparfait de « pouvoir » → « si je pouvais ».',
    },
    {
      prompt: 'Complétez la conséquence probable (futur simple) :',
      context: 'Si tu prends le covoiturage, tu ___ (économiser) de l’argent.',
      placeholder: 'économiseras',
      accepted: ['économiseras', 'tu économiseras'],
      modelAnswer: 'économiseras',
      explanation: 'Si + présent → futur simple « tu économiseras ».',
    },
    {
      prompt: 'Complétez la conséquence imaginaire (conditionnel présent) :',
      context: 'Si nous habitions à Avignon, nous ___ (visiter) la région chaque week-end.',
      placeholder: 'visiterions',
      accepted: ['visiterions', 'nous visiterions'],
      modelAnswer: 'visiterions',
      explanation: 'Si + imparfait → conditionnel présent « nous visiterions ».',
    },
    {
      prompt: 'Corrigez l’erreur classique (« si j’aurais ») :',
      context: 'Si j’___ (avoir) une voiture, je t’emmènerais.',
      placeholder: 'avais',
      accepted: ['avais', "si j'avais"],
      modelAnswer: 'avais',
      explanation: 'Toujours « si j’avais » (imparfait), jamais « si j’aurais » !',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Hypothèse probable :',
      transcript: 'Si tu réserves tôt, tu paieras moins cher.',
      accepted: ['si tu réserves tôt, tu paieras moins cher', 'si tu réserves tôt tu paieras moins cher'],
      explanation: 'Si + présent (« réserves ») → futur simple (« paieras »).',
    },
    {
      prompt: 'Écoute aveugle #2 — Hypothèse imaginaire :',
      transcript: "Si j'avais un vélo, je visiterais la région.",
      accepted: ["si j'avais un vélo, je visiterais la région", "si j'avais un vélo je visiterais la région"],
      explanation: 'Si + imparfait (« avais ») → conditionnel (« visiterais »).',
    },
    {
      prompt: 'Écoute aveugle #3 — Attention à l’élision « s’il » :',
      transcript: "S'il fait beau, nous mangerons dehors.",
      accepted: ["s'il fait beau, nous mangerons dehors", "s'il fait beau nous mangerons dehors"],
      explanation: '« S’il » + présent → futur simple (« mangerons »).',
    },
  ],
  simulator: [
    {
      questionText: 'Que ferais-tu si tu gagnais un billet d’avion gratuit demain ?',
      modelAudioText: "Si je gagnais un billet gratuit, je partirais tout de suite au Japon !",
      modelAnswers: ['Si je gagnais un billet, je partirais en France.', 'Je visiterais le Canada !'],
      requiredKeyword: 'rais',
      verbHint: 'Si je gagnais..., je partirais / j’irais...',
      explanation: 'Répondez avec le conditionnel présent (scénario imaginaire).',
    },
    {
      questionText: 'Qu’est-ce que tu feras ce week-end s’il fait très beau ?',
      modelAudioText: "S'il fait beau, j'irai me promener au parc ou à vélo.",
      modelAnswers: ["S'il fait beau, j'irai au parc.", 'Je ferai une randonnée !'],
      requiredKeyword: 'rai',
      verbHint: 'S’il fait beau, j’irai / je ferai...',
      explanation: 'Condition probable (Si + présent) → répondez au futur simple.',
    },
    {
      questionText: 'Si tu avais une semaine libre en France, quelle région choisirais-tu ?',
      modelAudioText: "Si j'avais une semaine libre, je choisirais la Provence ou la Bretagne.",
      modelAnswers: ['Je choisirais la Provence.', "Si j'avais une semaine, j'irais en Bretagne."],
      requiredKeyword: 'choisirais',
      verbHint: 'je choisirais / j’irais...',
      explanation: 'Hypothèse imaginaire → conditionnel présent.',
    },
  ],
});
