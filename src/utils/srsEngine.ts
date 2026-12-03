import { ALL_STANDALONE_MODULES } from '../data/modules';
import { PREP_STEPS } from '../data/prepData';
import type { CefrLevel } from '../data/curriculumCatalog';

export interface SrsCard {
  id: string;
  moduleTitle: string;
  level: CefrLevel;
  prompt: string;
  context?: string;
  accepted: string[];
  modelAnswer: string;
  explanation: string;
  audioUrl?: string;
  expectedPronoun?: string;
}

export interface SrsRecord {
  cardId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewAt: number; // epoch ms
  lastConfidence?: 'low' | 'mid' | 'high';
  hypercorrectionCount: number;
}

export type SrsState = Record<string, SrsRecord>;

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Standard SM-2 spaced repetition update (Wozniak / Cepeda et al. spacing effect).
 * quality: 1 = Again (forgot), 3 = Hard, 4 = Good, 5 = Easy
 */
export function updateSrsRecord(
  prev: SrsRecord | undefined,
  cardId: string,
  quality: 1 | 3 | 4 | 5,
  confidence: 'low' | 'mid' | 'high',
  now: number = Date.now()
): SrsRecord {
  const base: SrsRecord = prev || {
    cardId,
    intervalDays: 0,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewAt: now,
    hypercorrectionCount: 0,
  };

  let { intervalDays, easeFactor, repetitions, hypercorrectionCount } = base;

  // Hypercorrection Effect (Butterfield & Metcalfe, 2001):
  // High confidence + wrong answer -> flag for high-priority reinforcement
  if (quality < 3 && confidence === 'high') {
    hypercorrectionCount += 1;
  }

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1; // review tomorrow (or immediately in session)
  } else {
    if (repetitions === 0) intervalDays = 1;
    else if (repetitions === 1) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * easeFactor);
    repetitions += 1;
  }

  easeFactor = Math.max(
    1.3,
    Number((easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2))
  );

  return {
    cardId,
    intervalDays,
    easeFactor,
    repetitions,
    nextReviewAt: now + intervalDays * DAY_MS,
    lastConfidence: confidence,
    hypercorrectionCount,
  };
}

/**
 * Builds the complete pool of retrievable flashcards across ALL 18 live modules
 * (COD/COI flagship + 17 standalone A1-B1 modules) for SRS & Interleaved Practice.
 */
export function getAllMasteryCards(): SrsCard[] {
  const cards: SrsCard[] = [];

  // 1. Flagship COD/COI typed & blind items
  for (const step of PREP_STEPS) {
    for (const ex of step.exercises) {
      if (ex.kind === 'typed') {
        cards.push({
          id: ex.id,
          moduleTitle: 'COD & COI',
          level: 'A2',
          prompt: ex.prompt,
          context: ex.context,
          accepted: ex.accepted,
          modelAnswer: ex.modelAnswer,
          explanation: ex.explanation,
          audioUrl: ex.audioUrl,
          expectedPronoun: ex.expectedPronoun,
        });
      }
    }
  }

  // 2. All 17 standalone modules (typed + blind listening)
  for (const mod of ALL_STANDALONE_MODULES) {
    for (const step of mod.steps) {
      for (const ex of step.exercises) {
        if (ex.kind === 'typed') {
          cards.push({
            id: ex.id,
            moduleTitle: mod.title,
            level: mod.level,
            prompt: ex.prompt,
            context: ex.context,
            accepted: ex.accepted,
            modelAnswer: ex.modelAnswer,
            explanation: ex.explanation,
            audioUrl: ex.audioUrl,
            expectedPronoun: ex.expectedPronoun,
          });
        }
      }
    }
  }

  return cards;
}

/**
 * Selects an interleaved, unlabeled mix of cards across distinct modules
 * (Rohrer & Taylor, 2007 — forces rule discrimination instead of blocked repetition).
 */
export function buildInterleavedSession(
  level: 'ALL' | CefrLevel,
  count: number = 8
): SrsCard[] {
  const pool = getAllMasteryCards().filter((c) => level === 'ALL' || c.level === level);
  // Group by module so we pull from as many distinct topics as possible
  const byMod = new Map<string, SrsCard[]>();
  for (const c of pool) {
    const arr = byMod.get(c.moduleTitle) || [];
    arr.push(c);
    byMod.set(c.moduleTitle, arr);
  }

  const modules = Array.from(byMod.keys()).sort(() => Math.random() - 0.5);
  const picked: SrsCard[] = [];
  let safety = 0;

  while (picked.length < count && safety < 100) {
    safety++;
    for (const modName of modules) {
      if (picked.length >= count) break;
      const list = byMod.get(modName);
      if (list && list.length > 0) {
        const idx = Math.floor(Math.random() * list.length);
        const [item] = list.splice(idx, 1);
        picked.push(item);
      }
    }
  }

  return picked;
}

export function getDueSrsCards(srs: SrsState, limit: number = 10): SrsCard[] {
  const now = Date.now();
  const all = getAllMasteryCards();

  // Priority 1: Hypercorrection alerts & overdue cards already in SRS
  const dueExisting = all
    .filter((c) => srs[c.id] && srs[c.id].nextReviewAt <= now)
    .sort((a, b) => {
      const ha = srs[a.id]?.hypercorrectionCount || 0;
      const hb = srs[b.id]?.hypercorrectionCount || 0;
      if (hb !== ha) return hb - ha;
      return (srs[a.id]?.nextReviewAt || 0) - (srs[b.id]?.nextReviewAt || 0);
    });

  // Priority 2: If fewer than `limit` due cards, introduce fresh cards from across modules
  if (dueExisting.length >= limit) return dueExisting.slice(0, limit);

  const unseen = all
    .filter((c) => !srs[c.id])
    .sort(() => Math.random() - 0.5);

  return [...dueExisting, ...unseen].slice(0, limit);
}
