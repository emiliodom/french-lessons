import {
  ACT1A_QUESTIONS,
  ACT1B_PROMPTS,
  ACT2_INTRUS,
  ACT3_ANSWER_KEY,
  ACT4_VERBS,
  ACT5_PROMPTS,
  ACT6_DIALOGUE_LINES,
  ACT8_TURNS,
  type DialogueBlank,
} from '../data/dossierData';
import { ALL_STANDALONE_STEPS } from '../data/modules';
import { PREP_STEPS } from '../data/prepData';
import type { ErrorTag, ItemGrade, SkillCategory, UserState } from '../types/lesson';
import {
  checkFrenchTypedAnswer,
  checkKeywordProduction,
  detectPronounErrors,
  normalizeFrench,
  stripAccents,
} from './frenchGrading';

export function gradePrepStep(stepId: string, state: UserState): ItemGrade[] {
  const step = [...PREP_STEPS, ...ALL_STANDALONE_STEPS].find((s) => s.id === stepId);
  if (!step) return [];

  const grades: ItemGrade[] = [];

  for (const ex of step.exercises) {
    if (ex.kind === 'choice') {
      const val = state.prepAnswers[ex.id];
      const chosen = val !== undefined && val !== '' ? Number(val) : -1;
      const isCorrect = chosen === ex.correctIndex;
      grades.push({
        itemId: ex.id,
        label: ex.prompt.slice(0, 60),
        earned: isCorrect ? 1 : 0,
        max: 1,
        isCorrect,
        feedback: isCorrect ? `Bravo ! ${ex.explanation}` : ex.explanation,
        userAnswer: chosen >= 0 ? ex.options[chosen] : '(non répondu)',
        expectedHint: ex.options[ex.correctIndex],
        skill: ex.skill,
        errorTags: isCorrect ? [] : [ex.wrongTag || 'cod-coi-confusion'],
        source: 'prep',
        stepId,
      });
    } else if (ex.kind === 'typed') {
      const raw = state.prepAnswers[ex.id] || '';
      const res = checkFrenchTypedAnswer(raw, ex.accepted, 1, ex.expectedPronoun, ex.modelAnswer);
      grades.push({
        itemId: ex.id,
        label: ex.context || ex.prompt,
        earned: res.earned,
        max: 1,
        isCorrect: res.isCorrect,
        isPartial: res.isPartial,
        feedback: res.isCorrect ? `${res.feedback} ${ex.explanation}` : `${res.feedback} (${ex.explanation})`,
        userAnswer: raw || '(vide)',
        expectedHint: ex.modelAnswer,
        skill: ex.skill,
        errorTags: res.errorTags,
        source: 'prep',
        stepId,
      });
    } else if (ex.kind === 'dual-verb') {
      const sel = state.prepDualVerbs[ex.id] || { cod: false, coi: false };
      const exact = sel.cod === ex.acceptsCod && sel.coi === ex.acceptsCoi;
      const partial = !exact && ((sel.cod && ex.acceptsCod) || (sel.coi && ex.acceptsCoi)) && !(sel.cod && !ex.acceptsCod) && !(sel.coi && !ex.acceptsCoi);
      grades.push({
        itemId: ex.id,
        label: `Verbe : ${ex.verb}`,
        earned: exact ? 1 : partial ? 0.5 : 0,
        max: 1,
        isCorrect: exact,
        isPartial: partial,
        feedback: ex.explanation,
        userAnswer: [sel.cod ? 'COD' : '', sel.coi ? 'COI' : ''].filter(Boolean).join(' + ') || '(aucun)',
        expectedHint: [ex.acceptsCod ? 'COD' : '', ex.acceptsCoi ? 'COI' : ''].filter(Boolean).join(' + '),
        skill: 'dual-verbs',
        errorTags: exact ? [] : ['verb-classification'],
        source: 'prep',
        stepId,
      });
    } else if (ex.kind === 'simulator') {
      const raw = state.prepAnswers[ex.id] || '';
      const norm = stripAccents(normalizeFrench(raw));
      const req = stripAccents(normalizeFrench(ex.requiredPronoun));
      const isCodCoiStep = stepId.startsWith('prep-');
      const hasKeyword =
        req.includes("'")
          ? norm.includes(req)
          : req.includes(' ')
          ? norm.includes(req)
          : new RegExp(`\\b${req}\\b`).test(norm) || norm.includes(req);
      const tags = isCodCoiStep ? detectPronounErrors(raw, ex.requiredPronoun) : [];
      const hasVerbOrSentence = norm.split(' ').filter(Boolean).length >= 3;
      const isCorrect = hasKeyword && hasVerbOrSentence && tags.length === 0;
      const isPartial = !isCorrect && (hasKeyword || hasVerbOrSentence) && norm.length > 0;

      grades.push({
        itemId: ex.id,
        label: ex.questionText,
        earned: isCorrect ? 1 : isPartial ? 0.6 : 0,
        max: 1,
        isCorrect,
        isPartial,
        feedback: isCorrect
          ? `Super réflexe ! ${ex.explanation}`
          : !raw.trim()
          ? `Écoutez la question et tapez votre réponse. Modèles : « ${ex.modelAnswers.join(' » / « ')} »`
          : `Vérifiez l’élément clé attendu (« ${ex.requiredPronoun} ») et la structure. Modèles : « ${ex.modelAnswers.join(' » / « ')} »`,
        userAnswer: raw || '(vide)',
        expectedHint: ex.modelAnswers[0],
        skill: ex.skill,
        errorTags: isCorrect ? [] : tags.length > 0 ? tags : ['incomplete-response'],
        source: 'prep',
        stepId,
      });
    }
  }

  return grades;
}

export function gradeDossierActivity(activityId: string, state: UserState): ItemGrade[] {
  const d = state.dossier;
  const grades: ItemGrade[] = [];

  if (activityId === 'act1') {
    // 1a: 4 comprehension questions (1 pt each = 4 pts)
    for (const q of ACT1A_QUESTIONS) {
      const raw = d.act1a[q.id] || '';
      const res = checkKeywordProduction(raw, q.requiredGroups, [], 1, q.modelAnswer);
      grades.push({
        itemId: q.id,
        label: q.prompt,
        earned: res.earned,
        max: 1,
        isCorrect: res.isCorrect,
        isPartial: res.isPartial,
        feedback: res.feedback,
        userAnswer: raw || '(vide)',
        expectedHint: q.modelAnswer,
        skill: 'production',
        errorTags: res.errorTags,
        source: 'dossier',
        stepId: 'act1',
      });
    }
    // 1b: 5 COD/COI circuit sentences (1.2 pts each = 6 pts → total 10/10 just like PDF!)
    for (const p of ACT1B_PROMPTS) {
      const raw = d.act1b[p.id] || '';
      const res = checkKeywordProduction(raw, p.requiredGroups, p.preferredPronouns, 1.2, p.modelAnswer);
      grades.push({
        itemId: p.id,
        label: p.label,
        earned: res.earned,
        max: 1.2,
        isCorrect: res.isCorrect,
        isPartial: res.isPartial,
        feedback: res.feedback,
        userAnswer: raw || '(vide)',
        expectedHint: p.modelAnswer,
        skill: p.preferredPronouns.includes('lui') ? 'coi-pronouns' : 'cod-pronouns',
        errorTags: res.errorTags,
        source: 'dossier',
        stepId: 'act1',
      });
    }
  } else if (activityId === 'act2') {
    for (const row of ACT2_INTRUS) {
      const chosen = d.act2[row.id];
      const isCorrect = chosen === row.correctIndex;
      grades.push({
        itemId: row.id,
        label: row.items.join(' – '),
        earned: isCorrect ? 1 : 0,
        max: 1,
        isCorrect,
        feedback: isCorrect ? `Exact ! ${row.reason}` : `L’intrus était « ${row.items[row.correctIndex]} ». ${row.reason}`,
        userAnswer: chosen !== undefined ? row.items[chosen] : '(non barré)',
        expectedHint: row.items[row.correctIndex],
        skill: 'production',
        errorTags: isCorrect ? [] : ['incomplete-response'],
        source: 'dossier',
        stepId: 'act2',
      });
    }
  } else if (activityId === 'act3') {
    const joseUser = new Set(d.act3.jose);
    const catUser = new Set(d.act3.caterina);

    // Grade José (preferences 3, 4, 5, 7 — 1 is prefilled example)
    const joseTargets = ACT3_ANSWER_KEY.jose.filter((n) => n !== 1);
    const joseHits = joseTargets.filter((n) => joseUser.has(n)).length;
    const joseExtras = Array.from(joseUser).filter((n) => !ACT3_ANSWER_KEY.jose.includes(n)).length;
    const joseScore = Math.max(0, joseHits - joseExtras * 0.5);

    grades.push({
      itemId: 'act3-jose',
      label: 'Préférences de José (audio piste 12)',
      earned: Number(joseScore.toFixed(2)),
      max: joseTargets.length,
      isCorrect: joseHits === joseTargets.length && joseExtras === 0,
      isPartial: joseScore > 0 && (joseHits < joseTargets.length || joseExtras > 0),
      feedback:
        joseHits === joseTargets.length && joseExtras === 0
          ? 'Parfait ! Vous avez bien repéré toutes les préférences de José (1, 3, 4, 5, 7).'
          : `Attendu pour José : 1, 3, 4, 5, 7 (voyager seul, rencontrer des gens, covoiturage, moins cher, activités culturelles).`,
      userAnswer: Array.from(joseUser).sort((a, b) => a - b).join(', ') || '(aucun)',
      expectedHint: '1, 3, 4, 5, 7',
      skill: 'listening',
      errorTags: joseHits === joseTargets.length && joseExtras === 0 ? [] : ['listening-detail'],
      source: 'dossier',
      stepId: 'act3',
    });

    // Grade Caterina (2, 3, 6, 8)
    const catTargets = ACT3_ANSWER_KEY.caterina;
    const catHits = catTargets.filter((n) => catUser.has(n)).length;
    const catExtras = Array.from(catUser).filter((n) => !catTargets.includes(n)).length;
    const catScore = Math.max(0, catHits - catExtras * 0.5);

    grades.push({
      itemId: 'act3-caterina',
      label: 'Préférences de Caterina (audio piste 12)',
      earned: Number(catScore.toFixed(2)),
      max: catTargets.length,
      isCorrect: catHits === catTargets.length && catExtras === 0,
      isPartial: catScore > 0 && (catHits < catTargets.length || catExtras > 0),
      feedback:
        catHits === catTargets.length && catExtras === 0
          ? 'Excellent ! Vous avez tout saisi pour Caterina (2, 3, 6, 8).'
          : `Attendu pour Caterina : 2, 3, 6, 8 (chambres d’hôtes, rencontrer des gens, bonnes adresses pour manger, randonnées).`,
      userAnswer: Array.from(catUser).sort((a, b) => a - b).join(', ') || '(aucun)',
      expectedHint: '2, 3, 6, 8',
      skill: 'listening',
      errorTags: catHits === catTargets.length && catExtras === 0 ? [] : ['listening-detail'],
      source: 'dossier',
      stepId: 'act3',
    });
  } else if (activityId === 'act4') {
    for (const v of ACT4_VERBS) {
      if (v.isExample) continue;
      const sel = d.act4[v.verb] || { cod: false, coi: false };
      const exact = sel.cod === v.cod && sel.coi === v.coi;
      const partial =
        !exact &&
        ((sel.cod && v.cod) || (sel.coi && v.coi)) &&
        !(sel.cod && !v.cod) &&
        !(sel.coi && !v.coi);

      grades.push({
        itemId: `act4-${v.verb}`,
        label: `Verbe : ${v.verb}`,
        earned: exact ? 1 : partial ? 0.5 : 0,
        max: 1,
        isCorrect: exact,
        isPartial: partial,
        feedback: v.note,
        userAnswer: [sel.cod ? 'COD' : '', sel.coi ? 'COI' : ''].filter(Boolean).join(' + ') || '(non classé)',
        expectedHint: [v.cod ? 'COD' : '', v.coi ? 'COI' : ''].filter(Boolean).join(' + '),
        skill: 'dual-verbs',
        errorTags: exact ? [] : ['verb-classification'],
        source: 'dossier',
        stepId: 'act4',
      });
    }
  } else if (activityId === 'act5') {
    for (let i = 0; i < ACT5_PROMPTS.length; i++) {
      const entry = d.act5[i] || { question: '', answer: '' };
      const ansNorm = stripAccents(normalizeFrench(entry.answer));
      const hasPronoun = /\b(le|la|les|lui|leur)\b/.test(ansNorm) || ansNorm.includes("l'");
      const hasFullAnswer = ansNorm.split(' ').length >= 3;
      const tags = detectPronounErrors(entry.answer);
      const ok = hasPronoun && hasFullAnswer && tags.length === 0;
      const partial = !ok && (hasPronoun || hasFullAnswer);

      grades.push({
        itemId: `act5-${i + 1}`,
        label: `Échange oral #${i + 1} (${ACT5_PROMPTS[i].suggestedVerbs})`,
        earned: ok ? 1 : partial ? 0.5 : 0,
        max: 1,
        isCorrect: ok,
        isPartial: partial,
        feedback: ok
          ? 'Très bien ! Votre réponse utilise naturellement un pronom COD ou COI.'
          : !entry.answer.trim()
          ? 'Répondez à la question en utilisant un pronom (le, la, l’, les, lui ou leur).'
          : 'Pensez à formuler une phrase complète avec un pronom COD/COI (ex. : « Oui, je le choisis » / « Non, je ne lui téléphone pas »).',
        userAnswer: entry.answer || '(vide)',
        skill: 'production',
        errorTags: ok ? [] : tags.length > 0 ? tags : ['incomplete-response'],
        source: 'dossier',
        stepId: 'act5',
      });
    }
  } else if (activityId === 'act6') {
    const blanks: DialogueBlank[] = [];
    for (const line of ACT6_DIALOGUE_LINES) {
      for (const seg of line.segments) {
        if (typeof seg !== 'string') blanks.push(seg);
      }
    }
    for (const b of blanks) {
      const raw = d.act6[b.id] || '';
      const res = checkFrenchTypedAnswer(raw, b.accepted, 1, b.expectedPronoun, b.modelAnswer);
      grades.push({
        itemId: b.id,
        label: `Dialogue (${b.number}) : ${b.before}___${b.after}`,
        earned: res.earned,
        max: 1,
        isCorrect: res.isCorrect,
        isPartial: res.isPartial,
        feedback: res.isCorrect ? `Parfait ! ${b.explanation}` : `${res.feedback} ${b.explanation}`,
        userAnswer: raw || '(vide)',
        expectedHint: b.modelAnswer,
        skill: b.skill,
        errorTags: res.errorTags,
        source: 'dossier',
        stepId: 'act6',
      });
    }
  } else if (activityId === 'act7') {
    const raw = d.act7 || '';
    const norm = stripAccents(normalizeFrench(raw));
    const words = norm ? norm.split(' ').filter(Boolean).length : 0;

    const checks = [
      {
        label: 'Recommander des villes / lieux',
        ok: /\b(ville|paris|lyon|bordeaux|nice|marseille|brest|quimper|madrid|barcelone|rome|mexico|bogota|lima|montreal|tokyo|visiter|decouvrir|centre|quartier|chateau|musee|plage|montagne)\b/.test(norm) || words >= 25,
      },
      {
        label: 'Mentionner des moyens de transport',
        ok: /\b(train|bus|velo|voiture|covoiturage|metro|avion|tram|bateau|pied|transport)\b/.test(norm),
      },
      {
        label: 'Conseiller un hébergement (où loger)',
        ok: /\b(hotel|auberge|chambre|hote|habitant|camping|appartement|airbnb|loger|dormir|maison)\b/.test(norm),
      },
      {
        label: 'Utiliser au moins un pronom COD/COI (te, le, la, l’, les, lui, leur)',
        ok: /\b(te|le|la|les|lui|leur)\b/.test(norm) || norm.includes("t'") || norm.includes("l'"),
      },
      {
        label: 'Longueur suffisante (au moins 25 mots)',
        ok: words >= 25,
      },
    ];

    const passed = checks.filter((c) => c.ok).length;
    const missing = checks.filter((c) => !c.ok).map((c) => c.label);
    const tags = detectPronounErrors(raw);

    grades.push({
      itemId: 'act7-forum',
      label: 'Réponse sur le forum à Micha',
      earned: passed,
      max: 5,
      isCorrect: passed >= 4 && tags.length === 0,
      isPartial: passed >= 2 && passed < 4,
      feedback:
        missing.length === 0
          ? `Bravo ! Réponse riche (${words} mots) couvrant villes, transports, hébergement et pronoms !`
          : `Critères validés : ${passed}/5 (${words} mots). Pensez à ajouter : ${missing.join(' ; ')}.`,
      userAnswer: raw ? `${words} mots rédigés` : '(vide)',
      skill: 'production',
      errorTags: missing.length === 0 ? tags : [...tags, 'incomplete-response'],
      source: 'dossier',
      stepId: 'act7',
    });
  } else if (activityId === 'act8') {
    for (const t of ACT8_TURNS) {
      const raw = d.act8[t.id] || '';
      const norm = stripAccents(normalizeFrench(raw));
      const hasPronoun = t.preferredPronouns.some((p) =>
        p.includes("'") ? norm.includes(p) : new RegExp(`\\b${p}\\b`).test(norm)
      );
      const hasContent = norm.split(' ').filter(Boolean).length >= 3;
      const tags = detectPronounErrors(raw);
      const isCorrect = hasPronoun && hasContent && tags.length === 0;
      const isPartial = !isCorrect && hasContent;

      grades.push({
        itemId: t.id,
        label: t.promptLabel,
        earned: isCorrect ? 1 : isPartial ? 0.6 : 0,
        max: 1,
        isCorrect,
        isPartial,
        feedback: isCorrect
          ? 'Super réponse en temps réel ! Pronom et sens parfaits.'
          : !raw.trim()
          ? `Écoutez votre ami et répondez. Exemple : « ${t.modelAnswer} »`
          : `Bonne intention ! Essayez d’intégrer un pronom (${t.preferredPronouns.join(' / ')}). Exemple : « ${t.modelAnswer} »`,
        userAnswer: raw || '(vide)',
        expectedHint: t.modelAnswer,
        skill: 'listening',
        errorTags: isCorrect ? [] : tags.length > 0 ? tags : ['incomplete-response'],
        source: 'dossier',
        stepId: 'act8',
      });
    }
  }

  return grades;
}

export interface DiagnosticSummary {
  prepEarned: number;
  prepMax: number;
  dossierEarned: number;
  dossierMax: number;
  overallPct: number;
  bySkill: Record<SkillCategory, { earned: number; max: number; pct: number }>;
  errorCounts: Record<ErrorTag, number>;
  strengths: string[];
  improvements: Array<{
    title: string;
    detail: string;
    recommendedStepId: string;
    recommendedStepLabel: string;
  }>;
  allGrades: ItemGrade[];
}

export const SKILL_LABELS: Record<SkillCategory, string> = {
  'cod-pronouns': 'Pronoms COD (le, la, l’, les)',
  'coi-pronouns': 'Pronoms COI (lui, leur)',
  'dual-verbs': 'Verbes COD / COI & Double construction',
  'word-order': 'Ordre des mots (Négation & Impératif)',
  listening: 'Compréhension orale (Audio)',
  production: 'Production & Réflexes temps réel',
};

export function buildDiagnosticSummary(state: UserState): DiagnosticSummary {
  const prepGrades = [...PREP_STEPS, ...ALL_STANDALONE_STEPS]
    .filter((s) => state.prepChecked[s.id])
    .flatMap((s) => gradePrepStep(s.id, state));
  const dossierIds = ['act1', 'act2', 'act3', 'act4', 'act5', 'act6', 'act7', 'act8'];
  const dossierGrades = dossierIds
    .filter((id) => state.dossierChecked[id])
    .flatMap((id) => gradeDossierActivity(id, state));

  const allGrades = [...prepGrades, ...dossierGrades];

  const prepEarned = prepGrades.reduce((sum, g) => sum + g.earned, 0);
  const prepMax = prepGrades.reduce((sum, g) => sum + g.max, 0);
  const dossierEarned = dossierGrades.reduce((sum, g) => sum + g.earned, 0);
  const dossierMax = dossierGrades.reduce((sum, g) => sum + g.max, 0);

  const totalEarned = prepEarned + dossierEarned;
  const totalMax = prepMax + dossierMax;
  const overallPct = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;

  const skills: SkillCategory[] = [
    'cod-pronouns',
    'coi-pronouns',
    'dual-verbs',
    'word-order',
    'listening',
    'production',
  ];

  const bySkill = {} as Record<SkillCategory, { earned: number; max: number; pct: number }>;
  for (const sk of skills) {
    const items = allGrades.filter((g) => g.skill === sk);
    const e = items.reduce((s, g) => s + g.earned, 0);
    const m = items.reduce((s, g) => s + g.max, 0);
    bySkill[sk] = {
      earned: Number(e.toFixed(1)),
      max: Number(m.toFixed(1)),
      pct: m > 0 ? Math.round((e / m) * 100) : -1,
    };
  }

  const errorCounts = {} as Record<ErrorTag, number>;
  for (const g of allGrades) {
    for (const tag of g.errorTags) {
      errorCounts[tag] = (errorCounts[tag] || 0) + 1;
    }
  }

  const strengths: string[] = [];
  for (const sk of skills) {
    if (bySkill[sk].pct >= 80) {
      strengths.push(`${SKILL_LABELS[sk]} (${bySkill[sk].pct}% de réussite)`);
    }
  }
  if (strengths.length === 0 && totalMax > 0) {
    strengths.push('Vous avez commencé l’entraînement activement — chaque tentative renforce vos réflexes !');
  }

  const improvements: DiagnosticSummary['improvements'] = [];

  if ((errorCounts['cod-coi-confusion'] || 0) > 0) {
    improvements.push({
      title: 'Distinction COD vs COI',
      detail: `Détectée ${errorCounts['cod-coi-confusion']} fois : vérifiez toujours s’il y a « à + personne » (→ lui/leur) ou un objet direct (→ le/la/l’/les).`,
      recommendedStepId: 'prep-1',
      recommendedStepLabel: 'Revoir Étape 1 : Le Déclic',
    });
  }
  if ((errorCounts['elision-missing'] || 0) > 0) {
    improvements.push({
      title: 'Élision devant une voyelle (l’)',
      detail: `Détectée ${errorCounts['elision-missing']} fois : « le / la » devient toujours « l’ » devant une voyelle (ex. : « je l’ai », « Paola l’invite »).`,
      recommendedStepId: 'prep-2',
      recommendedStepLabel: 'Revoir Étape 2 : Pronoms COD',
    });
  }
  if ((errorCounts['plural-leur-s'] || 0) > 0) {
    improvements.push({
      title: 'Le pronom « leur » ne prend jamais de -s',
      detail: `Détectée ${errorCounts['plural-leur-s']} fois : devant un verbe, on écrit « je leur écris / téléphone » sans -s.`,
      recommendedStepId: 'prep-3',
      recommendedStepLabel: 'Revoir Étape 3 : Pronoms COI',
    });
  }
  if ((errorCounts['verb-classification'] || 0) > 0) {
    improvements.push({
      title: 'Verbes à double construction (COD + COI)',
      detail: `Détectée ${errorCounts['verb-classification']} fois : donner, écrire, conseiller et expliquer acceptent les DEUX catégories.`,
      recommendedStepId: 'prep-4',
      recommendedStepLabel: 'Revoir Étape 4 : Verbes Caméléons',
    });
  }
  if ((errorCounts['negation-order'] || 0) > 0 || (errorCounts['imperative-hyphen'] || 0) > 0) {
    improvements.push({
      title: 'Place du pronom (négation & impératif)',
      detail: 'Négation : « ne + pronom + verbe + pas ». Impératif affirmatif : « donne-lui ! » (avec trait d’union).',
      recommendedStepId: 'prep-5',
      recommendedStepLabel: 'Revoir Étape 5 : Négation & Impératif',
    });
  }
  if ((errorCounts['accent-missing'] || 0) > 0) {
    improvements.push({
      title: 'Accents français (é, è, à, ç)',
      detail: `Détectée ${errorCounts['accent-missing']} fois : vos pronoms étaient bons, mais utilisez la barre d’accents sous chaque champ pour parfaire l’orthographe !`,
      recommendedStepId: 'prep-2',
      recommendedStepLabel: 'Pratiquer avec la barre d’accents',
    });
  }
  if ((errorCounts['listening-detail'] || 0) > 0) {
    improvements.push({
      title: 'Écoute active des détails',
      detail: 'Utilisez le bouton 0.8× du lecteur audio pour repérer chaque indice clé dans les dialogues.',
      recommendedStepId: 'prep-6',
      recommendedStepLabel: 'S’entraîner au Simulateur Temps Réel',
    });
  }

  return {
    prepEarned: Number(prepEarned.toFixed(1)),
    prepMax: Number(prepMax.toFixed(1)),
    dossierEarned: Number(dossierEarned.toFixed(1)),
    dossierMax: Number(dossierMax.toFixed(1)),
    overallPct,
    bySkill,
    errorCounts,
    strengths,
    improvements,
    allGrades,
  };
}
