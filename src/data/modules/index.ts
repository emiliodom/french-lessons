import { MODULE_A1_ARTICLES } from './a1-articles-genre.ts';
import { MODULE_A1_CAFE } from './a1-cafe-restaurant.ts';
import { MODULE_A1_FUTUR_PROCHE } from './a1-futur-proche-passe-recent.ts';
import { MODULE_A1_PHONETIQUE } from './a1-liaisons-nasales.ts';
import { MODULE_A1_PRESENT } from './a1-present-essentiel.ts';
import { MODULE_A1_VILLE } from './a1-ville-directions.ts';
import { MODULE_A2_COMPARER } from './a2-comparer-justifier.ts';
import { MODULE_A2_IMPARFAIT } from './a2-imparfait-vs-pc.ts';
import { MODULE_A2_LOGEMENT } from './a2-logement-reservations.ts';
import { MODULE_A2_PASSE_COMPOSE } from './a2-passe-compose-avoir-etre.ts';
import { MODULE_A2_Y_EN } from './a2-pronoms-y-en.ts';
import { MODULE_B1_CONNECTEURS } from './b1-connecteurs-opinion.ts';
import { MODULE_B1_DOUBLE_PRONOMS } from './b1-double-pronoms.ts';
import { MODULE_B1_FUTUR_COND } from './b1-futur-simple-conditionnel.ts';
import { MODULE_B1_HYPOTHESES } from './b1-hypotheses-si.ts';
import { MODULE_B1_RELATIFS } from './b1-pronoms-relatifs.ts';
import { MODULE_B1_SUBJONCTIF } from './b1-subjonctif-present.ts';
import type { BuiltStandaloneModule } from './moduleBuilder.ts';
import type { PrepStep } from '../../types/lesson.ts';

export const ALL_STANDALONE_MODULES: BuiltStandaloneModule[] = [
  // A1 (6)
  MODULE_A1_ARTICLES,
  MODULE_A1_PRESENT,
  MODULE_A1_FUTUR_PROCHE,
  MODULE_A1_CAFE,
  MODULE_A1_VILLE,
  MODULE_A1_PHONETIQUE,
  // A2 (5 + COD/COI flagship = 6)
  MODULE_A2_Y_EN,
  MODULE_A2_PASSE_COMPOSE,
  MODULE_A2_IMPARFAIT,
  MODULE_A2_LOGEMENT,
  MODULE_A2_COMPARER,
  // B1 (6)
  MODULE_B1_RELATIFS,
  MODULE_B1_DOUBLE_PRONOMS,
  MODULE_B1_FUTUR_COND,
  MODULE_B1_SUBJONCTIF,
  MODULE_B1_CONNECTEURS,
  MODULE_B1_HYPOTHESES,
];

export const ALL_STANDALONE_STEPS: PrepStep[] = ALL_STANDALONE_MODULES.flatMap((m) => m.steps);

export function getStandaloneModuleById(id: string): BuiltStandaloneModule | undefined {
  return ALL_STANDALONE_MODULES.find((m) => m.id === id);
}

export function getStandaloneStepById(stepId: string): {
  module: BuiltStandaloneModule;
  step: PrepStep;
} | undefined {
  for (const mod of ALL_STANDALONE_MODULES) {
    const step = mod.steps.find((s) => s.id === stepId);
    if (step) return { module: mod, step };
  }
  return undefined;
}
