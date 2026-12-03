import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A1_VILLE = buildStandaloneModule({
  id: 'a1-ville-directions',
  slug: 'sorienter-en-ville-transports',
  title: 'S’orienter en ville & transports',
  subtitle: 'Tout droit, à gauche, en face de · en bus / à vélo / à pied',
  level: 'A1',
  levelTag: 'A1 · LIVE',
  category: 'Vie Quotidienne & Voyages',
  duration: '20 min',
  objective:
    'Demander son chemin, comprendre un itinéraire simple et utiliser correctement « en » vs « à » pour les transports.',
  skill: 'production',
  concept: {
    badge: 'Mobilité A1',
    title: 'Dedans = « en » · Sur / Dehors = « à »',
    summary:
      'Pour les transports, si vous entrez à l’intérieur du véhicule, utilisez « en ». Si vous êtes dessus ou sur vos jambes, utilisez « à » !',
    formula: 'en bus · en train · en métro · en voiture   |   à pied · à vélo · à moto',
    bullets: [
      'Demander son chemin : « Excusez-moi, pour aller à la gare, s’il vous plaît ? »',
      'Donner une direction : Continuez tout droit, tournez à gauche / à droite, traversez la place.',
      'Localiser : à côté de, en face de, près de, loin de.',
    ],
    tip: 'On dit toujours « à pied » (au singulier, sans -s !).',
    audioText:
      "Pour aller au musée, continuez tout droit, tournez à droite après la pharmacie : c'est en face du parc. Vous pouvez y aller à pied ou en tram.",
  },
  choices: [
    {
      prompt: '« Je vais au centre-ville ___ vélo. »',
      options: ['en', 'à', 'au', 'dans'],
      correctIndex: 1,
      explanation: 'On monte SUR un vélo → « à vélo » (comme « à pied »).',
    },
    {
      prompt: '« Nous voyageons de Paris à Lyon ___ train. »',
      options: ['à', 'en', 'au', 'par'],
      correctIndex: 1,
      explanation: 'On entre dans le train → « en train ».',
    },
    {
      prompt: '« La boulangerie est ___ la gare. » (juste de l’autre côté de la rue)',
      options: ['en face de', 'tout droit', 'à gauche', 'au coin'],
      correctIndex: 0,
      explanation: '« en face de » signifie de l’autre côté de la rue.',
    },
    {
      prompt: 'Quelle phrase est correcte pour dire "on foot" ?',
      options: ['en pied', 'à pieds', 'à pied', 'au pied'],
      correctIndex: 2,
      explanation: 'L’expression figée est toujours « à pied » (sans -s).',
    },
  ],
  typed: [
    {
      prompt: 'Complétez avec « en » ou « à » :',
      context: 'Le matin, je vais au bureau ___ métro.',
      placeholder: 'en / à',
      accepted: ['en', 'en métro'],
      modelAnswer: 'en',
      explanation: 'Transport fermé → « en métro ».',
    },
    {
      prompt: 'Complétez avec « en » ou « à » :',
      context: 'C’est tout près, nous pouvons y aller ___ pied.',
      placeholder: 'en / à',
      accepted: ['à', 'à pied'],
      modelAnswer: 'à',
      explanation: '« à pied » prend toujours la préposition « à ».',
    },
    {
      prompt: 'Complétez la consigne d’itinéraire :',
      context: 'Continuez ___ droit jusqu’au feu rouge.',
      placeholder: 'tout ...',
      accepted: ['tout', 'tout droit', 'continuez tout droit'],
      modelAnswer: 'tout',
      explanation: '« tout droit » = straight ahead.',
    },
    {
      prompt: 'Complétez avec la préposition contractée (de + le = du) :',
      context: 'L’hôtel est à côté ___ parc.',
      placeholder: 'du / de la / ...',
      accepted: ['du', 'à côté du parc'],
      modelAnswer: 'du',
      explanation: '« de » + « le parc » se contracte toujours en « du parc ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la direction entendue :',
      transcript: 'Continuez tout droit puis tournez à gauche.',
      accepted: ['continuez tout droit puis tournez à gauche'],
      explanation: 'Impératif poli avec « vous » : continuez, tournez.',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la phrase entendue :',
      transcript: 'Le musée est en face de la gare.',
      accepted: ['le musée est en face de la gare'],
      explanation: 'Localisation : « en face de la gare ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Écrivez la phrase entendue :',
      transcript: 'Je préfère voyager en train ou à vélo.',
      accepted: ['je préfère voyager en train ou à vélo'],
      explanation: 'Contraste « en train » vs « à vélo ».',
    },
  ],
  simulator: [
    {
      questionText: 'Excusez-moi, comment allez-vous au travail le matin ?',
      modelAudioText: 'Je vais au travail en métro, ou parfois à vélo.',
      modelAnswers: ['Je vais au travail en bus.', 'Je vais au travail à pied.'],
      requiredKeyword: 'vais',
      verbHint: 'je vais... en bus / en métro / à pied',
      explanation: 'Utilisez « en » (bus/métro/voiture) ou « à » (pied/vélo).',
    },
    {
      questionText: 'Excusez-moi, le parc est loin d’ici ?',
      modelAudioText: 'Non, continuez tout droit et tournez à droite !',
      modelAnswers: ['Non, continuez tout droit.', 'Non, tournez à gauche après la rue.'],
      requiredKeyword: 'droit',
      verbHint: 'continuez tout droit / tournez à...',
      explanation: 'Indiquez une direction simple à l’impératif.',
    },
    {
      questionText: 'Pour visiter le centre-ville, c’est mieux en voiture ou à pied ?',
      modelAudioText: "C'est beaucoup mieux à pied !",
      modelAnswers: ["C'est mieux à pied.", "C'est mieux à vélo."],
      requiredKeyword: 'pied',
      verbHint: 'à pied / à vélo',
      explanation: '« à pied » sans -s !',
    },
  ],
});
