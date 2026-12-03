import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_B1_SUBJONCTIF = buildStandaloneModule({
  id: 'b1-subjonctif-present',
  slug: 'subjonctif-present-essentiel',
  title: 'Le Subjonctif présent',
  subtitle: 'Il faut que · Je veux que · Bien que · Je suis ravi que (niveau B1)',
  level: 'B1',
  levelTag: 'B1 · LIVE',
  category: 'Temps & Verbes',
  duration: '35 min',
  objective:
    'Identifier les déclencheurs du subjonctif (obligation, volonté, émotion, concession) et conjuguer les verbes courants sans hésiter.',
  skill: 'production',
  concept: {
    badge: 'Subjonctif B1',
    title: 'Déclencheur + « que » + 2 sujets différents = SUBJONCTIF !',
    summary:
      'Le subjonctif n’est pas un temps : c’est un mode qui exprime la nécessité, le souhait, le sentiment ou le doute.',
    formula: 'Il faut que / Je voudrais que / Bien que  +  radical de « ils » + -e, -es, -e, -ions, -iez, -ent',
    bullets: [
      'Déclencheurs incontournables : Il faut que, je veux que, j’ai peur que, je suis content que, bien que.',
      '6 irréguliers à connaître par cœur : être (sois/soyons), avoir (aie/ayons), aller (aille/allions), faire (fasse), pouvoir (puisse), savoir (sache).',
      'Attention : si le sujet est le MÊME, on utilise l’infinitif ! (« Je veux partir », PAS « Je veux que je parte »).',
    ],
    tip: '« Je pense que » (affirmatif) prend l’INDICATIF ; « Je ne pense pas que » (négatif = doute) prend le SUBJONCTIF !',
    audioText:
      "Il faut que tu prennes ton passeport, que tu fasses ta valise ce soir et je suis ravi que nous puissions voyager ensemble.",
  },
  choices: [
    {
      prompt: '« Il faut que tu ___ (faire) attention aux horaires du train. »',
      options: ['fais', 'fasses', 'feras', 'ferais'],
      correctIndex: 1,
      explanation: '« Il faut que » déclenche le subjonctif ; irrégulier « faire » → « que tu fasses ».',
    },
    {
      prompt: '« Je suis content qu’elle ___ (pouvoir) venir avec nous ! »',
      options: ['peut', 'pourra', 'puisse', 'pouvait'],
      correctIndex: 2,
      explanation: 'Émotion (« être content que ») + subjonctif de « pouvoir » → « qu’elle puisse ».',
    },
    {
      prompt: '« Bien qu’il ___ (être) tard, les rues restent animées. »',
      options: ['est', 'soit', 'sera', 'était'],
      correctIndex: 1,
      explanation: '« Bien que » est TOUJOURS suivi du subjonctif → « bien qu’il soit ».',
    },
    {
      prompt: '« Il faut que nous ___ (prendre) nos billets à l’avance. »',
      options: ['prenons', 'prenions', 'prendrons', 'prennent'],
      correctIndex: 1,
      explanation: 'Subjonctif de « prendre » avec « nous » → « que nous prenions ».',
    },
  ],
  typed: [
    {
      prompt: 'Conjuguez au subjonctif présent :',
      context: 'Il faut que tu ___ (avoir) ton passeport.',
      placeholder: 'aies',
      accepted: ['aies', 'que tu aies'],
      modelAnswer: 'aies',
      explanation: 'Subjonctif irrégulier de « avoir » avec « tu » → « aies ».',
    },
    {
      prompt: 'Conjuguez au subjonctif présent :',
      context: 'Je voudrais que vous ___ (aller) voir ce musée.',
      placeholder: 'alliez',
      accepted: ['alliez', 'que vous alliez'],
      modelAnswer: 'alliez',
      explanation: 'Subjonctif de « aller » avec « vous » → « alliez ».',
    },
    {
      prompt: 'Conjuguez au subjonctif présent :',
      context: 'J’ai peur qu’il ___ (pleuvoir) demain.',
      placeholder: 'pleuve',
      accepted: ['pleuve', "qu'il pleuve"],
      modelAnswer: 'pleuve',
      explanation: '« avoir peur que » + subjonctif de « pleuvoir » → « qu’il pleuve ».',
    },
    {
      prompt: 'Conjuguez au subjonctif présent :',
      context: 'Il est important qu’ils ___ (savoir) la vérité.',
      placeholder: 'sachent',
      accepted: ['sachent', "qu'ils sachent"],
      modelAnswer: 'sachent',
      explanation: 'Subjonctif irrégulier de « savoir » → « qu’ils sachent ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Obligation au subjonctif :',
      transcript: 'Il faut que tu fasses ta valise.',
      accepted: ['il faut que tu fasses ta valise'],
      explanation: '« Il faut que » + « fasses » (subjonctif de faire).',
    },
    {
      prompt: 'Écoute aveugle #2 — Concession avec « bien que » :',
      transcript: "Bien qu'il soit tard, nous sortons.",
      accepted: ["bien qu'il soit tard, nous sortons", "bien qu'il soit tard nous sortons"],
      explanation: '« Bien que » + subjonctif « soit ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Sentiment au subjonctif :',
      transcript: 'Je suis ravi que vous puissiez venir.',
      accepted: ['je suis ravi que vous puissiez venir'],
      explanation: '« être ravi que » + « puissiez » (pouvoir).',
    },
  ],
  simulator: [
    {
      questionText: 'Que faut-il que je fasse avant de partir en voyage en France ?',
      modelAudioText: 'Il faut que tu réserves tes billets et que tu prennes un bon guide !',
      modelAnswers: ['Il faut que tu réserves ton hôtel.', 'Il faut que tu fasses ta valise.'],
      requiredKeyword: 'faut',
      verbHint: 'Il faut que tu + subjonctif',
      explanation: 'Utilisez « Il faut que tu… » suivi du subjonctif.',
    },
    {
      questionText: 'Es-tu content(e) que les vacances approchent ?',
      modelAudioText: 'Oui, je suis ravi que nous ayons bientôt quelques jours de repos !',
      modelAnswers: ['Oui, je suis content que nous soyons bientôt en vacances.', 'Oui, je suis ravi que les vacances arrivent.'],
      requiredKeyword: 'que',
      verbHint: 'je suis content(e) / ravi(e) que...',
      explanation: 'Exprimez un sentiment suivi de « que » + subjonctif.',
    },
    {
      questionText: 'Tu sors te promener même s’il fait frais ?',
      modelAudioText: "Oui, bien qu'il fasse frais, j'adore marcher dehors !",
      modelAnswers: ["Oui, bien qu'il fasse froid, je sors.", "Bien qu'il pleuve, je me promène."],
      requiredKeyword: 'bien',
      verbHint: 'bien qu’il fasse / soit...',
      explanation: 'Utilisez la structure B1 élégante « bien que » + subjonctif.',
    },
  ],
});
