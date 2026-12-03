import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A2_IMPARFAIT = buildStandaloneModule({
  id: 'a2-imparfait-vs-pc',
  slug: 'imparfait-vs-passe-compose',
  title: 'Imparfait vs Passé composé',
  subtitle: 'Le décor & les habitudes (imparfait) vs l’événement soudain (passé composé)',
  level: 'A2',
  levelTag: 'A2 · LIVE',
  category: 'Temps & Verbes',
  duration: '30 min',
  objective:
    'Alterner naturellement entre l’imparfait (décor, météo, habitudes) et le passé composé (actions ponctuelles) dans un récit.',
  skill: 'production',
  concept: {
    badge: 'Récit au Passé A2',
    title: 'La photo de fond (Imparfait) vs Le flash (Passé composé)',
    summary:
      'Imaginez un film : l’imparfait plante le décor et les habitudes ; le passé composé raconte ce qui arrive soudainement.',
    formula: 'Imparfait : radical de « nous » + -ais, -ais, -ait, -ions, -iez, -aient (seul irrégulier : être → j’étais)',
    bullets: [
      'Imparfait : météo (il faisait beau), âge (j’avais 10 ans), habitudes (chaque été, j’allais…), description (l’hôtel était calme).',
      'Passé composé : événement précis ou soudain (tout à coup, soudain, un jour, hier à 15h).',
      'Duo classique : « Je marchais (imparfait) quand il a commencé (PC) à pleuvoir. »',
    ],
    tip: '« être » est le SEUL verbe irrégulier à l’imparfait : j’étais, tu étais, il était, nous étions, vous étiez, ils étaient.',
    audioText:
      "Quand j'étais enfant, j'allais souvent en Bretagne. Un jour, il faisait très beau quand nous avons vu des dauphins !",
  },
  choices: [
    {
      prompt: '« Quand j’___ (être) petit, j’habitais près de la mer. » (situation durable)',
      options: ['ai été', 'étais', 'suis', 'serai'],
      correctIndex: 1,
      explanation: 'Âge / période de l’enfance = imparfait : « quand j’étais petit ».',
    },
    {
      prompt: '« Il faisait beau quand soudain le train ___ (s’arrêter). » (action soudaine)',
      options: ["s'arrêtait", "s'est arrêté", "s'arrête", "va s'arrêter"],
      correctIndex: 1,
      explanation: '« soudain » déclenche une action ponctuelle → passé composé : « s’est arrêté ».',
    },
    {
      prompt: '« Avant, nous ___ (prendre) toujours le bus le lundi. » (habitude passée)',
      options: ['avons pris', 'prenions', 'prenons', 'prendrons'],
      correctIndex: 1,
      explanation: 'Habitude dans le passé (« avant… toujours ») → imparfait : « nous prenions ».',
    },
    {
      prompt: '« Hier, l’hôtel ___ (être) magnifique, alors nous avons prolongé le séjour. » (description)',
      options: ['était', 'a été', 'est', 'serait'],
      correctIndex: 0,
      explanation: 'Description d’un lieu au passé → imparfait : « l’hôtel était magnifique ».',
    },
  ],
  typed: [
    {
      prompt: 'Conjuguez à l’imparfait (météo) :',
      context: 'Samedi dernier, il ___ (faire) très chaud.',
      placeholder: 'faisait',
      accepted: ['faisait', 'il faisait', 'il faisait très chaud'],
      modelAnswer: 'faisait',
      explanation: 'Nous faisons → radical « fais- » + -ait → « il faisait ».',
    },
    {
      prompt: 'Conjuguez à l’imparfait (habitude) :',
      context: 'Chaque été, nous ___ (aller) à la plage.',
      placeholder: 'allions',
      accepted: ['allions', 'nous allions'],
      modelAnswer: 'allions',
      explanation: 'Nous allons → radical « all- » + -ions → « nous allions ».',
    },
    {
      prompt: 'Choisissez le bon temps (action soudaine) :',
      context: 'Je dormais quand le téléphone ___ (sonner).',
      placeholder: 'a sonné',
      accepted: ['a sonné', 'le téléphone a sonné'],
      modelAnswer: 'a sonné',
      explanation: 'Action qui interrompt le décor (« je dormais ») → passé composé « a sonné ».',
    },
    {
      prompt: 'Conjuguez « avoir » à l’imparfait :',
      context: 'À cette époque, j’___ (avoir) vingt ans.',
      placeholder: 'avais',
      accepted: ['avais', "j'avais"],
      modelAnswer: 'avais',
      explanation: 'Âge au passé → imparfait « j’avais ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Décor + action :',
      transcript: 'Il pleuvait quand nous sommes arrivés.',
      accepted: ['il pleuvait quand nous sommes arrivés', 'il pleuvait quand nous sommes arrivées'],
      explanation: 'Météo (imparfait : il pleuvait) + arrivée (PC : nous sommes arrivés).',
    },
    {
      prompt: 'Écoute aveugle #2 — Souvenir d’enfance :',
      transcript: "Quand j'étais jeune, je jouais au football.",
      accepted: ["quand j'étais jeune, je jouais au football", "quand j'étais jeune je jouais au football"],
      explanation: 'Deux imparfaits pour une période et une habitude passée.',
    },
    {
      prompt: 'Écoute aveugle #3 — Description d’un lieu :',
      transcript: 'La ville était calme et les gens étaient sympas.',
      accepted: ['la ville était calme et les gens étaient sympas'],
      explanation: 'Description au passé → imparfait de « être ».',
    },
  ],
  simulator: [
    {
      questionText: 'Quel temps faisait-il pendant tes dernières vacances ?',
      modelAudioText: 'Il faisait très beau et il y avait du soleil tous les jours !',
      modelAnswers: ['Il faisait beau.', 'Il pleuvait un peu mais il faisait chaud.'],
      requiredKeyword: 'faisait',
      verbHint: 'il faisait beau / chaud / froid',
      explanation: 'Pour la météo au passé, utilisez toujours l’imparfait.',
    },
    {
      questionText: 'Où allais-tu en vacances quand tu étais enfant ?',
      modelAudioText: "Quand j'étais enfant, j'allais souvent à la montagne avec ma famille.",
      modelAnswers: ["J'allais à la mer.", "J'allais chez mes grands-parents."],
      requiredKeyword: 'allais',
      verbHint: 'j’allais à...',
      explanation: 'Habitude d’enfance → imparfait « j’allais ».',
    },
    {
      questionText: 'Comment était le dernier hôtel où tu as dormi ?',
      modelAudioText: 'Il était très confortable et la chambre était grande.',
      modelAnswers: ['Il était très calme.', 'Il était propre et bien situé.'],
      requiredKeyword: 'était',
      verbHint: 'il était + adjectif',
      explanation: 'Description au passé → « il était ».',
    },
  ],
});
