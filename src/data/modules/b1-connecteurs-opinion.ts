import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_B1_CONNECTEURS = buildStandaloneModule({
  id: 'b1-connecteurs-opinion',
  slug: 'connecteurs-logiques-et-opinion',
  title: 'Connecteurs logiques & opinion',
  subtitle: 'En effet · pourtant · malgré · donc · certes… mais · à mon avis',
  level: 'B1',
  levelTag: 'B1 · LIVE',
  category: 'Communication & Débats',
  duration: '25 min',
  objective:
    'Structurer un argumentaire oral ou écrit de niveau B1 avec des transitions variées (cause, conséquence, opposition, nuance).',
  skill: 'production',
  concept: {
    badge: 'Argumentation B1',
    title: 'Passez de « et / mais / parce que » aux connecteurs B1 !',
    summary:
      'Pour briller à l’oral et à l’écrit B1, organisez vos idées avec des connecteurs précis qui montrent la logique de votre pensée.',
    formula: 'Opposition : pourtant, cependant, malgré (+ nom)  |  Conséquence : donc, par conséquent  |  Nuance : certes…, mais…',
    bullets: [
      'Introduire son opinion : À mon avis, selon moi, je suis convaincu(e) que…',
      'Cause : puisque (cause connue), comme (en début de phrase), en effet (explication).',
      'Opposition : pourtant / cependant (phrase), malgré (+ NOM : malgré la pluie), bien que (+ SUBJONCTIF).',
    ],
    tip: 'Erreur fréquente à éviter : ne dites JAMAIS « malgré que » → dites « malgré + nom » ou « bien que + subjonctif » !',
    audioText:
      "À mon avis, voyager en train est idéal. Certes, c'est parfois cher, pourtant c'est plus écologique ; par conséquent, je le choisis souvent.",
  },
  choices: [
    {
      prompt: '« ___ la pluie, nous avons visité toute la ville à pied. » (suivi d’un nom)',
      options: ['Bien que', 'Malgré', 'Pourtant', 'Donc'],
      correctIndex: 1,
      explanation: 'Devant un nom (« la pluie »), on utilise « Malgré ».',
    },
    {
      prompt: '« Le train était complet ; ___, nous avons pris le covoiturage. » (conséquence)',
      options: ['pourtant', 'malgré', 'par conséquent', 'certes'],
      correctIndex: 2,
      explanation: '« par conséquent » (comme « donc ») introduit une conséquence logique.',
    },
    {
      prompt: '« ___ c’est loin, cela vaut vraiment la peine d’y aller. » (nuance : Certes…, mais…)',
      options: ['Certes,', 'Donc,', 'Malgré,', 'En effet,'],
      correctIndex: 0,
      explanation: '« Certes » permet de reconnaître un point avant de le nuancer.',
    },
    {
      prompt: '« ___ il pleuvait, nous sommes restés au musée. » (cause en début de phrase)',
      options: ['Parce que', 'Comme', 'Donc', 'Cependant'],
      correctIndex: 1,
      explanation: 'En début de phrase, on utilise toujours « Comme » (et non « Parce que ») pour la cause !',
    },
  ],
  typed: [
    {
      prompt: 'Complétez avec un connecteur d’opposition devant un nom :',
      context: '___ le prix élevé, cet hôtel est toujours complet.',
      placeholder: 'Malgré',
      accepted: ['malgré', 'malgré le prix élevé'],
      modelAnswer: 'Malgré',
      explanation: '« Malgré » + nom (« le prix élevé »).',
    },
    {
      prompt: 'Complétez avec un connecteur de conséquence :',
      context: 'Il n’y a plus de bus ce soir, ___ je rentre à pied.',
      placeholder: 'donc / alors / par conséquent',
      accepted: ['donc', 'alors', 'par conséquent'],
      modelAnswer: 'donc',
      explanation: '« donc », « alors » ou « par conséquent » introduisent la conséquence.',
    },
    {
      prompt: 'Complétez avec la cause en début de phrase :',
      context: '___ tu connais bien la région, peux-tu me conseiller ?',
      placeholder: 'Comme / Puisque',
      accepted: ['comme', 'puisque'],
      modelAnswer: 'Comme',
      explanation: '« Comme » ou « Puisque » en début de phrase expriment une cause évidente.',
    },
    {
      prompt: 'Complétez avec un connecteur d’opposition :',
      context: 'Il a réservé tôt ; ___, il n’a pas eu de réduction.',
      placeholder: 'pourtant / cependant',
      accepted: ['pourtant', 'cependant', 'toutefois'],
      modelAnswer: 'pourtant',
      explanation: '« pourtant » ou « cependant » marquent une opposition forte.',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Opposition devant nom :',
      transcript: 'Malgré la pluie, nous avons adoré le circuit.',
      accepted: ['malgré la pluie, nous avons adoré le circuit', 'malgré la pluie nous avons adoré le circuit'],
      explanation: '« Malgré » + groupe nominal.',
    },
    {
      prompt: 'Écoute aveugle #2 — Nuance + opposition :',
      transcript: "Certes c'est cher, pourtant c'est rapide.",
      accepted: ["certes c'est cher, pourtant c'est rapide", "certes, c'est cher, pourtant c'est rapide", "certes c'est cher pourtant c'est rapide"],
      explanation: 'Duo B1 : « certes …, pourtant … ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Conséquence :',
      transcript: 'Le trajet est long, donc nous partons tôt.',
      accepted: ['le trajet est long, donc nous partons tôt', 'le trajet est long donc nous partons tôt'],
      explanation: 'Conséquence introduite par « donc ».',
    },
  ],
  simulator: [
    {
      questionText: 'Penses-tu que le tourisme de masse soit une bonne chose pour les petites villes ?',
      modelAudioText: "À mon avis, certes cela aide l'économie locale, pourtant cela crée aussi de la pollution.",
      modelAnswers: ["À mon avis, c'est utile, pourtant il faut le limiter.", "Certes c'est bien, mais c'est parfois bruyant."],
      requiredKeyword: 'avis',
      verbHint: 'à mon avis / pourtant / cependant',
      explanation: 'Donnez votre avis nuancé avec un connecteur B1.',
    },
    {
      questionText: 'Pourquoi préfères-tu voyager seul(e) ou en groupe ?',
      modelAudioText: "Comme j'aime être libre, je préfère voyager seul ; en effet, on choisit son propre rythme.",
      modelAnswers: ['Je préfère voyager seul donc je suis libre.', "En effet, en groupe c'est plus sympa."],
      requiredKeyword: 'donc',
      verbHint: 'comme / en effet / donc / par conséquent',
      explanation: 'Reliez cause et conséquence avec un connecteur logique.',
    },
    {
      questionText: 'Est-ce que la météo change tes plans de vacances ?',
      modelAudioText: 'Non ! Malgré la pluie, je visite quand même les musées et les cafés.',
      modelAnswers: ['Malgré la pluie, je sors toujours.', 'Oui, donc je choisis des activités culturelles.'],
      requiredKeyword: 'malgré',
      verbHint: 'malgré + nom',
      explanation: 'Utilisez « malgré » + un nom (« la pluie », « le froid »).',
    },
  ],
});
