import type { CefrLevel, SubjectCategory } from '../curriculumCatalog';
import type { PrepStep, SkillCategory } from '../../types/lesson';

export interface AudioClipSpec {
  file: string; // relative path under /audio/modules/<slug>/<file>.mp3
  voice: 'Thomas' | 'Amélie';
  rate: number;
  text: string;
}

export interface StandaloneModuleInput {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  level: CefrLevel;
  levelTag: string;
  category: SubjectCategory;
  duration: string;
  objective: string;
  skill: SkillCategory;
  concept: {
    badge: string;
    title: string;
    summary: string;
    formula: string;
    bullets: string[];
    tip: string;
    audioText: string;
  };
  choices: Array<{
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
  typed: Array<{
    prompt: string;
    context: string;
    placeholder: string;
    accepted: string[];
    modelAnswer: string;
    explanation: string;
  }>;
  blind: Array<{
    prompt: string;
    transcript: string;
    accepted: string[];
    explanation: string;
  }>;
  simulator: Array<{
    questionText: string;
    modelAudioText: string;
    modelAnswers: string[];
    requiredKeyword: string;
    verbHint: string;
    explanation: string;
  }>;
}

export interface BuiltStandaloneModule {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  level: CefrLevel;
  levelTag: string;
  category: SubjectCategory;
  duration: string;
  objective: string;
  steps: PrepStep[];
  audioClips: AudioClipSpec[];
}

export function buildStandaloneModule(input: StandaloneModuleInput): BuiltStandaloneModule {
  const baseAudio = `/audio/modules/${input.slug}`;
  const audioClips: AudioClipSpec[] = [];

  audioClips.push({
    file: 'concept',
    voice: 'Thomas',
    rate: input.level === 'A1' ? 154 : input.level === 'A2' ? 160 : 165,
    text: input.concept.audioText,
  });

  const step1: PrepStep = {
    id: `${input.id}-s1`,
    number: 1,
    title: 'Règles & Déclic',
    subtitle: input.subtitle,
    duration: '6 min',
    skill: input.skill,
    objective: input.objective,
    concepts: [
      {
        badge: input.concept.badge,
        title: input.concept.title,
        summary: input.concept.summary,
        formula: input.concept.formula,
        bullets: input.concept.bullets,
        tip: input.concept.tip,
        audioUrl: `${baseAudio}/concept.mp3`,
        audioLabel: 'Écouter l’exemple clé',
      },
    ],
    exercises: input.choices.map((c, idx) => ({
      id: `${input.id}-c${idx + 1}`,
      kind: 'choice',
      prompt: c.prompt,
      options: c.options,
      correctIndex: c.correctIndex,
      explanation: c.explanation,
      skill: input.skill,
    })),
  };

  const step2: PrepStep = {
    id: `${input.id}-s2`,
    number: 2,
    title: 'Pratique Guidée',
    subtitle: 'Transformations & phrases à taper avec la barre d’accents français',
    duration: '7 min',
    skill: input.skill,
    objective: 'Appliquer la règle activement à l’écrit avec précision et accents corrects.',
    concepts: [
      {
        badge: 'Méthode Écrite',
        title: 'Vérifiez toujours votre formule avant de valider',
        summary: 'Utilisez la barre d’accents sous chaque champ pour écrire un français impeccable.',
        formula: input.concept.formula,
        bullets: input.concept.bullets.slice(0, 2),
      },
    ],
    exercises: input.typed.map((t, idx) => ({
      id: `${input.id}-t${idx + 1}`,
      kind: 'typed',
      prompt: t.prompt,
      context: t.context,
      placeholder: t.placeholder,
      accepted: t.accepted,
      modelAnswer: t.modelAnswer,
      explanation: t.explanation,
      skill: input.skill,
    })),
  };

  const step3: PrepStep = {
    id: `${input.id}-s3`,
    number: 3,
    title: 'Écoute Aveugle & Dictée',
    subtitle: 'Compréhension orale pure — le texte reste masqué pendant l’écoute',
    duration: '6 min',
    skill: 'listening',
    objective: 'Reconnaître immédiatement les structures de cette leçon à l’oreille sans lire.',
    concepts: [
      {
        badge: 'Labo Écoute',
        title: 'Entraînez votre oreille avant de lire',
        summary: 'Passez en vitesse 0.8× si nécessaire, puis réécoutez à vitesse normale 1×.',
        bullets: [
          'Écoutez d’abord sans cliquer sur « Indice texte ».',
          'Écrivez la phrase exacte avec la barre d’accents français.',
        ],
      },
    ],
    exercises: input.blind.map((b, idx) => {
      const clipName = `blind-${idx + 1}`;
      audioClips.push({
        file: clipName,
        voice: idx % 2 === 0 ? 'Amélie' : 'Thomas',
        rate: input.level === 'A1' ? 152 : input.level === 'A2' ? 158 : 162,
        text: b.transcript,
      });
      return {
        id: `${input.id}-b${idx + 1}`,
        kind: 'typed',
        prompt: b.prompt,
        audioUrl: `${baseAudio}/${clipName}.mp3`,
        blindTranscript: b.transcript,
        placeholder: 'Écrivez la phrase entendue...',
        accepted: b.accepted,
        modelAnswer: b.transcript,
        explanation: b.explanation,
        skill: 'listening',
      };
    }),
  };

  const step4: PrepStep = {
    id: `${input.id}-s4`,
    number: 4,
    title: 'Simulateur Temps Réel',
    subtitle: 'Répondez à votre professeur à voix haute (micro) et à l’écrit',
    duration: '7 min',
    skill: 'production',
    objective: 'Automatiser vos réponses orales et écrites en conditions réelles de cours.',
    concepts: [
      {
        badge: 'Coaching Oral',
        title: 'Parlez d’abord, tapez ensuite',
        summary: 'Activez le chrono (12s ou 8s), enregistrez votre voix au micro, puis comparez avec le modèle natif.',
        bullets: [
          'Appuyez sur le micro pour entendre votre propre prononciation.',
          'Comparez votre phrase avec l’audio modèle après validation.',
        ],
      },
    ],
    exercises: input.simulator.map((s, idx) => {
      const qFile = `sim-q${idx + 1}`;
      const aFile = `sim-a${idx + 1}`;
      audioClips.push(
        {
          file: qFile,
          voice: idx % 2 === 0 ? 'Thomas' : 'Amélie',
          rate: input.level === 'A1' ? 155 : input.level === 'A2' ? 160 : 165,
          text: s.questionText,
        },
        {
          file: aFile,
          voice: idx % 2 === 0 ? 'Amélie' : 'Thomas',
          rate: input.level === 'A1' ? 155 : input.level === 'A2' ? 160 : 165,
          text: s.modelAudioText,
        }
      );
      return {
        id: `${input.id}-sim${idx + 1}`,
        kind: 'simulator',
        questionText: s.questionText,
        questionAudio: `${baseAudio}/${qFile}.mp3`,
        modelAudio: `${baseAudio}/${aFile}.mp3`,
        modelAnswers: s.modelAnswers,
        requiredPronoun: s.requiredKeyword,
        verbHint: s.verbHint,
        explanation: s.explanation,
        skill: 'production',
      };
    }),
  };

  return {
    id: input.id,
    slug: input.slug,
    title: input.title,
    subtitle: input.subtitle,
    level: input.level,
    levelTag: input.levelTag,
    category: input.category,
    duration: input.duration,
    objective: input.objective,
    steps: [step1, step2, step3, step4],
    audioClips,
  };
}
