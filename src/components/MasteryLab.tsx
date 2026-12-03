import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  RefreshCw,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { CefrLevel } from '../data/curriculumCatalog';
import { SHADOWING_STORIES } from '../data/shadowingStories';
import { checkFrenchTypedAnswer } from '../utils/frenchGrading';
import {
  buildInterleavedSession,
  getDueSrsCards,
  updateSrsRecord,
  type SrsCard,
  type SrsState,
} from '../utils/srsEngine';
import { FrenchInput } from './AccentBar';
import { AudioPlayer } from './AudioPlayer';
import { VoiceRecorder } from './VoiceRecorder';

const SRS_STORAGE_KEY = 'cosmopolite-srs-state-v1';

function loadSrs(): SrsState {
  try {
    const raw = localStorage.getItem(SRS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export const MasteryLab: React.FC = () => {
  const [tab, setTab] = useState<'srs' | 'interleaved' | 'shadowing'>('srs');
  const [srs, setSrs] = useState<SrsState>(loadSrs);

  useEffect(() => {
    try {
      localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(srs));
    } catch {
      // ignore
    }
  }, [srs]);

  // SRS & Interleaved shared card player state
  const [interleavedLevel, setInterleavedLevel] = useState<'ALL' | CefrLevel>('ALL');
  const [queue, setQueue] = useState<SrsCard[]>(() => getDueSrsCards(loadSrs(), 8));
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [confidence, setConfidence] = useState<'low' | 'mid' | 'high'>('mid');
  const [checked, setChecked] = useState<ReturnType<typeof checkFrenchTypedAnswer> | null>(null);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0, hypercorrections: 0 });

  // Shadowing tab state
  const [storyLevel, setStoryLevel] = useState<CefrLevel>('A2');
  const [showTranslations, setShowTranslations] = useState(false);

  const startMode = (nextTab: 'srs' | 'interleaved', lvl: 'ALL' | CefrLevel = interleavedLevel) => {
    const nextQueue =
      nextTab === 'srs' ? getDueSrsCards(srs, 8) : buildInterleavedSession(lvl, 8);
    setQueue(nextQueue);
    setIdx(0);
    setAnswer('');
    setChecked(null);
    setConfidence('mid');
    setSessionStats({ correct: 0, total: 0, hypercorrections: 0 });
  };

  const currentCard = queue[idx];
  const isFinished = idx >= queue.length;

  const handleCheck = () => {
    if (!currentCard) return;
    const res = checkFrenchTypedAnswer(
      answer,
      currentCard.accepted,
      1,
      currentCard.expectedPronoun,
      currentCard.modelAnswer
    );
    setChecked(res);
    const isHyper = !res.isCorrect && confidence === 'high';
    setSessionStats((prev) => ({
      correct: prev.correct + (res.isCorrect ? 1 : 0),
      total: prev.total + 1,
      hypercorrections: prev.hypercorrections + (isHyper ? 1 : 0),
    }));
  };

  const handleRateAndNext = (quality: 1 | 3 | 4 | 5) => {
    if (!currentCard) return;
    setSrs((prev) => ({
      ...prev,
      [currentCard.id]: updateSrsRecord(prev[currentCard.id], currentCard.id, quality, confidence),
    }));
    setIdx((i) => i + 1);
    setAnswer('');
    setChecked(null);
    setConfidence('mid');
  };

  const trackedCount = Object.keys(srs).length;
  const dueNowCount = Object.values(srs).filter((r) => r.nextReviewAt <= Date.now()).length;
  const hyperCount = Object.values(srs).reduce((s, r) => s + (r.hypercorrectionCount || 0), 0);

  const activeStory =
    SHADOWING_STORIES.find((s) => s.level === storyLevel) || SHADOWING_STORIES[0];

  return (
    <div className="lesson-stage">
      <header className="stage-header">
        <div className="stage-header__eyebrow">
          <span className="pill pill--teal">Sciences Cognitives & Acquisition (SLA)</span>
          <span className="pill pill--soft">SM-2 · Interleaving · Shadowing i+1</span>
        </div>
        <h1 className="stage-header__title">Labo Maîtrise Durable</h1>
        <p className="stage-header__subtitle">
          Les 4 leviers scientifiquement prouvés pour ancrer vos réflexes en mémoire à long terme : répétition espacée, pratique entrelacée sans étiquette, calibration de confiance et shadowing audio.
        </p>
      </header>

      {/* Mode Switcher */}
      <div className="lab-tabs">
        <button
          type="button"
          className={`lab-tab ${tab === 'srs' ? 'is-active' : ''}`}
          onClick={() => {
            setTab('srs');
            startMode('srs');
          }}
        >
          <Brain size={16} />
          <span>Révision Espacée (SM-2)</span>
        </button>
        <button
          type="button"
          className={`lab-tab ${tab === 'interleaved' ? 'is-active' : ''}`}
          onClick={() => {
            setTab('interleaved');
            startMode('interleaved');
          }}
        >
          <Shuffle size={16} />
          <span>Entraînement Entrelacé</span>
        </button>
        <button
          type="button"
          className={`lab-tab ${tab === 'shadowing' ? 'is-active' : ''}`}
          onClick={() => setTab('shadowing')}
        >
          <Headphones size={16} />
          <span>Shadowing & Lecture i+1</span>
        </button>
      </div>

      {/* SRS & INTERLEAVED ARENA */}
      {(tab === 'srs' || tab === 'interleaved') && (
        <div className="dossier-body">
          <div className="kpi-grid" style={{ marginBottom: 18 }}>
            <div className="kpi-card">
              <span className="kpi-label">Cartes en mémoire (SM-2)</span>
              <strong className="kpi-value">{trackedCount}</strong>
              <span className="kpi-sub">{dueNowCount} à réviser aujourd’hui</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Session actuelle</span>
              <strong className="kpi-value">
                {sessionStats.correct} / {sessionStats.total}
              </strong>
              <span className="kpi-sub">
                Carte {Math.min(idx + 1, queue.length)} sur {queue.length}
              </span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Alertes d’Hypercorrection</span>
              <strong className="kpi-value">{hyperCount}</strong>
              <span className="kpi-sub">Erreurs commises avec « Sûr » (prioritaires)</span>
            </div>
          </div>

          {tab === 'interleaved' && (
            <div className="filter-bar" style={{ marginBottom: 16 }}>
              <div className="filter-group">
                <span className="filter-label">Mélanger les sujets du niveau :</span>
                {(['ALL', 'A1', 'A2', 'B1'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`chip-btn ${interleavedLevel === lvl ? 'is-active' : ''}`}
                    onClick={() => {
                      setInterleavedLevel(lvl);
                      startMode('interleaved', lvl);
                    }}
                  >
                    {lvl === 'ALL' ? 'Tous (A1–B1)' : lvl}
                  </button>
                ))}
              </div>
              <p className="helper-note">
                <strong>Pourquoi l’entrelacement ?</strong> Le nom du chapitre est masqué jusqu’à votre réponse : votre cerveau doit reconnaître <em>quelle règle</em> appliquer comme en conversation réelle !
              </p>
            </div>
          )}

          {isFinished ? (
            <div className="verdict-card verdict-card--teal">
              <div className="verdict-card__content">
                <h2>Session terminée !</h2>
                <p>
                  Score : <strong>{sessionStats.correct} / {sessionStats.total}</strong>. Vos intervalles SM-2 ont été mis à jour automatiquement pour optimiser votre mémorisation à long terme.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => startMode(tab)}
              >
                <RefreshCw size={15} /> Nouvelle série de 8 cartes
              </button>
            </div>
          ) : (
            currentCard && (
              <div className="exercise-card">
                <div className="exercise-card__head">
                  <span className="exercise-num">
                    {idx + 1}/{queue.length}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                      <span className="pill pill--soft">Niveau {currentCard.level}</span>
                      {tab === 'srs' || checked ? (
                        <span className="pill pill--teal">{currentCard.moduleTitle}</span>
                      ) : (
                        <span className="pill pill--coral">Sujet masqué (discrimination réelle)</span>
                      )}
                    </div>
                    <p className="exercise-prompt">{currentCard.prompt}</p>
                    {currentCard.context && (
                      <p className="exercise-context">{currentCard.context}</p>
                    )}
                  </div>
                </div>

                {currentCard.audioUrl && (
                  <AudioPlayer
                    src={currentCard.audioUrl}
                    label="Écouter l’indice audio"
                    compact
                  />
                )}

                <FrenchInput
                  value={answer}
                  onChange={setAnswer}
                  placeholder="Tapez votre réponse en français..."
                  disabled={!!checked}
                  onEnter={() => {
                    if (!checked) handleCheck();
                  }}
                />

                {!checked ? (
                  <div className="confidence-row">
                    <span className="filter-label">Votre niveau de confiance avant correction :</span>
                    <div className="verb-toggles">
                      {(
                        [
                          { id: 'low', label: 'Pas sûr(e)' },
                          { id: 'mid', label: 'Moyen' },
                          { id: 'high', label: 'Sûr(e) à 100 %' },
                        ] as const
                      ).map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          className={`chip-btn ${confidence === c.id ? 'is-active' : ''}`}
                          onClick={() => setConfidence(c.id)}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={handleCheck}
                    >
                      <Sparkles size={15} /> Vérifier mon rappel
                    </button>
                  </div>
                ) : (
                  <div className="srs-feedback-wrap">
                    <div
                      className={`feedback-box ${
                        checked.isCorrect ? 'is-ok' : checked.isPartial ? 'is-partial' : 'is-err'
                      }`}
                    >
                      {checked.isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      <span>
                        {checked.feedback} — <em>{currentCard.explanation}</em>
                      </span>
                    </div>

                    {!checked.isCorrect && confidence === 'high' && (
                      <div className="feedback-box is-partial">
                        <AlertTriangle size={16} />
                        <span>
                          <strong>Effet d’Hypercorrection :</strong> vous étiez sûr(e) de cette réponse — c’est le meilleur moment pour graver la bonne règle (« {currentCard.modelAnswer} ») ! Cette carte reviendra en priorité.
                        </span>
                      </div>
                    )}

                    <div className="srs-rate-bar">
                      <span className="filter-label">
                        Planifier la prochaine révision (algorithme SM-2) :
                      </span>
                      <div className="verb-toggles">
                        <button
                          type="button"
                          className="btn btn--secondary"
                          onClick={() => handleRateAndNext(1)}
                        >
                          À revoir (1j)
                        </button>
                        <button
                          type="button"
                          className="btn btn--secondary"
                          onClick={() => handleRateAndNext(3)}
                        >
                          Difficile
                        </button>
                        <button
                          type="button"
                          className="btn btn--primary"
                          onClick={() => handleRateAndNext(4)}
                        >
                          Bien
                        </button>
                        <button
                          type="button"
                          className="btn btn--primary"
                          onClick={() => handleRateAndNext(5)}
                        >
                          Facile !
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* SHADOWING & COMPREHENSIBLE INPUT (i+1) */}
      {tab === 'shadowing' && (
        <div className="dossier-body">
          <div className="filter-bar" style={{ marginBottom: 16 }}>
            <div className="section-heading-row">
              <div className="filter-group">
                <span className="filter-label">Histoire i+1 :</span>
                {(['A1', 'A2', 'B1'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`chip-btn ${storyLevel === lvl ? 'is-active' : ''}`}
                    onClick={() => setStoryLevel(lvl)}
                  >
                    Niveau {lvl}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="chip-btn"
                onClick={() => setShowTranslations((v) => !v)}
              >
                {showTranslations ? <EyeOff size={13} /> : <Eye size={13} />}
                {showTranslations ? 'Masquer traduction EN' : 'Afficher traduction EN'}
              </button>
            </div>
            <p className="helper-note">
              <strong>Méthode Shadowing (Hamada, 2016) :</strong> 1) Écoutez la phrase à 0.8× puis 1×. 2) Répétez-la <em>en même temps</em> ou juste après le locuteur en imitant le rythme. 3) Enregistrez votre voix pour comparer !
            </p>
          </div>

          <div className="stage-header" style={{ marginBottom: 16 }}>
            <div className="stage-header__eyebrow">
              <span className="pill pill--teal">Niveau {activeStory.level}</span>
              <span className="pill pill--soft">{activeStory.focus}</span>
            </div>
            <h2 className="stage-header__title" style={{ fontSize: '1.35rem' }}>
              {activeStory.title}
            </h2>
            <p className="stage-header__subtitle">{activeStory.subtitle}</p>
          </div>

          <div className="exercise-stack">
            {activeStory.lines.map((line, i) => (
              <div key={line.id} className="exercise-card">
                <div className="exercise-card__head">
                  <span className="exercise-num">#{i + 1}</span>
                  <div style={{ flex: 1 }}>
                    <p className="exercise-prompt" style={{ fontSize: '1.04rem' }}>
                      « {line.fr} »
                    </p>
                    {showTranslations && (
                      <p className="exercise-context" style={{ fontStyle: 'italic' }}>
                        {line.en}
                      </p>
                    )}
                    <p className="exercise-context" style={{ color: 'var(--teal)', fontWeight: 600 }}>
                      Focus grammaire : {line.grammarNote}
                    </p>
                  </div>
                </div>
                <AudioPlayer src={line.audioUrl} label={`Phrase #${i + 1} — Écouter & imiter`} compact />
                <VoiceRecorder label={`Shadowing Phrase #${i + 1} (enregistrer ma voix)`} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
