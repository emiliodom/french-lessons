import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A1_FUTUR_PROCHE = buildStandaloneModule({
  id: 'a1-futur-proche-passe-recent',
  slug: 'futur-proche-passe-recent',
  title: 'Futur proche & Passé récent',
  subtitle: 'aller + infinitif (projets) · venir de + infinitif (juste avant)',
  level: 'A1',
  levelTag: 'A1 · LIVE',
  category: 'Temps & Verbes',
  duration: '20 min',
  objective:
    'Parler facilement de ce qui vient juste de se passer et de ce que vous allez faire bientôt.',
  skill: 'word-order',
  concept: {
    badge: 'Temps Express A1',
    title: 'Deux formules magiques pour voyager dans le temps',
    summary:
      'Pas besoin de conjugaisons complexes ! Il suffit de connaître « aller » et « venir » au présent suivis d’un infinitif.',
    formula: 'Passé récent : venir + de/d’ + infinitif  |  Futur proche : aller + infinitif',
    bullets: [
      'Passé récent : Je viens d’arriver à l’hôtel. (I just arrived.)',
      'Futur proche : Nous allons visiter le musée demain. (We are going to visit.)',
      'Négation : autour du premier verbe conjugué → Je ne vais pas partir.',
    ],
    tip: 'N’oubliez jamais le « de / d’ » après « venir » : « Je viens DE manger », « Je viens D’arriver ».',
    audioText:
      "Je viens d'arriver à Bordeaux et cet après-midi, je vais visiter la vieille ville à vélo.",
  },
  choices: [
    {
      prompt: '« Le train ___ (partir) il y a deux minutes. » (passé récent)',
      options: ['va partir', 'vient de partir', 'vient partir', 'allons partir'],
      correctIndex: 1,
      explanation: 'Passé récent = venir au présent + de + infinitif : « vient de partir ».',
    },
    {
      prompt: '« Ce soir, nous ___ (manger) dans une crêperie. » (futur proche)',
      options: ['venons de manger', 'allons de manger', 'allons manger', 'vont manger'],
      correctIndex: 2,
      explanation: 'Futur proche = aller au présent + infinitif (sans « de » !) : « allons manger ».',
    },
    {
      prompt: 'Où placer la négation dans « Je vais prendre le bus » ?',
      options: [
        'Je vais ne pas prendre le bus.',
        'Je ne vais pas prendre le bus.',
        'Je ne prends pas vais le bus.',
      ],
      correctIndex: 1,
      explanation: '« ne … pas » entoure le verbe conjugué (« vais ») : « Je ne vais pas prendre le bus ».',
    },
    {
      prompt: '« Ils ___ (arriver) à l’aéroport ! » (passé récent + voyelle)',
      options: ['viennent de arriver', "viennent d'arriver", 'vont arriver', 'venons arriver'],
      correctIndex: 1,
      explanation: 'Devant une voyelle, « de » devient « d’ » : « viennent d’arriver ».',
    },
  ],
  typed: [
    {
      prompt: 'Complétez au passé récent :',
      context: 'Je ___ (finir) mon travail.',
      placeholder: 'viens de ...',
      accepted: ['viens de finir', 'je viens de finir', 'je viens de finir mon travail'],
      modelAnswer: 'viens de finir',
      explanation: '« je viens » + « de » + infinitif « finir ».',
    },
    {
      prompt: 'Complétez au futur proche :',
      context: 'Demain, tu ___ (prendre) le train ?',
      placeholder: 'vas ...',
      accepted: ['vas prendre', 'tu vas prendre'],
      modelAnswer: 'vas prendre',
      explanation: '« tu vas » + infinitif « prendre ».',
    },
    {
      prompt: 'Complétez au passé récent (élision !) :',
      context: 'Elle ___ (acheter) son billet.',
      placeholder: "vient d'...",
      accepted: ["vient d'acheter", "elle vient d'acheter"],
      modelAnswer: "vient d'acheter",
      explanation: '« elle vient » + « d’ » + « acheter ».',
    },
    {
      prompt: 'Mettez au futur proche négatif :',
      context: 'Je vais sortir ce soir. → Non, je ...',
      placeholder: 'je ne vais pas ...',
      accepted: ['je ne vais pas sortir', 'non, je ne vais pas sortir', 'je ne vais pas sortir ce soir'],
      modelAnswer: 'je ne vais pas sortir',
      explanation: '« ne » devant « vais », « pas » après « vais ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la phrase entendue :',
      transcript: "Je viens d'arriver à la gare.",
      accepted: ["je viens d'arriver à la gare"],
      explanation: 'Passé récent avec élision : « je viens d’arriver ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la phrase entendue :',
      transcript: 'Nous allons visiter le château demain.',
      accepted: ['nous allons visiter le château demain'],
      explanation: 'Futur proche : « nous allons visiter ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Écrivez la phrase entendue :',
      transcript: 'Non, je ne vais pas prendre la voiture.',
      accepted: ['non, je ne vais pas prendre la voiture', 'non je ne vais pas prendre la voiture'],
      explanation: 'Futur proche négatif : « je ne vais pas prendre ».',
    },
  ],
  simulator: [
    {
      questionText: 'Qu’est-ce que tu vas faire ce soir ?',
      modelAudioText: 'Ce soir, je vais regarder un film et préparer mon sac.',
      modelAnswers: ['Je vais regarder un film.', 'Je vais sortir avec mes amis.'],
      requiredKeyword: 'vais',
      verbHint: 'je vais + infinitif',
      explanation: 'Utilisez « je vais » + un verbe à l’infinitif.',
    },
    {
      questionText: 'Tu es déjà à l’hôtel ?',
      modelAudioText: "Oui, je viens d'arriver il y a cinq minutes !",
      modelAnswers: ["Oui, je viens d'arriver.", 'Oui, je viens de déposer ma valise.'],
      requiredKeyword: 'viens',
      verbHint: 'je viens de / d’ + infinitif',
      explanation: 'Passé récent : « je viens d’arriver ».',
    },
    {
      questionText: 'Vous allez voyager en avion cet été ?',
      modelAudioText: 'Non, nous ne allons pas... Non, nous n’allons pas prendre l’avion, nous allons prendre le train.',
      modelAnswers: ['Oui, nous allons prendre le train.', "Non, nous n'allons pas voyager en avion."],
      requiredKeyword: 'allons',
      verbHint: 'nous allons / nous n’allons pas',
      explanation: 'Attention à l’élision : « nous n’allons pas » !',
    },
  ],
});
