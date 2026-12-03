import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A1_PRESENT = buildStandaloneModule({
  id: 'a1-present-essentiel',
  slug: 'present-verbes-essentiels',
  title: 'Présent : -er + être, avoir, aller, faire',
  subtitle: 'Maîtriser les terminaisons -er et les 4 verbes moteurs du français',
  level: 'A1',
  levelTag: 'A1 · LIVE',
  category: 'Temps & Verbes',
  duration: '25 min',
  objective:
    'Conjuguer sans hésitation les verbes réguliers en -er ainsi que être, avoir, aller et faire dans la vie quotidienne.',
  skill: 'production',
  concept: {
    badge: 'Verbes Moteurs A1',
    title: '4 verbes irréguliers + 1 modèle régulier = 80% de vos phrases !',
    summary:
      'Les verbes en -er suivent tous le même rythme (-e, -es, -e, -ons, -ez, -ent), tandis que être, avoir, aller et faire doivent devenir automatiques.',
    formula: 'parler : je parle · tu parles · il parle · nous parlons · vous parlez · ils parlent',
    bullets: [
      'À l’oral, -e / -es / -e / -ent ont exactement la même prononciation !',
      'être : suis, es, est, sommes, êtes, sont | avoir : ai, as, a, avons, avez, ont.',
      'aller : vais, vas, va, allons, allez, vont | faire : fais, fais, fait, faisons, faites, font.',
    ],
    tip: 'Attention à « vous faites » (jamais « vous faisez ») et « ils vont / ils font / ils sont / ils ont ».',
    audioText:
      "Je suis étudiant, j'habite à Lyon, je vais à l'université en bus et je fais du sport le samedi.",
  },
  choices: [
    {
      prompt: '« Nous ___ (aller) au marché ce matin. »',
      options: ['allons', 'vons', 'allez', 'vont'],
      correctIndex: 0,
      explanation: 'Avec « nous », le verbe aller se conjugue « nous allons ».',
    },
    {
      prompt: '« Qu’est-ce que vous ___ (faire) ce week-end ? »',
      options: ['faisez', 'faites', 'faisons', 'font'],
      correctIndex: 1,
      explanation: '« vous faites » est une forme irrégulière très fréquente !',
    },
    {
      prompt: '« Mes amis ___ (avoir) une maison près de la mer. »',
      options: ['sont', 'vont', 'ont', 'font'],
      correctIndex: 2,
      explanation: '« avoir » à la 3e personne du pluriel = « ils/elles ont ».',
    },
    {
      prompt: '« Ils ___ (habiter) dans le centre-ville. »',
      options: ['habite', 'habites', 'habitons', 'habitent'],
      correctIndex: 3,
      explanation: 'Verbe en -er avec « ils » → terminaison « -ent » (muette à l’oral).',
    },
  ],
  typed: [
    {
      prompt: 'Conjuguez « aller » au présent :',
      context: 'Demain, je ___ à la gare.',
      placeholder: 'vais / va / ...',
      accepted: ['vais', 'je vais', 'demain, je vais à la gare'],
      modelAnswer: 'vais',
      explanation: '« aller » avec « je » = « je vais ».',
    },
    {
      prompt: 'Conjuguez « faire » au présent :',
      context: 'Vous ___ du vélo le dimanche ?',
      placeholder: 'faites / ...',
      accepted: ['faites', 'vous faites'],
      modelAnswer: 'faites',
      explanation: 'Avec « vous », on dit toujours « vous faites ».',
    },
    {
      prompt: 'Conjuguez « être » au présent :',
      context: 'Nous ___ prêts pour le départ !',
      placeholder: 'sommes / ...',
      accepted: ['sommes', 'nous sommes'],
      modelAnswer: 'sommes',
      explanation: '« être » avec « nous » = « nous sommes ».',
    },
    {
      prompt: 'Conjuguez « parler » au présent :',
      context: 'Tu ___ très bien français.',
      placeholder: 'parles / ...',
      accepted: ['parles', 'tu parles'],
      modelAnswer: 'parles',
      explanation: 'Avec « tu », un verbe en -er prend toujours un « -s » : « tu parles ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la phrase entendue :',
      transcript: 'Nous allons au parc avec nos amis.',
      accepted: ['nous allons au parc avec nos amis'],
      explanation: '« nous allons » + liaison sonore [z] entre « nous » et « allons ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la phrase entendue :',
      transcript: 'Vous faites du sport tous les jours.',
      accepted: ['vous faites du sport tous les jours'],
      explanation: 'Forme clé « vous faites ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Écrivez la phrase entendue :',
      transcript: 'Ils ont deux billets de train.',
      accepted: ['ils ont deux billets de train'],
      explanation: 'Liaison [z] : « ils ont » (différent de « ils sont » avec [s]).',
    },
  ],
  simulator: [
    {
      questionText: 'Bonjour ! Tu habites dans quelle ville ?',
      modelAudioText: "J'habite à Lyon, dans le centre-ville.",
      modelAnswers: ["J'habite à Paris.", "J'habite à Lyon."],
      requiredKeyword: 'habite',
      verbHint: 'j’habite à...',
      explanation: 'Verbe en -er avec « je » + élision : « j’habite ».',
    },
    {
      questionText: 'Qu’est-ce que tu fais le samedi matin ?',
      modelAudioText: 'Le samedi matin, je fais du sport et je vais au marché.',
      modelAnswers: ['Je fais du sport.', 'Je vais au marché.'],
      requiredKeyword: 'fais',
      verbHint: 'je fais...',
      explanation: '« faire » avec « je » = « je fais ».',
    },
    {
      questionText: 'Vous allez au restaurant ce soir ?',
      modelAudioText: 'Oui, nous allons au restaurant à vingt heures.',
      modelAnswers: ['Oui, nous allons au restaurant.', 'Non, nous ne allons pas... / Non, nous restons à la maison.'],
      requiredKeyword: 'allons',
      verbHint: 'nous allons...',
      explanation: 'Réponse à « vous » pluriel → « nous allons ».',
    },
  ],
});
