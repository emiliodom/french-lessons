import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A1_CAFE = buildStandaloneModule({
  id: 'a1-cafe-restaurant',
  slug: 'au-cafe-et-au-restaurant',
  title: 'Au café & au restaurant',
  subtitle: 'Commander poliment, demander la carte et régler l’addition',
  level: 'A1',
  levelTag: 'A1 · LIVE',
  category: 'Vie Quotidienne & Voyages',
  duration: '20 min',
  objective:
    'Commander un repas complet en France avec les formules de politesse authentiques et comprendre les questions du serveur.',
  skill: 'production',
  concept: {
    badge: 'Survie en France A1',
    title: 'La règle d’or au café : toujours « Bonjour » + « Je voudrais »',
    summary:
      'En France, la politesse fait toute la différence. Remplacez toujours « Je veux » par « Je voudrais » ou « Je vais prendre ».',
    formula: 'Bonjour ! Je voudrais [plat] + s’il vous plaît.  |  L’addition, s’il vous plaît !',
    bullets: [
      'Commander : « Je vais prendre le menu du jour » / « Je voudrais un café allongé ».',
      'Eau gratuite à table : « Une carafe d’eau, s’il vous plaît ».',
      'Payer : « L’addition, s’il vous plaît » / « Je peux payer par carte ? »',
    ],
    tip: 'N’utilisez jamais « Garçon ! » — dites simplement « Excusez-moi ! » avec un sourire.',
    audioText:
      "Bonjour ! Je vais prendre la salade niçoise en entrée, le saumon en plat principal et une carafe d'eau, s'il vous plaît.",
  },
  choices: [
    {
      prompt: 'Quelle est la formule la plus polie pour commander un croissant ?',
      options: [
        'Je veux un croissant.',
        'Donne un croissant.',
        'Je voudrais un croissant, s’il vous plaît.',
      ],
      correctIndex: 2,
      explanation: 'Le conditionnel de politesse « Je voudrais » + « s’il vous plaît » est la norme en France.',
    },
    {
      prompt: 'Comment demander de l’eau du robinet gratuite au restaurant ?',
      options: [
        'Une bouteille de vin, s’il vous plaît.',
        'Une carafe d’eau, s’il vous plaît.',
        'Une addition d’eau, s’il vous plaît.',
      ],
      correctIndex: 1,
      explanation: '« Une carafe d’eau » est toujours gratuite dans les restaurants en France.',
    },
    {
      prompt: 'Le serveur dit : « Et comme boisson ? » Que répondez-vous ?',
      options: [
        'Une tarte aux pommes.',
        'Un jus d’orange, s’il vous plaît.',
        'L’addition, merci.',
      ],
      correctIndex: 1,
      explanation: '« Une boisson » = quelque chose à boire (jus, café, eau, vin).',
    },
    {
      prompt: 'Comment appeler le serveur poliment pour payer ?',
      options: [
        'Excusez-moi, l’addition, s’il vous plaît.',
        'Garçon, l’argent !',
        'Donne-moi le papier.',
      ],
      correctIndex: 0,
      explanation: '« Excusez-moi, l’addition, s’il vous plaît » est parfait et naturel.',
    },
  ],
  typed: [
    {
      prompt: 'Commandez poliment un café crème :',
      context: 'Bonjour, ___ un café crème, s’il vous plaît.',
      placeholder: 'je voudrais / je vais prendre',
      accepted: ['je voudrais', 'je vais prendre', 'bonjour, je voudrais un café crème'],
      modelAnswer: 'je voudrais',
      explanation: '« Je voudrais » ou « Je vais prendre » sont les deux formules idéales.',
    },
    {
      prompt: 'Demandez la note à la fin du repas :',
      context: 'Excusez-moi, ___, s’il vous plaît !',
      placeholder: "l'...",
      accepted: ["l'addition", "l'addition, s'il vous plaît", "est-ce que je peux avoir l'addition"],
      modelAnswer: "l'addition",
      explanation: 'Au restaurant, la note s’appelle « l’addition ».',
    },
    {
      prompt: 'Demandez si vous pouvez payer par carte bancaire :',
      context: 'Je peux payer ___ carte ?',
      placeholder: 'par / en / ...',
      accepted: ['par', 'par carte', 'je peux payer par carte'],
      modelAnswer: 'par',
      explanation: 'On dit « payer par carte » (ou « en espèces » pour le liquide).',
    },
    {
      prompt: 'Précisez que vous ne mangez pas de viande :',
      context: 'Avez-vous un plat ___ viande ?',
      placeholder: 'sans / avec / ...',
      accepted: ['sans', 'sans viande'],
      modelAnswer: 'sans',
      explanation: '« sans viande » = without meat.',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la commande entendue :',
      transcript: "Je voudrais une carafe d'eau, s'il vous plaît.",
      accepted: ["je voudrais une carafe d'eau, s'il vous plaît", "je voudrais une carafe d'eau s'il vous plaît"],
      explanation: 'Formule de commande polie + « carafe d’eau ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la phrase entendue :',
      transcript: 'Je vais prendre le plat du jour.',
      accepted: ['je vais prendre le plat du jour'],
      explanation: '« Je vais prendre » est très courant au restaurant.',
    },
    {
      prompt: 'Écoute aveugle #3 — Écrivez la phrase entendue :',
      transcript: "Excusez-moi, je peux avoir l'addition ?",
      accepted: ["excusez-moi, je peux avoir l'addition", "excusez-moi je peux avoir l'addition"],
      explanation: 'Demander l’addition poliment.',
    },
  ],
  simulator: [
    {
      questionText: 'Bonjour ! Vous avez choisi votre plat ?',
      modelAudioText: "Oui, je vais prendre le menu du jour, s'il vous plaît.",
      modelAnswers: ["Oui, je voudrais le plat du jour, s'il vous plaît.", 'Oui, je vais prendre une salade.'],
      requiredKeyword: 'prendre',
      verbHint: 'je vais prendre / je voudrais',
      explanation: 'Répondez avec « Je vais prendre… » ou « Je voudrais… ».',
    },
    {
      questionText: 'Et qu’est-ce que vous prenez comme boisson ?',
      modelAudioText: "Une carafe d'eau et un jus de pomme, s'il vous plaît.",
      modelAnswers: ["Une carafe d'eau, s'il vous plaît.", "Je voudrais un café, s'il vous plaît."],
      requiredKeyword: 'plaît',
      verbHint: 's’il vous plaît',
      explanation: 'Terminez toujours votre commande par « s’il vous plaît » !',
    },
    {
      questionText: 'Vous payez en espèces ou par carte ?',
      modelAudioText: 'Je paie par carte, merci beaucoup !',
      modelAnswers: ['Je paie par carte, merci.', 'Par carte, merci.'],
      requiredKeyword: 'carte',
      verbHint: 'par carte / en espèces',
      explanation: '« par carte » (CB) ou « en espèces » (cash).',
    },
  ],
});
