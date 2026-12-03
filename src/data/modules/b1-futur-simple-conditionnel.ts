import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_B1_FUTUR_COND = buildStandaloneModule({
  id: 'b1-futur-simple-conditionnel',
  slug: 'futur-simple-et-conditionnel',
  title: 'Futur simple & Conditionnel présent',
  subtitle: 'Un seul radical pour vos projets sûrs (futur) et vos conseils/souhaits (conditionnel)',
  level: 'B1',
  levelTag: 'B1 · LIVE',
  category: 'Temps & Verbes',
  duration: '30 min',
  objective:
    'Maîtriser les radicaux réguliers et irréguliers communs aux deux temps pour exprimer projets, conseils et politesse.',
  skill: 'production',
  concept: {
    badge: 'Futur & Conditionnel B1',
    title: 'Même radical + terminaisons d’AVOIR (futur) ou d’IMPARFAIT (conditionnel)',
    summary:
      'Bonne nouvelle : le futur simple et le conditionnel présent partagent exactement le même radical !',
    formula: 'Futur : radical + -ai, -as, -a, -ons, -ez, -ont  |  Cond. : radical + -ais, -ais, -ait, -ions, -iez, -aient',
    bullets: [
      'Radicaux irréguliers clés : être (ser-), avoir (aur-), aller (ir-), faire (fer-), pouvoir (pourr-), vouloir (voudr-), devoir (devr-), voir (verr-).',
      'Futur simple = projet ferme : L’an prochain, nous irons à Quimper.',
      'Conditionnel présent = souhait, politesse ou conseil : À ta place, je prendrais le train.',
    ],
    tip: 'À la 1re personne (je), la différence à l’écrit est 1 seule lettre : « je partirai » (futur) vs « je partirais » (conditionnel) !',
    audioText:
      "L'été prochain, nous irons en Provence. À ta place, je réserverais tôt et je prendrais un vélo sur place !",
  },
  choices: [
    {
      prompt: '« Demain soir, je lui ___ (téléphoner, futur simple). »',
      options: ['téléphonerais', 'téléphonerai', 'téléphonais', 'téléphonera'],
      correctIndex: 1,
      explanation: 'Futur simple avec « je » → terminaison « -ai » (sans -s) : « je téléphonerai ».',
    },
    {
      prompt: '« À ta place, je ___ (choisir, conditionnel) le train de nuit. »',
      options: ['choisirai', 'choisirais', 'choisissais', 'choisira'],
      correctIndex: 1,
      explanation: 'Conseil (« À ta place ») → conditionnel présent : « je choisirais ».',
    },
    {
      prompt: '« L’année prochaine, nous ___ (aller, futur simple) au Québec. »',
      options: ['allerons', 'irons', 'irions', 'allions'],
      correctIndex: 1,
      explanation: 'Radical irrégulier de « aller » = « ir- » + « -ons » → « nous irons ».',
    },
    {
      prompt: '« ___ (pouvoir, conditionnel)-vous m’indiquer le chemin ? » (politesse)',
      options: ['Pourrez', 'Pourriez', 'Pouviez', 'Pouvez'],
      correctIndex: 1,
      explanation: 'Politesse au conditionnel : « Pourriez-vous… ? » (radical « pourr- » + « -iez »).',
    },
  ],
  typed: [
    {
      prompt: 'Conjuguez au futur simple :',
      context: 'Cet été, ils ___ (faire) un grand circuit à vélo.',
      placeholder: 'feront',
      accepted: ['feront', 'ils feront'],
      modelAnswer: 'feront',
      explanation: 'Radical irrégulier de « faire » = « fer- » + « -ont » → « feront ».',
    },
    {
      prompt: 'Conjuguez au conditionnel présent (souhait) :',
      context: 'J’___ (aimer) découvrir la Bretagne.',
      placeholder: 'aimerais',
      accepted: ['aimerais', "j'aimerais"],
      modelAnswer: 'aimerais',
      explanation: 'Souhait au conditionnel : « j’aimerais ».',
    },
    {
      prompt: 'Conjuguez au conditionnel présent (conseil) :',
      context: 'Tu ___ (devoir) réserver ton billet aujourd’hui.',
      placeholder: 'devrais',
      accepted: ['devrais', 'tu devrais'],
      modelAnswer: 'devrais',
      explanation: 'Radical de « devoir » = « devr- » + « -ais » → « tu devrais ».',
    },
    {
      prompt: 'Conjuguez au futur simple :',
      context: 'Bientôt, nous ___ (être) en vacances !',
      placeholder: 'serons',
      accepted: ['serons', 'nous serons'],
      modelAnswer: 'serons',
      explanation: 'Radical de « être » = « ser- » + « -ons » → « nous serons ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Projet au futur simple :',
      transcript: 'Nous irons en France en juillet.',
      accepted: ['nous irons en france en juillet'],
      explanation: 'Futur simple de « aller » : « nous irons ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Conseil au conditionnel :',
      transcript: 'Tu devrais visiter le centre historique.',
      accepted: ['tu devrais visiter le centre historique'],
      explanation: 'Conseil avec « devoir » au conditionnel : « tu devrais ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Politesse au conditionnel :',
      transcript: 'Pourriez-vous répéter cette question ?',
      accepted: ['pourriez-vous répéter cette question'],
      explanation: 'Question polie au conditionnel : « Pourriez-vous… ».',
    },
  ],
  simulator: [
    {
      questionText: 'Où iras-tu pendant tes prochaines grandes vacances ?',
      modelAudioText: "J'irai en Bretagne et je visiterai Brest et Quimper.",
      modelAnswers: ["J'irai en France.", "Je partirai à la mer et je visiterai des musées."],
      requiredKeyword: 'rai',
      verbHint: 'j’irai / je partirai / je visiterai',
      explanation: 'Utilisez le futur simple pour un projet prévu.',
    },
    {
      questionText: 'Je vais visiter ton pays pour la première fois : que me conseilles-tu ?',
      modelAudioText: 'À ta place, je visiterais la capitale et je goûterais la cuisine locale !',
      modelAnswers: ['Tu devrais visiter les musées.', 'À ta place, je prendrais le train.'],
      requiredKeyword: 'devrais',
      verbHint: 'tu devrais... / à ta place, je... -ais',
      explanation: 'Utilisez le conditionnel (« tu devrais », « je visiterais ») pour conseiller.',
    },
    {
      questionText: 'Quel pays aimerais-tu découvrir un jour ?',
      modelAudioText: "J'aimerais beaucoup découvrir le Japon ou le Canada.",
      modelAnswers: ["J'aimerais découvrir la France.", "Je voudrais visiter le Canada."],
      requiredKeyword: 'aimerais',
      verbHint: 'j’aimerais / je voudrais',
      explanation: 'Exprimez un rêve ou souhait avec « j’aimerais ».',
    },
  ],
});
