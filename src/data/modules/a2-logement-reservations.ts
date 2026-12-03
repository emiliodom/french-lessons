import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A2_LOGEMENT = buildStandaloneModule({
  id: 'a2-logement-reservations',
  slug: 'logement-reservations-imprevus',
  title: 'Réserver un logement & gérer un imprévu',
  subtitle: 'Chambre d’hôtes, hôtel, équipements et petites réclamations polies',
  level: 'A2',
  levelTag: 'A2 · LIVE',
  category: 'Vie Quotidienne & Voyages',
  duration: '25 min',
  objective:
    'Réserver un hébergement en précisant vos dates/besoins et signaler poliment un problème sur place.',
  skill: 'production',
  concept: {
    badge: 'Voyage Pratique A2',
    title: 'Réserver clairement + signaler un souci avec tact',
    summary:
      'En voyage, savoir vérifier les détails d’une réservation et expliquer un problème calmement vous rend 100% autonome.',
    formula: 'Je voudrais réserver… du [jour] au [jour]  |  Excusez-moi, il y a un problème avec…',
    bullets: [
      'Dates : « pour trois nuits, du vendredi au lundi ».',
      'Vérifier les services : « Le petit-déjeuner est compris ? », « Y a-t-il un parking / le wifi ? »',
      'Gérer un imprévu : « Le chauffage ne fonctionne pas », « Serait-il possible de changer de chambre ? »',
    ],
    tip: '« Compris » = inclus dans le prix (« Le petit-déjeuner est compris dans le tarif ? »).',
    audioText:
      "Bonjour, je voudrais réserver une chambre double pour deux nuits, du samedi au lundi. Est-ce que le petit-déjeuner est compris ?",
  },
  choices: [
    {
      prompt: 'Comment demander si le petit-déjeuner est inclus dans le prix de la chambre ?',
      options: [
        'Le petit-déjeuner est compris ?',
        'Le petit-déjeuner est terminé ?',
        'Le petit-déjeuner est fermé ?',
      ],
      correctIndex: 0,
      explanation: '« compris » signifie inclus dans le tarif.',
    },
    {
      prompt: 'La climatisation ne marche pas. Quelle phrase est la plus naturelle à la réception ?',
      options: [
        'La climatisation est morte.',
        'Excusez-moi, la climatisation ne fonctionne pas dans ma chambre.',
        'Je déteste la climatisation.',
      ],
      correctIndex: 1,
      explanation: '« ne fonctionne pas » (ou « ne marche pas ») + « Excusez-moi » est poli et précis.',
    },
    {
      prompt: 'Comment indiquer une durée du 10 au 13 juillet ?',
      options: ['pour trois nuits, du 10 au 13 juillet', 'dans trois nuits, de 10 à 13', 'avec trois nuits'],
      correctIndex: 0,
      explanation: 'Pour un intervalle de dates, on utilise « du … au … ».',
    },
    {
      prompt: 'Qu’est-ce qu’une « chambre d’hôtes » en France ?',
      options: [
        'Une chambre chez l’habitant, souvent avec petit-déjeuner',
        'Une tente de camping',
        'Un wagon de train',
      ],
      correctIndex: 0,
      explanation: 'Une chambre d’hôtes correspond au B&B (loger chez l’habitant).',
    },
  ],
  typed: [
    {
      prompt: 'Complétez les dates de réservation :',
      context: 'Je voudrais réserver une chambre ___ vendredi ___ dimanche.',
      placeholder: 'du ... au ...',
      accepted: ['du vendredi au dimanche', 'du / au', 'du au'],
      modelAnswer: 'du vendredi au dimanche',
      explanation: 'Intervalle de jours : « du [jour] au [jour] ».',
    },
    {
      prompt: 'Signalez un problème technique :',
      context: 'Excusez-moi, le wifi ne ___ pas dans ma chambre.',
      placeholder: 'fonctionne / marche',
      accepted: ['fonctionne', 'marche', 'le wifi ne fonctionne pas', 'le wifi ne marche pas'],
      modelAnswer: 'fonctionne',
      explanation: '« ne fonctionne pas » ou « ne marche pas ».',
    },
    {
      prompt: 'Demandez poliment une solution :',
      context: 'Est-ce qu’il serait ___ de changer de chambre ?',
      placeholder: 'possible',
      accepted: ['possible', "est-ce qu'il serait possible"],
      modelAnswer: 'possible',
      explanation: '« Est-ce qu’il serait possible de… » est très apprécié en France.',
    },
    {
      prompt: 'Demandez l’heure de départ :',
      context: 'À quelle ___ devons-nous rendre la clé demain ?',
      placeholder: 'heure',
      accepted: ['heure', 'à quelle heure'],
      modelAnswer: 'heure',
      explanation: '« À quelle heure… ? » pour vérifier le check-out.',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la demande de réservation :',
      transcript: 'Je voudrais réserver une chambre pour deux nuits.',
      accepted: ['je voudrais réserver une chambre pour deux nuits'],
      explanation: 'Formule standard de réservation.',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la question entendue :',
      transcript: 'Est-ce que le petit-déjeuner est compris ?',
      accepted: ['est-ce que le petit-déjeuner est compris', 'est-ce que le petit déjeuner est compris'],
      explanation: 'Question essentielle à l’hôtel.',
    },
    {
      prompt: 'Écoute aveugle #3 — Écrivez la réclamation polie :',
      transcript: 'Excusez-moi, il y a un problème avec la clé.',
      accepted: ['excusez-moi, il y a un problème avec la clé', 'excusez-moi il y a un problème avec la clé'],
      explanation: 'Signaler un souci poliment à la réception.',
    },
  ],
  simulator: [
    {
      questionText: 'Hôtel de la Gare, bonjour ! Pour combien de nuits souhaitez-vous réserver ?',
      modelAudioText: 'Bonjour ! Je voudrais réserver une chambre double pour trois nuits.',
      modelAnswers: ['Je voudrais réserver pour deux nuits.', 'Pour trois nuits, du vendredi au lundi.'],
      requiredKeyword: 'nuits',
      verbHint: 'pour [nombre] nuits',
      explanation: 'Indiquez clairement le nombre de nuits.',
    },
    {
      questionText: 'Avez-vous une question sur les services de l’hôtel ?',
      modelAudioText: 'Oui, est-ce que le petit-déjeuner est compris dans le prix ?',
      modelAnswers: ['Est-ce que le petit-déjeuner est compris ?', 'Avez-vous le wifi gratuit ?'],
      requiredKeyword: 'est-ce',
      verbHint: 'Est-ce que... / Avez-vous...',
      explanation: 'Posez une question claire sur le petit-déjeuner, le wifi ou le parking.',
    },
    {
      questionText: 'Tout se passe bien dans votre chambre ?',
      modelAudioText: 'Excusez-moi, le wifi ne fonctionne pas très bien dans ma chambre.',
      modelAnswers: ['Oui, tout est parfait, merci !', 'Excusez-moi, le chauffage ne fonctionne pas.'],
      requiredKeyword: 'chambre',
      verbHint: 'dans ma chambre / tout est parfait',
      explanation: 'Répondez poliment pour confirmer ou signaler un petit souci.',
    },
  ],
});
