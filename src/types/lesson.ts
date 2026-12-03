export type ErrorTag =
  | 'cod-coi-confusion'
  | 'elision-missing'
  | 'plural-leur-s'
  | 'negation-order'
  | 'imperative-hyphen'
  | 'gender-number'
  | 'accent-missing'
  | 'listening-detail'
  | 'verb-classification'
  | 'incomplete-response';

export type SkillCategory =
  | 'cod-pronouns'
  | 'coi-pronouns'
  | 'dual-verbs'
  | 'word-order'
  | 'listening'
  | 'production';

export interface ItemGrade {
  itemId: string;
  label: string;
  earned: number;
  max: number;
  isCorrect: boolean;
  isPartial?: boolean;
  feedback: string;
  userAnswer: string;
  expectedHint?: string;
  skill: SkillCategory;
  errorTags: ErrorTag[];
  source: 'prep' | 'dossier';
  stepId: string;
}

export interface PrepChoiceItem {
  id: string;
  kind: 'choice';
  prompt: string;
  context?: string;
  audioUrl?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  skill: SkillCategory;
  wrongTag?: ErrorTag;
}

export interface PrepTypedItem {
  id: string;
  kind: 'typed';
  prompt: string;
  context?: string;
  audioUrl?: string;
  blindTranscript?: string;
  placeholder: string;
  accepted: string[];
  modelAnswer: string;
  explanation: string;
  skill: SkillCategory;
  expectedPronoun?: string;
}

export interface PrepDualVerbItem {
  id: string;
  kind: 'dual-verb';
  verb: string;
  exampleHint: string;
  acceptsCod: boolean;
  acceptsCoi: boolean;
  explanation: string;
}

export interface PrepSimulatorItem {
  id: string;
  kind: 'simulator';
  questionText: string;
  questionAudio: string;
  modelAudio: string;
  modelAnswers: string[];
  requiredPronoun: string;
  verbHint: string;
  explanation: string;
  skill: SkillCategory;
}

export type PrepExerciseItem =
  | PrepChoiceItem
  | PrepTypedItem
  | PrepDualVerbItem
  | PrepSimulatorItem;

export interface PrepConceptCard {
  title: string;
  badge: string;
  summary: string;
  bullets: string[];
  formula?: string;
  audioUrl?: string;
  audioLabel?: string;
  tip?: string;
}

export interface PrepStep {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  skill: SkillCategory;
  objective: string;
  concepts: PrepConceptCard[];
  exercises: PrepExerciseItem[];
}

export interface UserState {
  // Prep answers keyed by itemId
  prepAnswers: Record<string, string>;
  // Dual verb selections in prep: itemId -> { cod: boolean, coi: boolean }
  prepDualVerbs: Record<string, { cod: boolean; coi: boolean }>;
  // Which prep steps have been submitted/checked
  prepChecked: Record<string, boolean>;

  // Dossier answers
  dossier: {
    act1a: Record<string, string>;
    act1b: Record<string, string>;
    act2: Record<string, number>; // question index -> crossed out option index
    act3: { jose: number[]; caterina: number[] };
    act4: Record<string, { cod: boolean; coi: boolean }>;
    act5: Array<{ question: string; answer: string }>;
    act6: Record<string, string>;
    act7: string;
    act8: Record<string, string>;
  };
  dossierChecked: Record<string, boolean>;
}
