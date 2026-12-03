import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A1_PHONETIQUE = buildStandaloneModule({
  id: 'a1-liaisons-nasales',
  slug: 'liaisons-elisions-nasales',
  title: 'Liaisons, élisions & voyelles nasales',
  subtitle: 'Comprendre la vraie musique du français parlé (on / an / in)',
  level: 'A1',
  levelTag: 'A1–A2 · LIVE',
  category: 'Écoute & Phonétique',
  duration: '20 min',
  objective:
    'Anticiper les liaisons obligatoires et les élisions pour comprendre les natifs plus vite et parler avec fluidité.',
  skill: 'listening',
  concept: {
    badge: 'Phonétique A1–A2',
    title: 'Pourquoi les mots français semblent « collés » à l’oral',
    summary:
      'En français, on évite les chocs entre deux voyelles grâce à l’élision (j’ai, l’hôtel) et on relie les mots par la liaison (les_amis = « lé-zami »).',
    formula: 'les + amis → les‿amis [z]  |  je + ai → j’ai  |  on [ɔ̃] · an/en [ɑ̃] · in/ain [ɛ̃]',
    bullets: [
      'Liaison obligatoire : déterminant + nom (un‿hôtel, des‿amis) et pronom + verbe (nous‿allons, ils‿ont).',
      'Élision obligatoire devant voyelle/h muet : je → j’, le/la → l’, de → d’, ne → n’.',
      '3 voyelles nasales clés : bon/pont [ɔ̃], temps/dans [ɑ̃], pain/train [ɛ̃].',
    ],
    tip: 'Attention : ne faites JAMAIS de liaison après « et » ! (du pain et // un café).',
    audioText:
      "Les amis ont un bon pain dans le train et nous arrivons à l'hôtel demain matin.",
  },
  choices: [
    {
      prompt: 'Dans quel groupe la liaison [z] est-elle OBLIGATOIRE ?',
      options: ['et un café', 'les amis', 'un train rapide'],
      correctIndex: 1,
      explanation: 'Déterminant pluriel + nom commençant par une voyelle → « les‿amis » [lezami].',
    },
    {
      prompt: 'Quelle forme applique correctement l’élision ?',
      options: ['je habite', 'la application', "l'application", 'de eau'],
      correctIndex: 2,
      explanation: '« la » devant la voyelle « a » devient obligatoirement « l’application ».',
    },
    {
      prompt: 'Dans « ils ont » vs « ils sont », quel son entend-on au milieu de « ils ont » ?',
      options: ['[z] comme zéro', '[s] comme soleil', 'aucune consonne'],
      correctIndex: 0,
      explanation: '« ils‿ont » se prononce avec [z], tandis que « ils sont » se prononce avec [s] !',
    },
    {
      prompt: 'Lequel de ces mots contient la voyelle nasale [ɛ̃] (comme dans « pain ») ?',
      options: ['bon', 'train', 'temps'],
      correctIndex: 1,
      explanation: '« pain » et « train » partagent la même voyelle nasale [ɛ̃].',
    },
  ],
  typed: [
    {
      prompt: 'Écrivez avec l’élision correcte :',
      context: 'je + arrive demain →',
      placeholder: "j'...",
      accepted: ["j'arrive", "j'arrive demain"],
      modelAnswer: "j'arrive",
      explanation: '« je » devant voyelle devient « j’ » : « j’arrive ».',
    },
    {
      prompt: 'Écrivez avec l’élision correcte :',
      context: 'le + hôtel est calme →',
      placeholder: "l'...",
      accepted: ["l'hôtel", "l'hôtel est calme"],
      modelAnswer: "l'hôtel",
      explanation: 'Le « h » de « hôtel » est muet → « l’hôtel ».',
    },
    {
      prompt: 'Écrivez avec l’élision correcte (négation) :',
      context: 'Il ne + aime pas le bus → Il ... pas le bus.',
      placeholder: "n'...",
      accepted: ["n'aime", "il n'aime pas le bus"],
      modelAnswer: "n'aime",
      explanation: '« ne » devant voyelle devient « n’ » : « il n’aime pas ».',
    },
    {
      prompt: 'Complétez le mot nasal entendu en voyage :',
      context: 'Je voyage en tr___ (moyen de transport sur rails).',
      placeholder: 'train',
      accepted: ['train', 'ain'],
      modelAnswer: 'train',
      explanation: '« train » s’écrit avec « -ain » [ɛ̃].',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Attention aux liaisons !',
      transcript: 'Nous arrivons demain matin.',
      accepted: ['nous arrivons demain matin'],
      explanation: 'Liaison [z] dans « nous‿arrivons » + nasale [ɛ̃] dans « demain matin ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Distinguez « ils ont » [z] de « ils sont » [s] :',
      transcript: 'Ils ont un bon guide.',
      accepted: ['ils ont un bon guide'],
      explanation: 'Liaison [z] : « ils‿ont » (verbe avoir).',
    },
    {
      prompt: 'Écoute aveugle #3 — Élision + nasales :',
      transcript: "L'hôtel est dans le centre.",
      accepted: ["l'hôtel est dans le centre"],
      explanation: '« L’hôtel » (élision) + « dans le centre » (nasale [ɑ̃]).',
    },
  ],
  simulator: [
    {
      questionText: 'Répétez en faisant bien la liaison : « Nous arrivons à l’hôtel. »',
      modelAudioText: "Nous arrivons à l'hôtel.",
      modelAnswers: ["Nous arrivons à l'hôtel."],
      requiredKeyword: 'arrivons',
      verbHint: 'nous‿arrivons [z]',
      explanation: 'Faites entendre le [z] entre « nous » et « arrivons » !',
    },
    {
      questionText: 'Vos amis ont une voiture pour le voyage ?',
      modelAudioText: 'Oui, ils ont une voiture.',
      modelAnswers: ['Oui, ils ont une voiture.', "Non, ils n'ont pas de voiture."],
      requiredKeyword: 'ont',
      verbHint: 'ils‿ont [z]',
      explanation: 'Prononcez bien [ilzɔ̃] pour « ils ont ».',
    },
    {
      questionText: 'Vous habitez près de la gare ?',
      modelAudioText: "Oui, j'habite dans le centre, près de la gare.",
      modelAnswers: ["Oui, j'habite près de la gare.", "Non, je n'habite pas près de la gare."],
      requiredKeyword: 'habite',
      verbHint: 'j’habite / je n’habite pas',
      explanation: 'Élision obligatoire devant le « h » muet de « habiter ».',
    },
  ],
});
