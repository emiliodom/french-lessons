export interface CircuitStop {
  id: string;
  city: string;
  color: 'orange' | 'teal' | 'magenta';
  cards: Array<{
    day: string;
    text: string;
    transport?: string;
  }>;
}

export const PAOLA_CIRCUIT: CircuitStop[] = [
  {
    id: 'aix',
    city: 'AIX-EN-PROVENCE',
    color: 'orange',
    cards: [
      { day: 'Vendredi', text: 'Visiter le centre-ville' },
    ],
  },
  {
    id: 'salon',
    city: 'SALON-DE-PROVENCE',
    color: 'teal',
    cards: [
      { day: 'Samedi', text: 'Admirer les champs de lavande, à vélo', transport: 'à vélo' },
      {
        day: 'Samedi / Dimanche',
        text: 'Donner rendez-vous à Mathilde pour aller à Avignon en covoiturage',
        transport: 'en covoiturage',
      },
    ],
  },
  {
    id: 'avignon',
    city: 'AVIGNON',
    color: 'magenta',
    cards: [
      { day: 'Dimanche', text: 'Demander à Mathilde des conseils pour visiter Avignon' },
      { day: 'Lundi', text: 'Découvrir le Palais des Papes' },
      { day: 'Lundi', text: 'Inviter Mathilde pour prendre l’apéritif' },
    ],
  },
];

export const ACT1A_QUESTIONS = [
  {
    id: '1a-1',
    prompt: '1. Quelles sont les villes que Paola visite dans son circuit ?',
    requiredGroups: [['aix'], ['salon'], ['avignon']],
    modelAnswer: 'Elle visite Aix-en-Provence, Salon-de-Provence et Avignon.',
  },
  {
    id: '1a-2',
    prompt: '2. Combien de jours dure son circuit ?',
    requiredGroups: [['4', 'quatre']],
    modelAnswer: 'Son circuit dure quatre jours (du vendredi au lundi).',
  },
  {
    id: '1a-3',
    prompt: '3. Quels sont les moyens de transport qu’elle utilise ?',
    requiredGroups: [['velo', 'vélo'], ['covoiturage', 'voiture']],
    modelAnswer: 'Elle utilise le vélo et le covoiturage.',
  },
  {
    id: '1a-4',
    prompt: '4. Paola rencontre qui à Salon-de-Provence ?',
    requiredGroups: [['mathilde']],
    modelAnswer: 'Elle rencontre Mathilde à Salon-de-Provence.',
  },
];

export const ACT1B_PROMPTS = [
  {
    id: '1b-1b',
    label: '1b. Mathilde (Dimanche) :',
    hint: 'Utilisez un pronom COI (lui) pour parler de Mathilde (demander des conseils).',
    requiredGroups: [['dimanche'], ['conseil', 'avignon']],
    preferredPronouns: ['lui'],
    modelAnswer: 'Dimanche, Paola lui demande des conseils pour visiter Avignon.',
  },
  {
    id: '1b-1c',
    label: '1c. Mathilde (Lundi) :',
    hint: 'Attention ! « inviter quelqu’un » est un COD (l’invite) !',
    requiredGroups: [['lundi'], ['invite', 'aperitif', 'apéritif']],
    preferredPronouns: ["l'"],
    modelAnswer: 'Lundi, Paola l’invite à Avignon pour prendre l’apéritif.',
  },
  {
    id: '1b-2',
    label: '2. Le centre-ville d’Aix-en-Provence :',
    hint: 'Utilisez un pronom COD (le) + jour.',
    requiredGroups: [['vendredi'], ['visite']],
    preferredPronouns: ['le'],
    modelAnswer: 'Vendredi, Paola le visite.',
  },
  {
    id: '1b-3',
    label: '3. Les champs de lavande :',
    hint: 'Utilisez un pronom COD pluriel (les) + jour + lieu + moyen de transport.',
    requiredGroups: [['samedi'], ['admire', 'voit', 'visite'], ['velo', 'vélo']],
    preferredPronouns: ['les'],
    modelAnswer: 'Samedi, Paola les admire à Salon-de-Provence, à vélo.',
  },
  {
    id: '1b-4',
    label: '4. Le Palais des Papes :',
    hint: 'Utilisez un pronom COD (le) + jour + lieu.',
    requiredGroups: [['lundi'], ['decouvre', 'découvre', 'visite']],
    preferredPronouns: ['le'],
    modelAnswer: 'Lundi, Paola le découvre à Avignon.',
  },
];

export const ACT2_INTRUS = [
  {
    id: '2-1',
    items: ['une application', 'un site', 'un guide'],
    correctIndex: 2,
    reason: '« une application » et « un site » sont numériques ; « un guide » est un livre ou une personne.',
  },
  {
    id: '2-2',
    items: ['le covoiturage', 'le bus', 'le train'],
    correctIndex: 0,
    reason: '« le bus » et « le train » sont des transports en commun ; « le covoiturage » est une voiture partagée.',
  },
  {
    id: '2-3',
    items: ['les embouteillages', 'la pollution', 'le vélo'],
    correctIndex: 2,
    reason: '« les embouteillages » et « la pollution » sont des problèmes de circulation ; « le vélo » est écologique.',
  },
  {
    id: '2-4',
    items: ['l’histoire', 'la détente', 'les arts'],
    correctIndex: 1,
    reason: '« l’histoire » et « les arts » concernent la culture ; « la détente » concerne le repos.',
  },
  {
    id: '2-5',
    items: ['un château', 'une église', 'un parc'],
    correctIndex: 2,
    reason: '« un château » et « une église » sont des monuments ; « un parc » est un espace vert.',
  },
  {
    id: '2-6',
    items: ['un théâtre', 'une randonnée', 'un musée'],
    correctIndex: 1,
    reason: '« un théâtre » et « un musée » sont des lieux culturels ; « une randonnée » est une activité sportive de plein air.',
  },
];

export const ACT3_PREFERENCES = [
  { id: 1, label: 'voyager moins cher' },
  { id: 2, label: 'loger chez l’habitant' },
  { id: 3, label: 'rencontrer des gens' },
  { id: 4, label: 'organiser seul son voyage' },
  { id: 5, label: 'faire du covoiturage' },
  { id: 6, label: 'découvrir la gastronomie française' },
  { id: 7, label: 'faire des activités culturelles' },
  { id: 8, label: 'faire des activités sportives' },
];

export const ACT3_ANSWER_KEY = {
  jose: [1, 3, 4, 5, 7],
  caterina: [2, 3, 6, 8],
};

export const ACT4_VERBS = [
  { verb: 'donner', cod: true, coi: true, isExample: true, note: 'donner quelque chose (COD) à quelqu’un (COI)' },
  { verb: 'détester', cod: true, coi: false, note: 'détester quelque chose / quelqu’un (COD)' },
  { verb: 'rencontrer', cod: true, coi: false, note: 'rencontrer quelqu’un (COD — sans « à » !)' },
  { verb: 'prendre', cod: true, coi: false, note: 'prendre quelque chose (COD)' },
  { verb: 'avoir', cod: true, coi: false, note: 'avoir quelque chose (COD)' },
  { verb: 'conseiller', cod: true, coi: true, note: 'conseiller quelque chose (COD) à quelqu’un (COI)' },
  { verb: 'voir', cod: true, coi: false, note: 'voir quelqu’un / quelque chose (COD)' },
  { verb: 'choisir', cod: true, coi: false, note: 'choisir quelque chose (COD)' },
  { verb: 'téléphoner', cod: false, coi: true, note: 'téléphoner à quelqu’un (COI uniquement)' },
  { verb: 'écrire', cod: true, coi: true, note: 'écrire quelque chose (COD) à quelqu’un (COI)' },
  { verb: 'expliquer', cod: true, coi: true, note: 'expliquer quelque chose (COD) à quelqu’un (COI)' },
];

export const ACT5_PROMPTS = [
  {
    id: 'act5-1',
    audio: '/audio/prep/act5-p1.mp3',
    partnerQuestion: 'Tu choisis l’avion ou le train quand tu pars en vacances ?',
    suggestedVerbs: 'choisir (COD)',
  },
  {
    id: 'act5-2',
    audio: '/audio/prep/act5-p2.mp3',
    partnerQuestion: 'Tu téléphones à ta famille tous les jours en voyage ?',
    suggestedVerbs: 'téléphoner à (COI)',
  },
  {
    id: 'act5-3',
    audio: '/audio/prep/act5-p3.mp3',
    partnerQuestion: 'Tu prends toujours un guide touristique dans ton sac ?',
    suggestedVerbs: 'prendre (COD)',
  },
  {
    id: 'act5-4',
    audio: '/audio/prep/act5-p4.mp3',
    partnerQuestion: 'Tu conseilles ta ville aux touristes que tu rencontres ?',
    suggestedVerbs: 'conseiller à / rencontrer (COI / COD)',
  },
];

export interface DialogueBlank {
  id: string;
  number: number;
  before: string;
  after: string;
  accepted: string[];
  modelAnswer: string;
  expectedPronoun: string;
  explanation: string;
  skill: 'cod-pronouns' | 'coi-pronouns' | 'word-order';
}

export const ACT6_DIALOGUE_LINES: Array<{
  speaker: 'Charles' | 'Sandra';
  segments: Array<string | DialogueBlank>;
}> = [
  {
    speaker: 'Charles',
    segments: ['— Sandra, tu as l’application de covoiturage sur ton téléphone ?'],
  },
  {
    speaker: 'Sandra',
    segments: [
      '— Oui, je ',
      {
        id: '6-1',
        number: 1,
        before: 'Oui, je ',
        after: 'ai.',
        accepted: ["l'", 'l'],
        modelAnswer: "l'",
        expectedPronoun: "l'",
        explanation: '« l’application » (COD) + verbe « ai » commençant par une voyelle → « l’ ».',
        skill: 'cod-pronouns',
      },
      ' ai.',
    ],
  },
  {
    speaker: 'Charles',
    segments: ['— Tu téléphones à notre premier conducteur demain ?'],
  },
  {
    speaker: 'Sandra',
    segments: [
      '— Non, je ',
      {
        id: '6-2',
        number: 2,
        before: 'Non, je ',
        after: ' téléphonerai ce soir !',
        accepted: ['lui'],
        modelAnswer: 'lui',
        expectedPronoun: 'lui',
        explanation: '« téléphoner à notre premier conducteur » = COI singulier → « lui ».',
        skill: 'coi-pronouns',
      },
      ' téléphonerai ce soir ! Je lui donne ton numéro de téléphone aussi ?',
    ],
  },
  {
    speaker: 'Charles',
    segments: [
      '— Oui, donne-',
      {
        id: '6-3',
        number: 3,
        before: 'Oui, donne-',
        after: ' mon numéro et mon adresse !',
        accepted: ['lui'],
        modelAnswer: 'lui',
        expectedPronoun: 'lui',
        explanation: 'Impératif affirmatif + « donner à notre conducteur » (COI singulier) → « donne-lui ».',
        skill: 'word-order',
      },
      ' mon numéro et mon adresse !',
    ],
  },
  {
    speaker: 'Charles',
    segments: ['— Et c’est toi qui prends les cartes pour le trajet ?'],
  },
  {
    speaker: 'Sandra',
    segments: [
      '— Oui, je ',
      {
        id: '6-4',
        number: 4,
        before: 'Oui, je ',
        after: ' prends tout de suite pour les mettre dans mon sac.',
        accepted: ['les'],
        modelAnswer: 'les',
        expectedPronoun: 'les',
        explanation: '« les cartes » = COD pluriel → « les » (Note : le manuel a oublié d’écrire « les » dans la consigne, bravo !).',
        skill: 'cod-pronouns',
      },
      ' prends tout de suite pour les mettre dans mon sac. Tu vois mon sac à dos ?',
    ],
  },
  {
    speaker: 'Charles',
    segments: [
      '— Oui, je ',
      {
        id: '6-5',
        number: 5,
        before: 'Oui, je ',
        after: ' vois : il est sur la chaise.',
        accepted: ['le'],
        modelAnswer: 'le',
        expectedPronoun: 'le',
        explanation: '« mon sac à dos » = COD masculin singulier → « le ».',
        skill: 'cod-pronouns',
      },
      ' vois : il est sur la chaise. J’envoie un mail à Lise et Damien pour leur expliquer notre voyage ?',
    ],
  },
  {
    speaker: 'Sandra',
    segments: ['— Non, Facebook c’est mieux pour prévenir tout le monde. Écris un message.'],
  },
  {
    speaker: 'Charles',
    segments: [
      '— D’accord, je ',
      {
        id: '6-6',
        number: 6,
        before: 'D’accord, je ',
        after: ' écris et tu téléphones à tes parents.',
        accepted: ['leur', "l'"],
        modelAnswer: 'leur',
        expectedPronoun: 'leur',
        explanation: '« écrire à Lise et Damien » = COI pluriel → « leur » (ou « l’ » si vous remplacez « un message »).',
        skill: 'coi-pronouns',
      },
      ' écris et tu téléphones à tes parents.',
    ],
  },
  {
    speaker: 'Sandra',
    segments: [
      '— Tu as raison, je ',
      {
        id: '6-7',
        number: 7,
        before: 'Tu as raison, je ',
        after: ' téléphone parce qu’ils n’ont pas Facebook.',
        accepted: ['leur'],
        modelAnswer: 'leur',
        expectedPronoun: 'leur',
        explanation: '« téléphoner à tes parents » = COI pluriel → « leur » (jamais « leurs » !).',
        skill: 'coi-pronouns',
      },
      ' téléphone parce qu’ils n’ont pas Facebook.',
    ],
  },
];

export const ACT8_TURNS = [
  {
    id: '8-1',
    turn: 1,
    startTime: 8.5,
    endTime: 20.5,
    promptLabel: 'Tour 1 — Demande d’aide (francevoyage.com)',
    transcript:
      '« Salut ! Je prépare mes vacances et je voudrais utiliser le site francevoyage.com. Je sais que tu le connais bien. Est-ce que tu peux m’aider ? »',
    hint: 'Acceptez d’aider votre ami (ex. : Oui, bien sûr ! Je peux t’aider / Je le connais bien).',
    preferredPronouns: ["t'", 'le'],
    modelAnswer: 'Oui, bien sûr ! Je le connais très bien, je peux t’aider avec plaisir.',
  },
  {
    id: '8-2',
    turn: 2,
    startTime: 27.0,
    endTime: 31.5,
    promptLabel: 'Tour 2 — Choisir le lieu',
    transcript: '« Je choisis le lieu en France ou en Europe ? »',
    hint: 'Répondez en utilisant un pronom COD (le) pour « le lieu ».',
    preferredPronouns: ['le'],
    modelAnswer: 'Tu le choisis en France, c’est un site spécialisé sur la France !',
  },
  {
    id: '8-3',
    turn: 3,
    startTime: 38.0,
    endTime: 41.8,
    promptLabel: 'Tour 3 — Sélectionner la durée',
    transcript: '« Et je sélectionne la durée que je veux ? »',
    hint: 'Répondez avec le pronom COD féminin (la) pour « la durée ».',
    preferredPronouns: ['la'],
    modelAnswer: 'Oui, tu la sélectionnes selon tes vacances (un week-end, une semaine…).',
  },
  {
    id: '8-4',
    turn: 4,
    startTime: 49.0,
    endTime: 58.5,
    promptLabel: 'Tour 4 — Activités adaptées',
    transcript: '« Et il propose des activités adaptées à la destination ? »',
    hint: 'Confirmez en parlant des activités (les / en) ou du site (il).',
    preferredPronouns: ['les', 'en'],
    modelAnswer: 'Oui, il propose beaucoup d’activités culturelles et sportives, tu peux les choisir facilement !',
  },
  {
    id: '8-5',
    turn: 5,
    startTime: 60.4,
    endTime: 65.5,
    promptLabel: 'Tour 5 — Conseiller un autre site',
    transcript: '« Merci, c’est super. Tu me conseilles un autre site ? »',
    hint: 'Utilisez « Je te conseille… » (COI « te ») pour recommander un site ou une application.',
    preferredPronouns: ['te'],
    modelAnswer: 'Oui, je te conseille BlaBlaCar pour le covoiturage ou le site du Routard !',
  },
];
