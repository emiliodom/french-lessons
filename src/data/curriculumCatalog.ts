export type CefrLevel = 'A1' | 'A2' | 'B1';

export type SubjectCategory =
  | 'Grammaire & Pronoms'
  | 'Temps & Verbes'
  | 'Vie Quotidienne & Voyages'
  | 'Communication & Débats'
  | 'Écoute & Phonétique';

export interface StandaloneAudioScript {
  id: string;
  voice: 'Thomas' | 'Amélie';
  rate: number;
  text: string;
}

export interface StandaloneSubjectSpec {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  level: CefrLevel;
  levelTag: string;
  category: SubjectCategory;
  status: 'live' | 'ready-to-build';
  duration: string;
  objective: string;
  keyRules: string[];
  audioScripts: StandaloneAudioScript[];
  sampleDrills: Array<{ prompt: string; expected: string }>;
}

export const CURRICULUM_SUBJECTS: StandaloneSubjectSpec[] = [
  // ================= A1 (6 subjects) =================
  {
    id: 'a1-articles-genre',
    slug: 'articles-genre-partitifs',
    title: 'Articles définis, indéfinis & partitifs',
    subtitle: 'le / la / les · un / une / des · du / de la / de l’',
    level: 'A1',
    levelTag: 'A1',
    category: 'Grammaire & Pronoms',
    status: 'ready-to-build',
    duration: '20 min',
    objective: 'Choisir le bon article pour parler de nourriture, d’objets et de quantités (y compris à la négation : pas de).',
    keyRules: [
      'Défini (le/la/l’/les) = chose précise ou goût général (J’aime le café).',
      'Partitif (du/de la/de l’/des) = quantité non comptable (Je bois du café).',
      'Négation : un/une/du/de la/des deviennent « de / d’ » (Je ne bois pas de café).',
    ],
    audioScripts: [
      { id: 'a1-art-1', voice: 'Amélie', rate: 155, text: "Le matin, je prends du pain, de la confiture et un café." },
      { id: 'a1-art-2', voice: 'Thomas', rate: 155, text: "Je n'aime pas le thé, mais je bois de l'eau." },
      { id: 'a1-art-3', voice: 'Amélie', rate: 155, text: "Tu veux du fromage ? Non merci, je ne mange pas de fromage." },
    ],
    sampleDrills: [
      { prompt: 'Je voudrais ___ eau minérale, s’il vous plaît.', expected: "de l'" },
      { prompt: 'Non, je ne prends pas ___ sucre.', expected: 'de' },
    ],
  },
  {
    id: 'a1-present-essentiel',
    slug: 'present-verbes-essentiels',
    title: 'Présent : -er + être, avoir, aller, faire',
    subtitle: 'Automatiser les 4 verbes moteurs et les terminaisons -er à l’oral',
    level: 'A1',
    levelTag: 'A1',
    category: 'Temps & Verbes',
    status: 'ready-to-build',
    duration: '25 min',
    objective: 'Conjuguer sans hésiter au présent dans les situations quotidiennes (se présenter, dire où l’on va, parler de ses activités).',
    keyRules: [
      'Verbes en -er : -e, -es, -e, -ons, -ez, -ent (e/es/e/ent se prononcent pareil !).',
      'être (suis/es/est/sommes/êtes/sont) & avoir (ai/as/a/avons/avez/ont).',
      'aller (vais/vas/va/allons/allez/vont) & faire (fais/fais/fait/faisons/faites/font).',
    ],
    audioScripts: [
      { id: 'a1-pres-1', voice: 'Thomas', rate: 155, text: "Je suis étudiant, j'habite à Lyon et je fais du sport le samedi." },
      { id: 'a1-pres-2', voice: 'Amélie', rate: 155, text: "Nous allons au marché et vous faites un gâteau ce soir ?" },
    ],
    sampleDrills: [
      { prompt: 'Nous ___ (aller) à la gare à pied.', expected: 'allons' },
      { prompt: 'Vous ___ (faire) du vélo le dimanche ?', expected: 'faites' },
    ],
  },
  {
    id: 'a1-futur-proche-passe-recent',
    slug: 'futur-proche-passe-recent',
    title: 'Futur proche & Passé récent',
    subtitle: 'aller + infinitif · venir de + infinitif',
    level: 'A1',
    levelTag: 'A1',
    category: 'Temps & Verbes',
    status: 'ready-to-build',
    duration: '20 min',
    objective: 'Parler de ce qui vient d’arriver et de vos projets immédiats avec deux structures ultra-simples.',
    keyRules: [
      'Futur proche = aller (présent) + infinitif : Je vais prendre le train.',
      'Passé récent = venir (présent) + de/d’ + infinitif : Je viens d’arriver.',
      'Négation autour du premier verbe : Je ne vais pas partir.',
    ],
    audioScripts: [
      { id: 'a1-fp-1', voice: 'Amélie', rate: 158, text: "Je viens d'arriver à Bordeaux et je vais visiter le centre-ville." },
      { id: 'a1-fp-2', voice: 'Thomas', rate: 158, text: "Ils ne vont pas prendre la voiture, ils viennent d'acheter des billets de train." },
    ],
    sampleDrills: [
      { prompt: 'Je ___ (arriver, passé récent) à l’hôtel.', expected: "viens d'arriver" },
      { prompt: 'Nous ___ (visiter, futur proche) le musée.', expected: 'allons visiter' },
    ],
  },
  {
    id: 'a1-cafe-restaurant',
    slug: 'au-cafe-et-au-restaurant',
    title: 'Au café & au restaurant',
    subtitle: 'Commander poliment, demander l’addition, exprimer ses préférences',
    level: 'A1',
    levelTag: 'A1',
    category: 'Vie Quotidienne & Voyages',
    status: 'ready-to-build',
    duration: '20 min',
    objective: 'Gérer une commande complète au restaurant en français naturel et poli (« Je voudrais… », « L’addition, s’il vous plaît »).',
    keyRules: [
      'Politesse : « Je voudrais… » / « Je vais prendre… » (jamais « Je veux » au serveur !).',
      'Vocabulaire clé : entrée, plat principal, dessert, carafe d’eau, addition.',
      'Allergies / préférences : « Sans viande », « Je suis végétarien(ne) ».',
    ],
    audioScripts: [
      { id: 'a1-rest-1', voice: 'Thomas', rate: 158, text: "Bonjour ! Vous avez choisi ? — Oui, je vais prendre la soupe à l'oignon et une carafe d'eau." },
      { id: 'a1-rest-2', voice: 'Amélie', rate: 158, text: "Excusez-moi, est-ce qu'on peut avoir l'addition, s'il vous plaît ?" },
    ],
    sampleDrills: [
      { prompt: 'Formule polie pour commander un croissant : « ___ un croissant. »', expected: 'Je voudrais' },
      { prompt: 'Demander la note à la fin du repas : « ___, s’il vous plaît. »', expected: "L'addition" },
    ],
  },
  {
    id: 'a1-ville-directions',
    slug: 'sorienter-en-ville-transports',
    title: 'S’orienter en ville & transports',
    subtitle: 'Tout droit, à gauche, au feu, prendre la ligne 4',
    level: 'A1',
    levelTag: 'A1',
    category: 'Vie Quotidienne & Voyages',
    status: 'ready-to-build',
    duration: '20 min',
    objective: 'Demander et comprendre un itinéraire simple en ville ainsi que les prépositions de lieu et de transport.',
    keyRules: [
      'Transports fermés = « en » (en bus, en métro, en train) ; ouverts = « à » (à pied, à vélo).',
      'Impératif d’itinéraire : Tournez à droite, continuez tout droit, traversez la place.',
      'Localisation : à côté de, en face de, entre, derrière, devant.',
    ],
    audioScripts: [
      { id: 'a1-dir-1', voice: 'Amélie', rate: 156, text: "Pour aller à la gare, continuez tout droit puis tournez à gauche après la boulangerie." },
      { id: 'a1-dir-2', voice: 'Thomas', rate: 156, text: "Le musée est en face du parc. Vous pouvez y aller à pied ou en tram." },
    ],
    sampleDrills: [
      { prompt: 'Je vais au travail ___ vélo.', expected: 'à' },
      { prompt: 'Nous partons à Marseille ___ train.', expected: 'en' },
    ],
  },
  {
    id: 'a1-liaisons-nasales',
    slug: 'liaisons-elisions-nasales',
    title: 'Liaisons, élisions & voyelles nasales',
    subtitle: 'Comprendre la vraie musique du français parlé (on / an / in)',
    level: 'A1',
    levelTag: 'A1–A2',
    category: 'Écoute & Phonétique',
    status: 'ready-to-build',
    duration: '20 min',
    objective: 'Reconnaître les liaisons obligatoires (les amis, nous avons) et distinguer les 3 voyelles nasales clés à l’oreille.',
    keyRules: [
      'Liaison obligatoire : déterminant + nom (les_amis), pronom + verbe (nous_avons, ils_ont).',
      'Élision : je/le/la/de/ne + voyelle → j’ai, l’hôtel, d’accord, n’est pas.',
      'Nasales : [ɔ̃] (bon, pont), [ɑ̃] (temps, dans), [ɛ̃] (pain, train).',
    ],
    audioScripts: [
      { id: 'a1-phon-1', voice: 'Thomas', rate: 150, text: "Les amis ont un bon pain dans le train." },
      { id: 'a1-phon-2', voice: 'Amélie', rate: 150, text: "Nous arrivons à l'hôtel demain matin à onze heures." },
    ],
    sampleDrills: [
      { prompt: 'Écrivez avec l’élision : « je + habite » →', expected: "j'habite" },
      { prompt: 'Où se trouve la liaison ? « ils ont » (son [z]) → Oui / Non', expected: 'Oui' },
    ],
  },

  // ================= A2 (6 subjects) =================
  {
    id: 'a2-cod-coi',
    slug: 'pronoms-cod-coi',
    title: 'Maîtrise des pronoms COD & COI',
    subtitle: 'le, la, l’, les · lui, leur · négation, impératif & écoute aveugle',
    level: 'A2',
    levelTag: 'A1–A2 · LIVE',
    category: 'Grammaire & Pronoms',
    status: 'live',
    duration: '45 min',
    objective: 'Ne plus répéter les noms à l’oral et répondre en temps réel en choisissant instantanément le bon pronom COD ou COI.',
    keyRules: [
      'COD (pas de « à ») : le, la, l’, les.',
      'COI (« à » + personne) : lui (singulier m./f.), leur (pluriel sans -s).',
      'Négation : ne + pronom + verbe + pas | Impératif affirmatif : donne-lui !',
    ],
    audioScripts: [
      { id: 'live-ref', voice: 'Thomas', rate: 160, text: "Module déjà complet et actif dans cette application (43 pistes audio !)." },
    ],
    sampleDrills: [
      { prompt: 'Tu téléphones à ta sœur ? — Oui, je ___ téléphone.', expected: 'lui' },
      { prompt: 'Tu as l’application ? — Oui, je ___ ai.', expected: "l'" },
    ],
  },
  {
    id: 'a2-pronoms-y-en',
    slug: 'pronoms-y-et-en',
    title: 'Les pronoms Y et EN',
    subtitle: 'Remplacer un lieu (y) ou une quantité / « de » (en)',
    level: 'A2',
    levelTag: 'A2',
    category: 'Grammaire & Pronoms',
    status: 'ready-to-build',
    duration: '25 min',
    objective: 'Utiliser « y » pour les lieux et « à + chose », et « en » pour les quantités (du, de la, un, trois, beaucoup de).',
    keyRules: [
      'Y = lieu (à Paris, en France, chez Paul) ou « à + chose » (Je pense à mes vacances → J’y pense).',
      'EN = quantité ou « de + chose » (Tu prends du café ? → Oui, j’en prends / J’en prends deux).',
      'Avec un nombre, on garde le nombre à la fin : « J’en ai trois. »',
    ],
    audioScripts: [
      { id: 'a2-ye-1', voice: 'Amélie', rate: 160, text: "Tu vas souvent à Nantes ? — Oui, j'y vais tous les étés." },
      { id: 'a2-ye-2', voice: 'Thomas', rate: 160, text: "Tu as des guides de voyage ? — Oui, j'en ai quatre chez moi." },
    ],
    sampleDrills: [
      { prompt: 'Tu vas en Bretagne cet été ? — Oui, j’___ vais !', expected: 'y' },
      { prompt: 'Tu bois du thé ? — Oui, j’___ bois tous les matins.', expected: 'en' },
    ],
  },
  {
    id: 'a2-passe-compose-avoir-etre',
    slug: 'passe-compose-avoir-vs-etre',
    title: 'Passé composé : avoir vs être',
    subtitle: 'Les 14 verbes de mouvement, les verbes pronominaux et l’accord',
    level: 'A2',
    levelTag: 'A2',
    category: 'Temps & Verbes',
    status: 'ready-to-build',
    duration: '30 min',
    objective: 'Raconter un voyage ou une journée passée en choisissant le bon auxiliaire et le bon participe passé.',
    keyRules: [
      'Majorité des verbes = AVOIR (j’ai visité, j’ai pris, j’ai vu).',
      'Mouvement / changement d’état (aller, venir, arriver, partir, entrer, sortir, rester…) + pronominaux (se lever) = ÊTRE.',
      'Avec ÊTRE, le participe passé s’accorde avec le sujet : Elle est partie, ils sont arrivés.',
    ],
    audioScripts: [
      { id: 'a2-pc-1', voice: 'Thomas', rate: 160, text: "Hier, je suis parti à huit heures, j'ai pris le train et je suis arrivé à midi." },
      { id: 'a2-pc-2', voice: 'Amélie', rate: 160, text: "Elle s'est levée tôt et elle a visité le quartier historique." },
    ],
    sampleDrills: [
      { prompt: 'Hier, Marie ___ (partir) à Avignon.', expected: 'est partie' },
      { prompt: 'Nous ___ (prendre) des photos magnifiques.', expected: 'avons pris' },
    ],
  },
  {
    id: 'a2-imparfait-vs-pc',
    slug: 'imparfait-vs-passe-compose',
    title: 'Imparfait vs Passé composé',
    subtitle: 'Le décor (imparfait) vs l’action soudaine (passé composé)',
    level: 'A2',
    levelTag: 'A2',
    category: 'Temps & Verbes',
    status: 'ready-to-build',
    duration: '30 min',
    objective: 'Combiner imparfait et passé composé pour raconter un souvenir de vacances vivant et naturel.',
    keyRules: [
      'Imparfait = décor, météo, âge, habitude passée (Il faisait beau, j’avais 20 ans).',
      'Passé composé = événement ponctuel qui fait avancer l’histoire (Tout à coup, le train s’est arrêté).',
      'Formation imparfait : radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient.',
    ],
    audioScripts: [
      { id: 'a2-imp-1', voice: 'Amélie', rate: 160, text: "Il faisait très chaud et nous marchions sur la plage quand il a commencé à pleuvoir." },
      { id: 'a2-imp-2', voice: 'Thomas', rate: 160, text: "Quand j'étais enfant, j'allais chez mes grands-parents chaque été." },
    ],
    sampleDrills: [
      { prompt: 'Il ___ (faire) beau quand nous sommes arrivés.', expected: 'faisait' },
      { prompt: 'Je dormais quand le téléphone ___ (sonner).', expected: 'a sonné' },
    ],
  },
  {
    id: 'a2-logement-reservations',
    slug: 'logement-reservations-imprevus',
    title: 'Réserver un logement & gérer un imprévu',
    subtitle: 'Chambre d’hôtes, hôtel, horaires et petites réclamations polies',
    level: 'A2',
    levelTag: 'A2',
    category: 'Vie Quotidienne & Voyages',
    status: 'ready-to-build',
    duration: '25 min',
    objective: 'Réserver une chambre par téléphone ou message et expliquer poliment un problème (wifi, chauffage, clé).',
    keyRules: [
      'Poser des questions précises : « Est-ce que le petit-déjeuner est compris ? »',
      'Signaler un problème poliment : « Excusez-moi, il y a un petit souci avec… »',
      'Proposer une solution : « Est-ce qu’il serait possible de changer de chambre ? »',
    ],
    audioScripts: [
      { id: 'a2-log-1', voice: 'Thomas', rate: 160, text: "Bonjour, je voudrais réserver une chambre double pour trois nuits, du vendredi au lundi." },
      { id: 'a2-log-2', voice: 'Amélie', rate: 160, text: "Excusez-moi, le code wifi ne fonctionne pas dans ma chambre. Pouvez-vous m'aider ?" },
    ],
    sampleDrills: [
      { prompt: 'Demander si le petit-déjeuner est inclus : « Le petit-déjeuner est ___ ? »', expected: 'compris' },
      { prompt: 'Formule polie : « Est-ce qu’il serait ___ de réserver pour deux nuits ? »', expected: 'possible' },
    ],
  },
  {
    id: 'a2-comparer-justifier',
    slug: 'comparer-et-justifier',
    title: 'Comparer & justifier un choix',
    subtitle: 'plus… que · moins… que · aussi… que · meilleur · parce que / car',
    level: 'A2',
    levelTag: 'A2',
    category: 'Communication & Débats',
    status: 'ready-to-build',
    duration: '25 min',
    objective: 'Comparer deux villes, deux transports ou deux logements et expliquer pourquoi on préfère une option.',
    keyRules: [
      'Adjectifs : plus / moins / aussi + adjectif + que (Le train est plus rapide que le bus).',
      'Irréguliers : bon → meilleur(e) ; bien → mieux.',
      'Justifier : parce que + phrase, grâce à + nom positif, à cause de + nom négatif.',
    ],
    audioScripts: [
      { id: 'a2-comp-1', voice: 'Amélie', rate: 162, text: "Le covoiturage est moins cher que le train, mais le train est plus confortable." },
      { id: 'a2-comp-2', voice: 'Thomas', rate: 162, text: "Je préfère cette chambre d'hôtes parce qu'elle est plus calme et le petit-déjeuner est meilleur." },
    ],
    sampleDrills: [
      { prompt: 'Ce restaurant est ___ (bon, comparatif) que l’autre.', expected: 'meilleur' },
      { prompt: 'Le vélo est ___ polluant que la voiture.', expected: 'moins' },
    ],
  },

  // ================= B1 (6 subjects) =================
  {
    id: 'b1-pronoms-relatifs',
    slug: 'pronoms-relatifs-qui-que-ou-dont',
    title: 'Pronoms relatifs : qui, que, où, dont',
    subtitle: 'Construire des phrases fluides et complexes sans hacher son discours',
    level: 'B1',
    levelTag: 'B1',
    category: 'Grammaire & Pronoms',
    status: 'ready-to-build',
    duration: '30 min',
    objective: 'Relier deux idées avec précision en distinguant sujet (qui), COD (que), lieu/temps (où) et complément avec « de » (dont).',
    keyRules: [
      'QUI = sujet (suivi d’un verbe) : C’est une ville qui attire beaucoup de touristes.',
      'QUE / QU’ = COD (suivi d’un sujet) : C’est le guide que j’ai acheté.',
      'OÙ = lieu ou moment : Le jour où je suis arrivé.',
      'DONT = remplace « de + nom » (parler de, avoir besoin de) : Le film dont je t’ai parlé.',
    ],
    audioScripts: [
      { id: 'b1-rel-1', voice: 'Thomas', rate: 165, text: "C'est l'application dont je t'ai parlé hier et que j'utilise pour tous mes voyages." },
      { id: 'b1-rel-2', voice: 'Amélie', rate: 165, text: "Avignon est une ville où l'histoire est partout et qui organise un festival célèbre." },
    ],
    sampleDrills: [
      { prompt: 'Voici le livre ___ j’ai besoin pour préparer mon voyage.', expected: 'dont' },
      { prompt: 'C’est un village ___ se trouve près d’Aix-en-Provence.', expected: 'qui' },
    ],
  },
  {
    id: 'b1-double-pronoms',
    slug: 'ordre-des-doubles-pronoms',
    title: 'Ordre des doubles pronoms',
    subtitle: 'me le · le lui · leur en · donne-le-moi !',
    level: 'B1',
    levelTag: 'B1',
    category: 'Grammaire & Pronoms',
    status: 'ready-to-build',
    duration: '30 min',
    objective: 'Combiner deux pronoms dans la même phrase (la suite directe du module COD/COI !) à l’affirmatif, au négatif et à l’impératif.',
    keyRules: [
      'me/te/nous/vous passe AVANT le/la/les : Il me le donne.',
      'le/la/les passe AVANT lui/leur : Je le lui explique. Je la leur envoie.',
      'Y et EN sont toujours en dernier : Je lui en parle. Je t’y attends.',
    ],
    audioScripts: [
      { id: 'b1-dp-1', voice: 'Amélie', rate: 164, text: "Tu donnes ton numéro au conducteur ? — Oui, je le lui donne tout de suite." },
      { id: 'b1-dp-2', voice: 'Thomas', rate: 164, text: "Elle nous a envoyé les photos ? — Non, elle ne nous les a pas encore envoyées." },
    ],
    sampleDrills: [
      { prompt: 'Tu expliques l’itinéraire à Paul ? — Oui, je ___ explique.', expected: 'le lui' },
      { prompt: 'Tu parles de ce projet à tes amis ? — Oui, je ___ parle.', expected: 'leur en' },
    ],
  },
  {
    id: 'b1-futur-simple-conditionnel',
    slug: 'futur-simple-et-conditionnel',
    title: 'Futur simple & Conditionnel présent',
    subtitle: 'Exprimer des projets fermes vs des conseils, souhaits et hypothèses',
    level: 'B1',
    levelTag: 'B1',
    category: 'Temps & Verbes',
    status: 'ready-to-build',
    duration: '30 min',
    objective: 'Maîtriser le radical commun du futur et du conditionnel pour passer aisément d’un plan sûr (je partirai) à un conseil ou souhait (je partirais).',
    keyRules: [
      'Même radical (infinitif ou irrégulier : ser-, aur-, ir-, fer-, pourr-, voudr-, devr-).',
      'Futur simple = radical + -ai, -as, -a, -ons, -ez, -ont.',
      'Conditionnel présent = radical + terminaisons de l’imparfait (-ais, -ais, -ait, -ions, -iez, -aient).',
    ],
    audioScripts: [
      { id: 'b1-fc-1', voice: 'Thomas', rate: 165, text: "L'année prochaine, nous irons en Bretagne et nous visiterons Quimper." },
      { id: 'b1-fc-2', voice: 'Amélie', rate: 165, text: "À ta place, je prendrais le train et je réserverais une chambre d'hôtes." },
    ],
    sampleDrills: [
      { prompt: 'À ta place, je ___ (choisir, conditionnel) le vélo.', expected: 'choisirais' },
      { prompt: 'Demain soir, nous ___ (téléphoner, futur simple) à nos hôtes.', expected: 'téléphonerons' },
    ],
  },
  {
    id: 'b1-subjonctif-present',
    slug: 'subjonctif-present-essentiel',
    title: 'Le Subjonctif présent',
    subtitle: 'Il faut que · Je voudrais que · Bien que · Je suis content que',
    level: 'B1',
    levelTag: 'B1',
    category: 'Temps & Verbes',
    status: 'ready-to-build',
    duration: '35 min',
    objective: 'Repérer les déclencheurs du subjonctif (obligation, volonté, émotion, doute) et conjuguer les verbes réguliers + 6 grands irréguliers.',
    keyRules: [
      'Déclencheurs : Il faut que, je veux que, j’ai peur que, je suis ravi que, bien que.',
      'Formation : radical de « ils » au présent + -e, -es, -e, -ions, -iez, -ent.',
      'Irréguliers incontournables : être (sois), avoir (aie), aller (aille), faire (fasse), pouvoir (puisse), savoir (sache).',
    ],
    audioScripts: [
      { id: 'b1-subj-1', voice: 'Amélie', rate: 164, text: "Il faut que tu fasses attention aux horaires et que tu prennes ton passeport." },
      { id: 'b1-subj-2', voice: 'Thomas', rate: 164, text: "Je suis content que nous puissions voyager ensemble cet été." },
    ],
    sampleDrills: [
      { prompt: 'Il faut que tu ___ (faire) ta valise ce soir.', expected: 'fasses' },
      { prompt: 'Je souhaite qu’elle ___ (pouvoir) venir avec nous.', expected: 'puisse' },
    ],
  },
  {
    id: 'b1-connecteurs-opinion',
    slug: 'connecteurs-logiques-et-opinion',
    title: 'Connecteurs logiques & opinion',
    subtitle: 'En effet, pourtant, malgré, donc, à mon avis, d’une part… d’autre part',
    level: 'B1',
    levelTag: 'B1',
    category: 'Communication & Débats',
    status: 'ready-to-build',
    duration: '25 min',
    objective: 'Structurer un paragraphe argumenté ou une réponse orale de 2 minutes avec des transitions naturelles de niveau B1.',
    keyRules: [
      'Opposition : mais, pourtant, cependant, malgré (+ nom), bien que (+ subjonctif).',
      'Cause / Conséquence : puisque, comme (en début de phrase), donc, par conséquent.',
      'Nuancer : Certes…, mais… / D’un côté…, de l’autre…',
    ],
    audioScripts: [
      { id: 'b1-op-1', voice: 'Thomas', rate: 165, text: "Certes, le tourisme apporte des revenus, pourtant il peut aussi augmenter la pollution." },
      { id: 'b1-op-2', voice: 'Amélie', rate: 165, text: "Malgré la pluie, nous avons adoré le circuit ; par conséquent, nous reviendrons." },
    ],
    sampleDrills: [
      { prompt: '___ la pluie (nom), nous sommes sortis à vélo.', expected: 'Malgré' },
      { prompt: 'Le billet était cher, ___ nous avons choisi le covoiturage.', expected: 'donc' },
    ],
  },
  {
    id: 'b1-hypotheses-si',
    slug: 'hypotheses-avec-si',
    title: 'Les hypothèses avec SI',
    subtitle: 'Si + présent → futur · Si + imparfait → conditionnel présent',
    level: 'B1',
    levelTag: 'B1',
    category: 'Communication & Débats',
    status: 'ready-to-build',
    duration: '25 min',
    objective: 'Formuler des conditions réalistes et des scénarios imaginaires sans jamais mettre le futur ou le conditionnel juste après « si ».',
    keyRules: [
      'Règle d’or : JAMAIS de futur ni de conditionnel immédiatement après « si » !',
      'Hypothèse probable : Si + présent → futur simple (S’il fait beau, nous irons à la plage).',
      'Hypothèse imaginaire : Si + imparfait → conditionnel présent (Si j’avais un vélo, je visiterais la région).',
    ],
    audioScripts: [
      { id: 'b1-si-1', voice: 'Amélie', rate: 164, text: "Si tu réserves aujourd'hui, tu paieras moins cher." },
      { id: 'b1-si-2', voice: 'Thomas', rate: 164, text: "Si nous avions une semaine de plus, nous découvririons toute la Provence." },
    ],
    sampleDrills: [
      { prompt: 'Si j’___ (avoir) le temps, je visiterais le Palais des Papes.', expected: 'avais' },
      { prompt: 'S’il pleut demain, nous ___ (aller) au musée.', expected: 'irons' },
    ],
  },
];
