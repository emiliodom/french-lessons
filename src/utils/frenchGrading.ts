import type { ErrorTag } from '../types/lesson';

export function normalizeFrench(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s*'\s*/g, "'")
    .replace(/[.,!?;:«»"()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export interface TypedCheckResult {
  isCorrect: boolean;
  isPartial: boolean;
  earned: number;
  errorTags: ErrorTag[];
  feedback: string;
}

export function detectPronounErrors(
  userRaw: string,
  expectedPronoun?: string
): ErrorTag[] {
  const norm = normalizeFrench(userRaw);
  const tags: ErrorTag[] = [];

  if (!norm) return ['incomplete-response'];

  // Check common "leurs" pronoun mistake (e.g. "je leurs écris")
  if (/\bleurs\b/.test(norm)) {
    tags.push('plural-leur-s');
  }

  // Check elision mistake ("je le ai", "je la ai", "je le écris", "je la invite")
  if (/\b(le|la)\s+[aeiouyhàâéèêëîïôùûœ]/i.test(norm)) {
    tags.push('elision-missing');
  }

  if (expectedPronoun) {
    const exp = normalizeFrench(expectedPronoun);
    const isExpCoi = exp === 'lui' || exp === 'leur';
    const isExpCod = exp === 'le' || exp === 'la' || exp === "l'" || exp === 'les';

    if (isExpCoi && /\b(le|la|les)\b/.test(norm) && !/\b(lui|leur)\b/.test(norm)) {
      tags.push('cod-coi-confusion');
    }
    if (isExpCod && /\b(lui|leur)\b/.test(norm) && !new RegExp(`\\b${exp.replace("'", '')}`).test(norm)) {
      tags.push('cod-coi-confusion');
    }
    if (exp === "l'" && /\b(le|la)\b/.test(norm) && !norm.includes("l'")) {
      if (!tags.includes('elision-missing')) tags.push('elision-missing');
    }
    if (isExpCod && !tags.includes('cod-coi-confusion')) {
      const otherCod = ['le', 'la', 'les'].filter((p) => p !== exp);
      if (otherCod.some((p) => new RegExp(`\\b${p}\\b`).test(norm))) {
        tags.push('gender-number');
      }
    }
  }

  // Check negation order error: "je le ne ... pas" or "je lui ne ... pas"
  if (/\b(le|la|les|lui|leur)\s+ne\b/.test(norm)) {
    tags.push('negation-order');
  }

  return Array.from(new Set(tags));
}

export function checkFrenchTypedAnswer(
  userRaw: string,
  accepted: string[],
  maxPoints: number,
  expectedPronoun?: string,
  modelAnswer?: string
): TypedCheckResult {
  const normUser = normalizeFrench(userRaw);
  if (!normUser) {
    return {
      isCorrect: false,
      isPartial: false,
      earned: 0,
      errorTags: ['incomplete-response'],
      feedback: 'Aucune réponse saisie. Essayez avec la barre d’accents ci-dessous !',
    };
  }

  const normAccepted = accepted.map(normalizeFrench);
  // 1. Exact normalized match (with accents)
  if (normAccepted.includes(normUser)) {
    return {
      isCorrect: true,
      isPartial: false,
      earned: maxPoints,
      errorTags: [],
      feedback: 'Parfait ! Pronom, structure et accents impeccables.',
    };
  }

  // 2. Accent-stripped match (correct grammar & pronoun, just missing French accent)
  const strippedUser = stripAccents(normUser);
  const strippedAccepted = normAccepted.map(stripAccents);
  if (strippedAccepted.includes(strippedUser)) {
    return {
      isCorrect: true,
      isPartial: true,
      earned: Number((maxPoints * 0.85).toFixed(2)),
      errorTags: ['accent-missing'],
      feedback: `Très bien sur le pronom ! Pensez aux accents français (ex. : « ${modelAnswer || accepted[0]} »).`,
    };
  }

  // 3. Check if affirmative imperative hyphen was omitted (e.g. "donne lui" vs "donne-lui")
  const dehyphenUser = strippedUser.replace(/-/g, ' ').replace(/\s+/g, ' ');
  const dehyphenAccepted = strippedAccepted.map((a) => a.replace(/-/g, ' ').replace(/\s+/g, ' '));
  if (dehyphenAccepted.includes(dehyphenUser) && accepted.some((a) => a.includes('-'))) {
    return {
      isCorrect: false,
      isPartial: true,
      earned: Number((maxPoints * 0.7).toFixed(2)),
      errorTags: ['imperative-hyphen'],
      feedback: `Presque ! À l'impératif affirmatif, il faut un trait d'union : « ${modelAnswer || accepted[0]} ».`,
    };
  }

  // 4. Diagnostic error detection
  const tags = detectPronounErrors(userRaw, expectedPronoun);
  let specificHint = `Réponse attendue : « ${modelAnswer || accepted[0]} ».`;
  if (tags.includes('plural-leur-s')) {
    specificHint = `Attention : le pronom COI « leur » est invariable (jamais de -s !). Modèle : « ${modelAnswer || accepted[0]} ».`;
  } else if (tags.includes('elision-missing')) {
    specificHint = `Attention à l'élision devant une voyelle : « le / la » devient « l' ». Modèle : « ${modelAnswer || accepted[0]} ».`;
  } else if (tags.includes('cod-coi-confusion')) {
    specificHint = `Attention à la différence COD (le/la/les) vs COI (à + personne → lui/leur). Modèle : « ${modelAnswer || accepted[0]} ».`;
  } else if (tags.includes('negation-order')) {
    specificHint = `À la négation, le pronom reste collé devant le verbe : « ne + pronom + verbe + pas ». Modèle : « ${modelAnswer || accepted[0]} ».`;
  } else if (tags.includes('gender-number')) {
    specificHint = `Vérifiez le genre (masculin/féminin) ou le nombre (singulier/pluriel) du nom remplacé. Modèle : « ${modelAnswer || accepted[0]} ».`;
  }

  return {
    isCorrect: false,
    isPartial: false,
    earned: 0,
    errorTags: tags.length > 0 ? tags : ['incomplete-response'],
    feedback: specificHint,
  };
}

export function checkKeywordProduction(
  userRaw: string,
  requiredGroups: string[][],
  preferredPronouns: string[],
  maxPoints: number,
  modelHint: string
): TypedCheckResult {
  const norm = stripAccents(normalizeFrench(userRaw));
  if (!norm || norm.length < 4) {
    return {
      isCorrect: false,
      isPartial: false,
      earned: 0,
      errorTags: ['incomplete-response'],
      feedback: 'Rédigez une phrase complète pour recevoir une évaluation.',
    };
  }

  const matchedGroups = requiredGroups.filter((group) =>
    group.some((kw) => norm.includes(stripAccents(normalizeFrench(kw))))
  ).length;

  const hasPronoun =
    preferredPronouns.length === 0 ||
    preferredPronouns.some((p) => {
      const cleanP = p.replace("'", '');
      if (p === "l'") return norm.includes("l'");
      return new RegExp(`\\b${cleanP}\\b`).test(norm);
    });

  const tags: ErrorTag[] = [];
  if (/\bleurs\b/.test(norm)) tags.push('plural-leur-s');
  if (/\b(le|la)\s+[aeiouyh]/i.test(norm)) tags.push('elision-missing');

  const ratio = requiredGroups.length > 0 ? matchedGroups / requiredGroups.length : 1;

  if (ratio >= 0.75 && hasPronoun && tags.length === 0) {
    return {
      isCorrect: true,
      isPartial: false,
      earned: maxPoints,
      errorTags: [],
      feedback: 'Excellente phrase ! Les éléments clés et le pronom sont bien présents.',
    };
  }

  if (ratio >= 0.5 || hasPronoun) {
    if (!hasPronoun && preferredPronouns.length > 0) {
      tags.push('cod-coi-confusion');
    }
    return {
      isCorrect: false,
      isPartial: true,
      earned: Number((maxPoints * 0.55).toFixed(2)),
      errorTags: tags.length > 0 ? tags : ['incomplete-response'],
      feedback: !hasPronoun && preferredPronouns.length > 0
        ? `Bon sens général, mais essayez d'utiliser le pronom (${preferredPronouns.join(' / ')}). Exemple : « ${modelHint} »`
        : `Bonne base ! Ajoutez tous les détails demandés. Exemple : « ${modelHint} »`,
    };
  }

  return {
    isCorrect: false,
    isPartial: false,
    earned: 0,
    errorTags: tags.length > 0 ? tags : ['incomplete-response'],
    feedback: `Il manque plusieurs éléments clés. Exemple possible : « ${modelHint} »`,
  };
}
