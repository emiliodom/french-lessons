import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_B1_DOUBLE_PRONOMS = buildStandaloneModule({
  id: 'b1-double-pronoms',
  slug: 'ordre-des-doubles-pronoms',
  title: 'Ordre des doubles pronoms',
  subtitle: 'me le · le lui · leur en · donne-le-moi ! (La suite directe du module COD/COI)',
  level: 'B1',
  levelTag: 'B1 · LIVE',
  category: 'Grammaire & Pronoms',
  duration: '30 min',
  objective:
    'Combiner deux pronoms dans la même phrase sans hésiter sur l’ordre exact (avant le verbe et à l’impératif).',
  skill: 'word-order',
  concept: {
    badge: 'Doubles Pronoms B1',
    title: 'La pyramide d’ordre : [me/te/nous/vous] → [le/la/les] → [lui/leur] → [y] → [en]',
    summary:
      'Une fois COD et COI maîtrisés, vous pouvez remplacer DEUX compléments à la fois ! L’ordre suit toujours le même tableau.',
    formula: '(1) me/te/nous/vous  →  (2) le/la/les  →  (3) lui/leur  →  (4) y  →  (5) en',
    bullets: [
      '1 + 2 : Tu me donnes ton numéro ? → Oui, je te le donne.',
      '2 + 3 : Tu donnes ton numéro à Paul ? → Oui, je le lui donne. (COD avant lui/leur !)',
      '3 + 5 : Tu parles de ton projet à tes amis ? → Oui, je leur en parle.',
      'Impératif affirmatif : COD d’abord ! → Donne-le-moi ! / Explique-la-lui !',
    ],
    tip: 'Retenez le contraste : « il ME LE donne » (1+2) mais « il LE LUI donne » (2+3) !',
    audioText:
      "Tu donnes ton adresse à Mathilde ? — Oui, je la lui donne ce soir, et je t'en parle demain !",
  },
  choices: [
    {
      prompt: '« Tu donnes ton numéro au conducteur ? — Oui, je ___ donne. »',
      options: ['lui le', 'le lui', 'la lui', 'leur le'],
      correctIndex: 1,
      explanation: 'Colonne 2 (le) passe toujours AVANT colonne 3 (lui) → « je le lui donne ».',
    },
    {
      prompt: '« Tu m’envoies les photos ce soir ? — Oui, je ___ envoie ! »',
      options: ['les te', 'te les', 'te leur', 'les toi'],
      correctIndex: 1,
      explanation: 'Colonne 1 (te) passe toujours AVANT colonne 2 (les) → « je te les envoie ».',
    },
    {
      prompt: '« Tu parles de ce voyage à tes parents ? — Oui, je ___ parle souvent. »',
      options: ['en leur', 'leur en', 'les en', 'y leur'],
      correctIndex: 1,
      explanation: 'Colonne 3 (leur) passe avant colonne 5 (en) → « je leur en parle ».',
    },
    {
      prompt: 'Impératif affirmatif : « Ce guide est génial ! Prête-___ ! » (prêter le guide à moi)',
      options: ['moi-le', 'le-moi', 'me-le', 'lui-le'],
      correctIndex: 1,
      explanation: 'À l’impératif affirmatif, le COD passe toujours en premier : « Prête-le-moi ! »',
    },
  ],
  typed: [
    {
      prompt: 'Remplacez les deux compléments :',
      context: 'Tu expliques l’itinéraire (le) à Marc (lui) ? → Oui, je ___ explique.',
      placeholder: 'le lui',
      accepted: ['le lui', 'oui, je le lui explique', 'je le lui explique'],
      modelAnswer: 'le lui',
      explanation: 'COD « le » avant COI « lui » → « je le lui explique ».',
    },
    {
      prompt: 'Remplacez les deux compléments :',
      context: 'Il nous prête sa voiture (la) ? → Oui, il ___ prête.',
      placeholder: 'nous la',
      accepted: ['nous la', 'oui, il nous la prête', 'il nous la prête'],
      modelAnswer: 'nous la',
      explanation: 'Colonne 1 (« nous ») avant colonne 2 (« la ») → « il nous la prête ».',
    },
    {
      prompt: 'Remplacez à la négation :',
      context: 'Tu donnes les clés (les) aux voisins (leur) ? → Non, je ne ___ donne pas.',
      placeholder: 'les leur',
      accepted: ['les leur', 'non, je ne les leur donne pas', 'je ne les leur donne pas'],
      modelAnswer: 'les leur',
      explanation: 'COD « les » avant COI « leur » à l’intérieur de « ne … pas ».',
    },
    {
      prompt: 'Formez l’impératif affirmatif (avec traits d’union !) :',
      context: 'Donne le billet à moi ! → Donne-...',
      placeholder: 'le-moi',
      accepted: ['le-moi', 'donne-le-moi'],
      modelAnswer: 'donne-le-moi',
      explanation: 'Impératif affirmatif : verbe + COD + moi → « donne-le-moi ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la phrase avec double pronom :',
      transcript: 'Oui, je le lui donne ce soir.',
      accepted: ['oui, je le lui donne ce soir', 'oui je le lui donne ce soir'],
      explanation: 'Ordre 2 + 3 : « le lui ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la phrase entendue :',
      transcript: 'Elle nous les envoie par mail.',
      accepted: ['elle nous les envoie par mail'],
      explanation: 'Ordre 1 + 2 : « nous les ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Écrivez la phrase entendue :',
      transcript: 'Je leur en parle demain matin.',
      accepted: ['je leur en parle demain matin'],
      explanation: 'Ordre 3 + 5 : « leur en ».',
    },
  ],
  simulator: [
    {
      questionText: 'Tu donnes ton numéro de téléphone à Paul ?',
      modelAudioText: 'Oui, je le lui donne tout de suite !',
      modelAnswers: ['Oui, je le lui donne.', 'Non, je ne le lui donne pas.'],
      requiredKeyword: 'le lui',
      verbHint: 'je le lui donne',
      explanation: 'Remplacez « ton numéro » (le) + « à Paul » (lui) → « le lui ».',
    },
    {
      questionText: 'Tu peux me prêter tes cartes de la région ?',
      modelAudioText: 'Bien sûr, je te les prête avec plaisir !',
      modelAnswers: ['Oui, je te les prête.', 'Bien sûr, je te les prête !'],
      requiredKeyword: 'te les',
      verbHint: 'je te les prête',
      explanation: '« te » (colonne 1) avant « les » (colonne 2) → « je te les prête ».',
    },
    {
      questionText: 'Tu parles de ce site à tes amis ?',
      modelAudioText: 'Oui, je leur en parle souvent.',
      modelAnswers: ['Oui, je leur en parle.', 'Non, je ne leur en parle pas.'],
      requiredKeyword: 'leur en',
      verbHint: 'je leur en parle',
      explanation: '« à tes amis » (leur) + « de ce site » (en) → « leur en ».',
    },
  ],
});
