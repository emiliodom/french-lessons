import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A2_COMPARER = buildStandaloneModule({
  id: 'a2-comparer-justifier',
  slug: 'comparer-et-justifier',
  title: 'Comparer & justifier un choix',
  subtitle: 'plus… que · moins… que · aussi… que · meilleur · parce que / grâce à',
  level: 'A2',
  levelTag: 'A2 · LIVE',
  category: 'Communication & Débats',
  duration: '25 min',
  objective:
    'Comparer deux options (transports, villes, hôtels) sans erreur et justifier clairement votre préférence.',
  skill: 'production',
  concept: {
    badge: 'Comparaison A2',
    title: 'Comparer (plus / moins / aussi… que) + Justifier (parce que)',
    summary:
      'Pour expliquer pourquoi vous préférez un voyage ou un transport, combinez un comparatif et une cause.',
    formula: 'plus / moins / aussi + adjectif + que  |  bon → meilleur(e)  |  bien → mieux',
    bullets: [
      'Supériorité : Le train est plus rapide que le bus.',
      'Infériorité : Le covoiturage est moins cher que le train.',
      'Irréguliers : JAMAIS « plus bon » → dites « meilleur(e) » ! JAMAIS « plus bien » → dites « mieux » !',
    ],
    tip: 'Cause positive = « grâce à » + nom ; cause négative = « à cause de » + nom ; phrase entière = « parce que ».',
    audioText:
      "Le covoiturage est moins cher que le train, mais je préfère le train parce qu'il est plus rapide et plus confortable.",
  },
  choices: [
    {
      prompt: '« Ce restaurant est ___ (bon, comparatif) que l’autre ! »',
      options: ['plus bon', 'meilleur', 'mieux', 'moins bon que'],
      correctIndex: 1,
      explanation: '« plus bon » n’existe pas en français → on dit toujours « meilleur(e) ».',
    },
    {
      prompt: '« Le vélo est ___ polluant que la voiture. »',
      options: ['plus', 'moins', 'meilleur', 'aussi'],
      correctIndex: 1,
      explanation: 'Infériorité logique : le vélo pollue moins → « moins polluant que ».',
    },
    {
      prompt: '« Nous avons réussi notre voyage ___ ton guide ! » (cause positive + nom)',
      options: ['à cause de', 'grâce à', 'parce que', 'que'],
      correctIndex: 1,
      explanation: 'Pour une cause positive suivie d’un nom, on utilise « grâce à ».',
    },
    {
      prompt: '« Il parle français ___ que l’année dernière. » (adverbe « bien »)',
      options: ['meilleur', 'plus bien', 'mieux', 'plus bon'],
      correctIndex: 2,
      explanation: 'Le comparatif de l’adverbe « bien » est « mieux ».',
    },
  ],
  typed: [
    {
      prompt: 'Complétez le comparatif irrégulier :',
      context: 'La gastronomie ici est ___ (bon, fém.) que là-bas.',
      placeholder: 'meilleure',
      accepted: ['meilleure', 'est meilleure'],
      modelAnswer: 'meilleure',
      explanation: '« la gastronomie » est féminin → « meilleure » avec un -e !',
    },
    {
      prompt: 'Complétez avec « plus … que » :',
      context: 'L’avion est ___ rapide ___ le train.',
      placeholder: 'plus ... que',
      accepted: ['plus rapide que', 'plus / que', 'plus que'],
      modelAnswer: 'plus rapide que',
      explanation: 'Structure complète : « plus + adjectif + que ».',
    },
    {
      prompt: 'Justifiez avec « parce que / parce qu’ » :',
      context: 'J’aime cette ville ___ elle est très vivante.',
      placeholder: "parce qu'",
      accepted: ["parce qu'", "parce qu'elle", "parce qu'elle est très vivante"],
      modelAnswer: "parce qu'",
      explanation: 'Devant « elle », « parce que » s’élide en « parce qu’ ».',
    },
    {
      prompt: 'Complétez la cause négative :',
      context: 'Nous sommes en retard ___ des embouteillages.',
      placeholder: 'à cause',
      accepted: ['à cause', 'à cause des embouteillages'],
      modelAnswer: 'à cause',
      explanation: 'Cause négative + nom → « à cause de / des ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la comparaison entendue :',
      transcript: 'Le train est plus rapide que le bus.',
      accepted: ['le train est plus rapide que le bus'],
      explanation: 'Comparatif de supériorité : « plus … que ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Attention au comparatif irrégulier :',
      transcript: 'Cet hôtel est meilleur et moins cher.',
      accepted: ['cet hôtel est meilleur et moins cher'],
      explanation: '« meilleur » (jamais « plus bon ») + « moins cher ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Justification :',
      transcript: "Je choisis le vélo parce que c'est écologique.",
      accepted: ["je choisis le vélo parce que c'est écologique"],
      explanation: 'Justification introduite par « parce que ».',
    },
  ],
  simulator: [
    {
      questionText: 'Tu préfères voyager en train ou en bus ? Pourquoi ?',
      modelAudioText: "Je préfère le train parce qu'il est plus rapide et plus confortable que le bus.",
      modelAnswers: ["Je préfère le train parce qu'il est plus rapide.", "Je préfère le bus parce qu'il est moins cher."],
      requiredKeyword: 'parce',
      verbHint: 'parce que / plus... que / moins... que',
      explanation: 'Donnez votre choix + un comparatif + « parce que ».',
    },
    {
      questionText: 'Pour toi, dormir à l’hôtel ou chez l’habitant, qu’est-ce qui est mieux ?',
      modelAudioText: "Dormir chez l'habitant est mieux parce qu'on rencontre des gens sympas.",
      modelAnswers: ["Chez l'habitant, c'est mieux parce que c'est moins cher.", "L'hôtel est plus confortable."],
      requiredKeyword: 'plus',
      verbHint: 'c’est mieux / plus... / moins...',
      explanation: 'Utilisez « mieux », « plus… » ou « moins… » pour comparer.',
    },
    {
      questionText: 'La vie dans une grande ville est-elle plus stressante que dans un village ?',
      modelAudioText: "Oui, c'est plus stressant à cause de la pollution et des embouteillages.",
      modelAnswers: ["Oui, c'est plus stressant.", "Non, c'est aussi agréable."],
      requiredKeyword: 'plus',
      verbHint: 'plus / moins / aussi... que',
      explanation: 'Structurez votre opinion avec un comparatif clair.',
    },
  ],
});
