import { buildStandaloneModule } from './moduleBuilder';

export const MODULE_A1_ARTICLES = buildStandaloneModule({
  id: 'a1-articles-genre',
  slug: 'articles-genre-partitifs',
  title: 'Articles définis, indéfinis & partitifs',
  subtitle: 'le / la / les · un / une / des · du / de la / de l’ · pas de',
  level: 'A1',
  levelTag: 'A1 · LIVE',
  category: 'Grammaire & Pronoms',
  duration: '25 min',
  objective:
    'Choisir instantanément entre article défini (goût/précis), indéfini (comptable), partitif (quantité) et « de » à la négation.',
  skill: 'production',
  concept: {
    badge: 'Articles A1',
    title: 'Goût = le/la · Quantité = du/de la · Négation = de',
    summary:
      'En français, presque tous les noms ont besoin d’un article. Le choix dépend du sens : goût général, unité précise ou quantité.',
    formula: 'J’aime le café (goût) · Je bois du café (quantité) · Je ne bois pas de café (négation)',
    bullets: [
      'Défini (le, la, l’, les) : après aimer, adorer, préférer, détester.',
      'Partitif (du, de la, de l’, des) : pour manger/boire une partie non comptée.',
      'Négation : un / une / du / de la / des deviennent toujours « de / d’ » (sauf avec « être »).',
    ],
    tip: 'Ne dites jamais « Je ne mange pas du pain » → dites « Je ne mange pas de pain » !',
    audioText:
      "Le matin, j'aime le café, alors je bois du café avec du lait, mais je ne prends pas de sucre.",
  },
  choices: [
    {
      prompt: '« J’adore ___ chocolat noir. » (goût général)',
      options: ['le', 'du', 'un', 'de'],
      correctIndex: 0,
      explanation: 'Après les verbes de goût (aimer, adorer, détester), on utilise l’article défini : « le chocolat ».',
    },
    {
      prompt: '« Au petit-déjeuner, je mange ___ confiture. » (quantité, nom féminin)',
      options: ['la', 'de la', 'du', 'une'],
      correctIndex: 1,
      explanation: 'Une quantité indéterminée d’un nom féminin prend le partitif « de la ».',
    },
    {
      prompt: '« Non merci, je ne bois pas ___ alcool. » (négation + voyelle)',
      options: ["de l'", 'du', "d'", "l'"],
      correctIndex: 2,
      explanation: 'À la négation, le partitif devient « de » ou « d’ » devant une voyelle : « pas d’alcool ».',
    },
    {
      prompt: '« Je voudrais ___ eau plate, s’il vous plaît. » (quantité + voyelle)',
      options: ['de la', "de l'", 'du', "l'"],
      correctIndex: 1,
      explanation: 'Devant une voyelle (eau), le partitif est « de l’ ».',
    },
  ],
  typed: [
    {
      prompt: 'Complétez avec le bon partitif :',
      context: 'Le matin, je prends ___ pain frais.',
      placeholder: 'du / de la / ...',
      accepted: ['du', 'du pain', 'je prends du pain frais'],
      modelAnswer: 'du',
      explanation: '« pain » est masculin singulier non comptable → « du ».',
    },
    {
      prompt: 'Mettez à la négation :',
      context: 'Tu bois du lait ? → Non, je ne bois pas ___ lait.',
      placeholder: 'de / du / ...',
      accepted: ['de', 'non, je ne bois pas de lait', 'je ne bois pas de lait'],
      modelAnswer: 'de',
      explanation: 'À la négation, « du » devient « de » : « pas de lait ».',
    },
    {
      prompt: 'Complétez avec l’article défini (goût) :',
      context: 'Elle adore ___ musique française.',
      placeholder: 'le / la / ...',
      accepted: ['la', 'elle adore la musique française'],
      modelAnswer: 'la',
      explanation: 'Après « adorer », on utilise l’article défini féminin « la ».',
    },
    {
      prompt: 'Complétez devant une voyelle (négation) :',
      context: 'Je n’ai pas ___ argent sur moi.',
      placeholder: "d' / de / ...",
      accepted: ["d'", "d'argent", "je n'ai pas d'argent"],
      modelAnswer: "d'",
      explanation: 'Négation + nom commençant par une voyelle → « d’ ».',
    },
  ],
  blind: [
    {
      prompt: 'Écoute aveugle #1 — Écrivez la phrase entendue :',
      transcript: 'Je prends du pain et de la confiture.',
      accepted: ['je prends du pain et de la confiture'],
      explanation: 'Partitifs masculin (« du pain ») et féminin (« de la confiture »).',
    },
    {
      prompt: 'Écoute aveugle #2 — Attention à la négation !',
      transcript: 'Non, je ne bois pas de café.',
      accepted: ['non, je ne bois pas de café', 'non je ne bois pas de café'],
      explanation: 'À la négation, « du café » devient « de café ».',
    },
    {
      prompt: 'Écoute aveugle #3 — Goût + partitif :',
      transcript: "J'aime le thé et je bois de l'eau.",
      accepted: ["j'aime le thé et je bois de l'eau"],
      explanation: '« le thé » (goût) vs « de l’eau » (quantité devant voyelle).',
    },
  ],
  simulator: [
    {
      questionText: 'Bonjour ! Tu veux du fromage avec ton pain ?',
      modelAudioText: 'Oui, je veux du fromage. Ou : Non, je ne mange pas de fromage.',
      modelAnswers: ['Oui, je veux du fromage.', 'Non, je ne mange pas de fromage.'],
      requiredKeyword: 'fromage',
      verbHint: 'du fromage / pas de fromage',
      explanation: 'Affirmatif : « du fromage » | Négatif : « pas de fromage ».',
    },
    {
      questionText: 'Qu’est-ce que tu bois au petit-déjeuner ? Du thé ou du café ?',
      modelAudioText: "Je bois du café et de l'eau.",
      modelAnswers: ['Je bois du café.', 'Je bois du thé.'],
      requiredKeyword: 'du',
      verbHint: 'je bois du café / du thé',
      explanation: 'Pour parler d’une boisson consommée, utilisez le partitif « du ».',
    },
    {
      questionText: 'Tu prends du sucre dans ton thé ?',
      modelAudioText: 'Non merci, je ne prends pas de sucre.',
      modelAnswers: ['Non, je ne prends pas de sucre.', 'Oui, je prends du sucre.'],
      requiredKeyword: 'sucre',
      verbHint: 'pas de sucre / du sucre',
      explanation: 'Pensez à transformer « du » en « de » à la négation !',
    },
  ],
});
