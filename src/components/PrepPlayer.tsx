import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { ItemGrade, PrepStep, UserState } from '../types/lesson';
import { gradePrepStep } from '../utils/gradeEngine';
import { FrenchInput } from './AccentBar';
import { AudioPlayer } from './AudioPlayer';
import { VoiceRecorder } from './VoiceRecorder';

interface PrepPlayerProps {
  step: PrepStep;
  state: UserState;
  onUpdateAnswer: (itemId: string, val: string) => void;
  onUpdateDualVerb: (itemId: string, field: 'cod' | 'coi') => void;
  onSubmitStep: (stepId: string) => void;
  onResetStep: (stepId: string) => void;
  onNext: () => void;
  nextLabel: string;
  moduleContext?: {
    title: string;
    levelTag: string;
    totalSteps: number;
    steps: PrepStep[];
    onSelectStep: (stepId: string) => void;
    onBackToLibrary: () => void;
  };
}

export const PrepPlayer: React.FC<PrepPlayerProps> = ({
  step,
  state,
  onUpdateAnswer,
  onUpdateDualVerb,
  onSubmitStep,
  onResetStep,
  onNext,
  nextLabel,
  moduleContext,
}) => {
  const isChecked = !!state.prepChecked[step.id];
  const grades: ItemGrade[] = isChecked ? gradePrepStep(step.id, state) : [];
  const gradeMap = new Map(grades.map((g) => [g.itemId, g]));

  // Optional Real-Time Countdown Timer for Step 6 Simulator
  const [timerMode, setTimerMode] = useState<number>(0); // 0 = off, 12 = 12s
  const [activeTimerId, setActiveTimerId] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [revealedBlind, setRevealedBlind] = useState<Record<string, boolean>>({});
  // Active Retrieval Practice toggle (Roediger & Karpicke, 2006): hide rules while answering!
  const [retrievalMode, setRetrievalMode] = useState<boolean>(false);

  useEffect(() => {
    if (!activeTimerId || secondsLeft <= 0) return;
    const t = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [activeTimerId, secondsLeft]);

  const startTimer = (id: string) => {
    if (timerMode <= 0) return;
    setActiveTimerId(id);
    setSecondsLeft(timerMode);
  };

  const totalEarned = grades.reduce((s, g) => s + g.earned, 0);
  const totalMax = grades.reduce((s, g) => s + g.max, 0);
  const pct = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;

  return (
    <div className="lesson-stage">
      <header className="stage-header">
        {moduleContext && (
          <div className="module-topbar">
            <button
              type="button"
              className="link-btn"
              onClick={moduleContext.onBackToLibrary}
            >
              <ArrowLeft size={14} /> Retour aux 18 Modules
            </button>
            <div className="module-stepper">
              {moduleContext.steps.map((s) => {
                const done = !!state.prepChecked[s.id];
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`chip-btn ${s.id === step.id ? 'is-active' : ''}`}
                    onClick={() => moduleContext.onSelectStep(s.id)}
                  >
                    {done ? '✓ ' : ''}
                    {s.number}. {s.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        <div className="stage-header__eyebrow">
          <span className="pill pill--teal">
            {moduleContext
              ? `${moduleContext.levelTag} · ${moduleContext.title} · Étape ${step.number} / ${moduleContext.totalSteps}`
              : `Préparation · Étape ${step.number} / 7`}
          </span>
          <span className="pill pill--soft">
            <Clock size={13} /> {step.duration}
          </span>
          {!moduleContext && <span className="pill pill--soft">Zéro spoiler du dossier</span>}
        </div>
        <h1 className="stage-header__title">{step.title}</h1>
        <p className="stage-header__subtitle">{step.subtitle}</p>
        <div className="objective-banner">
          <Sparkles size={16} />
          <span>
            <strong>Objectif :</strong> {step.objective}
          </span>
        </div>
      </header>

      {/* Concept Cards (can be hidden in Active Retrieval Mode) */}
      <section className="section-block">
        <div className="section-heading-row">
          <h2 className="section-heading">1. Comprendre le réflexe</h2>
          <button
            type="button"
            className={`chip-btn ${retrievalMode ? 'is-active' : ''}`}
            onClick={() => setRetrievalMode((v) => !v)}
            title="Masquer les règles pendant les exercices pour tester votre vraie mémoire (Rappel Actif)"
          >
            {retrievalMode ? <Eye size={13} /> : <EyeOff size={13} />}
            {retrievalMode ? 'Afficher les règles' : 'Mode Rappel Actif (masquer les règles)'}
          </button>
        </div>
        {retrievalMode ? (
          <div className="example-callout">
            <strong>Mode Rappel Actif activé :</strong> les règles sont masquées pour forcer la récupération en mémoire (Roediger & Karpicke). Cliquez sur « Afficher les règles » si besoin !
          </div>
        ) : (
        <div className="concept-grid">
          {step.concepts.map((card, idx) => (
            <article key={idx} className="concept-card">
              <span className="concept-card__badge">{card.badge}</span>
              <h3 className="concept-card__title">{card.title}</h3>
              <p className="concept-card__summary">{card.summary}</p>
              {card.formula && <div className="concept-card__formula">{card.formula}</div>}
              <ul className="concept-card__list">
                {card.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              {card.audioUrl && (
                <div className="concept-card__audio">
                  <AudioPlayer src={card.audioUrl} label={card.audioLabel} compact />
                </div>
              )}
              {card.tip && (
                <div className="concept-card__tip">
                  <Lightbulb size={15} />
                  <span>{card.tip}</span>
                </div>
              )}
            </article>
          ))}
        </div>
        )}
      </section>

      {/* Practice Drills */}
      <section className="section-block">
        <div className="section-heading-row">
          <h2 className="section-heading">2. Entraînement guidé</h2>
          {step.exercises.some((e) => e.kind === 'simulator') && (
            <div className="timer-toggle">
              <span>Chrono temps réel :</span>
              {[0, 12, 8].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`chip-btn ${timerMode === sec ? 'is-active' : ''}`}
                  onClick={() => {
                    setTimerMode(sec);
                    setActiveTimerId(null);
                  }}
                >
                  {sec === 0 ? 'Libre' : `${sec}s`}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="exercise-stack">
          {step.exercises.map((ex, idx) => {
            const grade = gradeMap.get(ex.id);

            if (ex.kind === 'choice') {
              const selected = state.prepAnswers[ex.id];
              return (
                <div
                  key={ex.id}
                  className={`exercise-card ${
                    grade ? (grade.isCorrect ? 'is-correct' : 'is-wrong') : ''
                  }`}
                >
                  <div className="exercise-card__head">
                    <span className="exercise-num">#{idx + 1}</span>
                    <p className="exercise-prompt">{ex.prompt}</p>
                  </div>
                  <div className="choice-grid">
                    {ex.options.map((opt, optIdx) => {
                      const isSel = selected === String(optIdx);
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          className={`choice-btn ${isSel ? 'is-selected' : ''}`}
                          onClick={() => onUpdateAnswer(ex.id, String(optIdx))}
                        >
                          <span className="choice-btn__letter">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {grade && <FeedbackBox grade={grade} />}
                </div>
              );
            }

            if (ex.kind === 'typed') {
              return (
                <div
                  key={ex.id}
                  className={`exercise-card ${
                    grade
                      ? grade.isCorrect
                        ? 'is-correct'
                        : grade.isPartial
                        ? 'is-partial'
                        : 'is-wrong'
                      : ''
                  }`}
                >
                  <div className="exercise-card__head">
                    <span className="exercise-num">#{idx + 1}</span>
                    <div style={{ flex: 1 }}>
                      <p className="exercise-prompt">{ex.prompt}</p>
                      {ex.context && <p className="exercise-context">{ex.context}</p>}
                    </div>
                    {ex.blindTranscript && (
                      <button
                        type="button"
                        className="chip-btn"
                        onClick={() =>
                          setRevealedBlind((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                        }
                      >
                        {revealedBlind[ex.id] ? <EyeOff size={13} /> : <Eye size={13} />}
                        {revealedBlind[ex.id] ? 'Masquer indice' : 'Indice texte'}
                      </button>
                    )}
                  </div>
                  {ex.audioUrl && (
                    <div className="exercise-audio">
                      <AudioPlayer
                        src={ex.audioUrl}
                        label={ex.blindTranscript ? 'Écoute aveugle (essayez sans lire !)' : 'Écouter la question'}
                        compact
                      />
                    </div>
                  )}
                  {ex.blindTranscript && (revealedBlind[ex.id] || isChecked) && (
                    <div className="transcript-box">« {ex.blindTranscript} »</div>
                  )}
                  <FrenchInput
                    value={state.prepAnswers[ex.id] || ''}
                    onChange={(v) => onUpdateAnswer(ex.id, v)}
                    placeholder={ex.placeholder}
                  />
                  {grade && <FeedbackBox grade={grade} />}
                </div>
              );
            }

            if (ex.kind === 'dual-verb') {
              const sel = state.prepDualVerbs[ex.id] || { cod: false, coi: false };
              return (
                <div
                  key={ex.id}
                  className={`exercise-card exercise-card--verb ${
                    grade
                      ? grade.isCorrect
                        ? 'is-correct'
                        : grade.isPartial
                        ? 'is-partial'
                        : 'is-wrong'
                      : ''
                  }`}
                >
                  <div className="verb-row">
                    <div>
                      <div className="verb-title">{ex.verb}</div>
                      <div className="verb-hint">{ex.exampleHint}</div>
                    </div>
                    <div className="verb-toggles">
                      <button
                        type="button"
                        className={`bucket-toggle ${sel.cod ? 'is-cod' : ''}`}
                        onClick={() => onUpdateDualVerb(ex.id, 'cod')}
                      >
                        COD (quelque chose / quelqu’un)
                      </button>
                      <button
                        type="button"
                        className={`bucket-toggle ${sel.coi ? 'is-coi' : ''}`}
                        onClick={() => onUpdateDualVerb(ex.id, 'coi')}
                      >
                        COI (à quelqu’un)
                      </button>
                    </div>
                  </div>
                  {grade && <FeedbackBox grade={grade} />}
                </div>
              );
            }

            // Real-time Simulator item
            return (
              <div
                key={ex.id}
                className={`exercise-card ${
                  grade
                    ? grade.isCorrect
                      ? 'is-correct'
                      : grade.isPartial
                      ? 'is-partial'
                      : 'is-wrong'
                    : ''
                }`}
              >
                <div className="exercise-card__head">
                  <span className="exercise-num">Q{idx + 1}</span>
                  <div style={{ flex: 1 }}>
                    <p className="exercise-prompt">« {ex.questionText} »</p>
                    <p className="exercise-context">Indice verbe : {ex.verbHint}</p>
                  </div>
                  {timerMode > 0 && (
                    <button
                      type="button"
                      className={`timer-badge ${
                        activeTimerId === ex.id && secondsLeft <= 3 ? 'is-urgent' : ''
                      }`}
                      onClick={() => startTimer(ex.id)}
                    >
                      <Clock size={14} />
                      {activeTimerId === ex.id ? `${secondsLeft}s` : `Lancer ${timerMode}s`}
                    </button>
                  )}
                </div>
                <div className="exercise-audio">
                  <AudioPlayer
                    src={ex.questionAudio}
                    label="Question du professeur (écoutez et répondez !)"
                    compact
                  />
                </div>
                <VoiceRecorder label="Répondre à voix haute (micro)" />
                <FrenchInput
                  value={state.prepAnswers[ex.id] || ''}
                  onChange={(v) => onUpdateAnswer(ex.id, v)}
                  placeholder="Oui, je ... / Non, je ne ... pas"
                />
                {grade && (
                  <>
                    <FeedbackBox grade={grade} />
                    <div className="model-audio-box">
                      <AudioPlayer
                        src={ex.modelAudio}
                        label="Écouter la réponse modèle"
                        compact
                      />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Bar */}
        <div className="stage-actions">
          <div className="stage-actions__left">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onSubmitStep(step.id)}
            >
              <CheckCircle2 size={17} />
              {isChecked ? 'Recorriger cette étape' : 'Vérifier mes réponses'}
            </button>
            {isChecked && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => onResetStep(step.id)}
              >
                <RotateCcw size={15} /> Recommencer
              </button>
            )}
          </div>

          {isChecked && (
            <div className="stage-score-pill">
              Score : <strong>{Number(totalEarned.toFixed(1))} / {totalMax}</strong> ({pct}%)
            </div>
          )}

          <button type="button" className="btn btn--secondary" onClick={onNext}>
            {nextLabel}
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export const FeedbackBox: React.FC<{ grade: ItemGrade }> = ({ grade }) => {
  return (
    <div
      className={`feedback-box ${
        grade.isCorrect ? 'is-ok' : grade.isPartial ? 'is-partial' : 'is-err'
      }`}
    >
      {grade.isCorrect ? (
        <CheckCircle2 size={16} />
      ) : grade.isPartial ? (
        <HelpCircle size={16} />
      ) : (
        <XCircle size={16} />
      )}
      <span>{grade.feedback}</span>
    </div>
  );
};
