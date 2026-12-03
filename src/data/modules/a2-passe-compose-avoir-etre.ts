import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A2_PASSE_COMPOSE = buildStandaloneModule({
  id: 'a2-passe-compose-avoir-etre',
  slug: 'passe-compose-avoir-vs-etre',
  title: 'Passé composé : avoir vs être',
  subtitle: 'Les 14 verbes de mouvement, les pronominaux et l’accord du participe passé',
  level: 'A2',
  levelTag: 'A2 · LIVE',
  category: 'Temps & Verbes',
  duration: '30 min',
  objective:
    'Raconter un voyage ou une journée passée en choisissant le bon auxiliaire (avoir ou être) et en faisant l’accord avec être.',
  skill: 'production',
  concept: {
    badge: 'Passé Composé A2',
    title: 'AVOIR (90% des verbes) vs ÊTRE (mouvement + pronominaux)',
    summary:
      'Le passé composé est le temps roi pour raconter des actions terminées au passé.',
    formula: 'Sujet + avoir / être (présent) + participe passé (visité, pris, allé(e)(s))',
    bullets: [
      'ÊTRE = aller/venir, arriver/partir, entrer/sortir, monter/descendre, naître/mourir, rester, tomber, passer, retourner + TOUS les verbes pronominaux (se lever, se promener).',
      'Accord avec ÊTRE : Elle est partie (-e), ils sont arrivés (-s), elles sont allées (-es).',
      'Participes irréguliers clés : prendre → pris, voir → vu, faire → fait, avoir → eu, être → été, écrire → écrit.',
    ],
    tip: 'Avec AVOIR, on n’accorde PAS avec le sujet : « Elle a visité » (pas de -e !).',
    audioText:
      "Hier, je suis parti à huit heures, j'ai pris le train et je suis arrivé à Lyon à midi. Ensuite, j'ai visité la vieille ville.",
  },
  choices: [
    {
      prompt: '« Hier soir, Marie ___ (partir) en Bretagne. »',
      options: ['a parti', 'est parti', 'est partie', 'a partie'],
      correctIndex: 2,
      explanation: '« partir » se conjugue avec ÊTRE et s’accorde au féminin avec Marie → « est partie ».',
    },
    {
      prompt: '« Nous ___ (prendre) le bus pour aller au musée. »',
      options: ['sommes pris', 'avons pris', 'avons prendu', 'êtes pris'],
      correctIndex: 1,
      explanation: '« prendre » utilise AVOIR et son participe passé irrégulier est « pris ».',
    },
    {
      prompt: '« Ce matin, elle ___ (se lever) à sept heures. »',
      options: ["s'est levée", "s'a levé", 'est se levée', "s'est levé"],
      correctIndex: 0,
      explanation: 'Tous les verbes pronominaux utilisent ÊTRE : « elle s’est levée ».',
    },
    {
      prompt: '« Ils ___ (voir) un spectacle magnifique hier. »',
      options: ['sont vus', 'ont voir', 'ont vu', 'ont voit'],
      correctIndex: 2,
      explanation: '« voir » + AVOIR → participe passé « vu » (« ils ont vu »).',
    },
  ],
  typed: [
    {
      prompt: 'Conjuguez au passé composé :',
      context: 'Hier, j’___ (visiter) le château.',
      placeholder: 'ai ...',
      accepted: ['ai visité', "j'ai visité"],
      modelAnswer: 'ai visité',
      explanation: 'Verbe en -er avec AVOIR → « j’ai visité ».',
    },
    {
      prompt: 'Conjuguez au passé composé (attention à l’accord !) :',
      context: 'Mes amies ___ (arriver) à la gare.',
      placeholder: 'sont ...',
      accepted: ['sont arrivées', 'mes amies sont arrivées'],
      modelAnswer: 'sont arrivées',
      explanation: '« arriver » + ÊTRE + féminin pluriel (« mes amies ») → « sont arrivées ».',
    },
    {
      prompt: 'Conjuguez au passé composé (participe irrégulier) :',
      context: 'Tu ___ (faire) du vélo samedi ?',
      placeholder: 'as ...',
      accepted: ['as fait', 'tu as fait'],
      modelAnswer: 'as fait',
      explanation: '« faire » → participe passé « fait » (« tu as fait »).',
    },
    {
      prompt: 'Conjuguez au passé composé :',
      context: 'Nous ___ (rester) trois jours à Nice.',
      placeholder: 'sommes ...',
      accepted: ['sommes restés', 'sommes restées', 'nous sommes restés'],
      modelAnswer: 'sommes restés',
      explanation: '« rester » fait partie des verbes avec ÊTRE → « nous sommes restés ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la phrase au passé composé :',
      transcript: 'Elle est partie ce matin en train.',
      accepted: ['elle est partie ce matin en train'],
      explanation: 'Accord féminin avec ÊTRE : « elle est partie ».',
    },
    {
      prompt: 'Écoute aveugle #2 — Écrivez la phrase entendue :',
      transcript: "J'ai pris des photos dans le parc.",
      accepted: ["j'ai pris des photos dans le parc"],
      explanation: 'Participe irrégulier de prendre : « j’ai pris ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Verbe pronominal au passé composé :',
      transcript: 'Nous nous sommes promenés au bord de la mer.',
      accepted: ['nous nous sommes promenés au bord de la mer', 'nous nous sommes promenées au bord de la mer'],
      explanation: 'Pronominal avec ÊTRE : « nous nous sommes promenés ».',
    },
  ],
  simulator: [
    {
      questionText: 'Qu’est-ce que tu as fait le week-end dernier ?',
      modelAudioText: "Le week-end dernier, j'ai visité un musée et j'ai vu mes amis.",
      modelAnswers: ["J'ai visité la ville.", "J'ai fait du sport et j'ai vu mes amis."],
      requiredKeyword: 'ai',
      verbHint: 'j’ai visité / j’ai fait / je suis allé(e)',
      explanation: 'Utilisez le passé composé (avoir ou être + participe passé).',
    },
    {
      questionText: 'À quelle heure es-tu arrivé(e) chez toi hier soir ?',
      modelAudioText: 'Hier soir, je suis arrivé chez moi à vingt heures.',
      modelAnswers: ['Je suis arrivé à 20 heures.', 'Je suis arrivée à huit heures.'],
      requiredKeyword: 'suis',
      verbHint: 'je suis arrivé(e) à...',
      explanation: '« arriver » utilise toujours l’auxiliaire ÊTRE.',
    },
    {
      questionText: 'Vous avez pris le train ou la voiture pour vos dernières vacances ?',
      modelAudioText: 'Nous avons pris le train, c’était très pratique !',
      modelAnswers: ['Nous avons pris le train.', "J'ai pris la voiture."],
      requiredKeyword: 'pris',
      verbHint: 'nous avons pris / j’ai pris',
      explanation: 'Participe passé irrégulier de « prendre » : « pris ».',
    },
  ],
});
