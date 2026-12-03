import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  MapPin,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import {
  ACT1A_QUESTIONS,
  ACT1B_PROMPTS,
  ACT2_INTRUS,
  ACT3_PREFERENCES,
  ACT4_VERBS,
  ACT5_PROMPTS,
  ACT6_DIALOGUE_LINES,
  ACT8_TURNS,
  PAOLA_CIRCUIT,
} from '../data/dossierData';
import type { UserState } from '../types/lesson';
import { gradeDossierActivity } from '../utils/gradeEngine';
import { AccentBar, FrenchInput, FrenchTextarea } from './AccentBar';
import { AudioPlayer } from './AudioPlayer';
import { FeedbackBox } from './PrepPlayer';
import { VoiceRecorder } from './VoiceRecorder';

export const DOSSIER_ACTIVITIES = [
  { id: 'act1', number: 1, title: 'Organiser un circuit (Paola)', badge: 'Page 8 · /10' },
  { id: 'act2', number: 2, title: 'Barrez l’intrus', badge: 'Page 8 · Vocabulaire' },
  { id: 'act3', number: 3, title: 'Écoutez et associez (Piste 12)', badge: 'Page 9 · Audio' },
  { id: 'act4', number: 4, title: 'Classez les verbes COD / COI', badge: 'Page 9 · Grammaire' },
  { id: 'act5', number: 5, title: 'À l’oral : habitudes de voyage', badge: 'Page 9 · Oral' },
  { id: 'act6', number: 6, title: 'Dialogue : Sandra et Charles', badge: 'Page 9 · COD/COI' },
  { id: 'act7', number: 7, title: 'Forum Voyage : répondre à Micha', badge: 'Page 9 · Écrit' },
  { id: 'act8', number: 8, title: 'Écoutez votre ami et répondez (Piste 13)', badge: 'Page 9 · Audio live' },
];

interface DossierArenaProps {
  activityId: string;
  state: UserState;
  onChangeDossier: (updater: (prev: UserState['dossier']) => UserState['dossier']) => void;
  onSubmitActivity: (activityId: string) => void;
  onResetActivity: (activityId: string) => void;
  onNext: () => void;
  nextLabel: string;
}

export const DossierArena: React.FC<DossierArenaProps> = ({
  activityId,
  state,
  onChangeDossier,
  onSubmitActivity,
  onResetActivity,
  onNext,
  nextLabel,
}) => {
  const meta = DOSSIER_ACTIVITIES.find((a) => a.id === activityId) || DOSSIER_ACTIVITIES[0];
  const isChecked = !!state.dossierChecked[activityId];
  const grades = isChecked ? gradeDossierActivity(activityId, state) : [];
  const gradeMap = new Map(grades.map((g) => [g.itemId, g]));

  const totalEarned = grades.reduce((s, g) => s + g.earned, 0);
  const totalMax = grades.reduce((s, g) => s + g.max, 0);

  // Active blank id for Activity 6 shared accent bar
  const [activeBlankId, setActiveBlankId] = useState<string>('6-1');
  // Toggle transcripts in Activity 8 (hidden by default for authentic listening!)
  const [showAct8Transcripts, setShowAct8Transcripts] = useState<Record<string, boolean>>({});

  const d = state.dossier;

  return (
    <div className="lesson-stage">
      <header className="stage-header stage-header--dossier">
        <div className="stage-header__eyebrow">
          <span className="pill pill--coral">Dossier Final · Leçon 3 : Brest-Quimper</span>
          <span className="pill pill--soft">{meta.badge}</span>
        </div>
        <h1 className="stage-header__title">
          Activité {meta.number} — {meta.title}
        </h1>
        <p className="stage-header__subtitle">
          Répondez par vous-même comme en classe ! La correction et les conseils s’affichent uniquement après validation.
        </p>
      </header>

      {/* ACTIVITY 1 */}
      {activityId === 'act1' && (
        <div className="dossier-body">
          <section className="section-block">
            <h2 className="section-heading">Le circuit de Paola en Provence</h2>
            <div className="circuit-map">
              {PAOLA_CIRCUIT.map((stop, sIdx) => (
                <div key={stop.id} className={`circuit-stop circuit-stop--${stop.color}`}>
                  <div className="circuit-stop__city">
                    <MapPin size={15} />
                    <span>{stop.city}</span>
                    {sIdx < PAOLA_CIRCUIT.length - 1 && <span className="circuit-arrow">→</span>}
                  </div>
                  <div className="circuit-cards">
                    {stop.cards.map((c, cIdx) => (
                      <div key={cIdx} className="circuit-card">
                        <span className="circuit-card__day">{c.day}</span>
                        <p>{c.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section-block">
            <h2 className="section-heading">1a. Répondez aux questions</h2>
            <div className="exercise-stack">
              {ACT1A_QUESTIONS.map((q) => {
                const g = gradeMap.get(q.id);
                return (
                  <div key={q.id} className="exercise-card">
                    <p className="exercise-prompt">{q.prompt}</p>
                    <FrenchInput
                      value={d.act1a[q.id] || ''}
                      onChange={(val) =>
                        onChangeDossier((prev) => ({
                          ...prev,
                          act1a: { ...prev.act1a, [q.id]: val },
                        }))
                      }
                      placeholder="Votre réponse en français..."
                    />
                    {g && <FeedbackBox grade={g} />}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="section-block">
            <h2 className="section-heading">
              1b. Présentez à l’écrit les activités de Paola (lieu, jour, moyen de transport)
            </h2>
            <div className="example-callout">
              <strong>1. Exemple — Mathilde :</strong>{' '}
              <em>a. Paola lui donne rendez-vous à Salon-de-Provence pour aller à Avignon en covoiturage.</em>
            </div>
            <div className="exercise-stack">
              {ACT1B_PROMPTS.map((p) => {
                const g = gradeMap.get(p.id);
                return (
                  <div key={p.id} className="exercise-card">
                    <p className="exercise-prompt">{p.label}</p>
                    <p className="exercise-context">{p.hint}</p>
                    <FrenchInput
                      value={d.act1b[p.id] || ''}
                      onChange={(val) =>
                        onChangeDossier((prev) => ({
                          ...prev,
                          act1b: { ...prev.act1b, [p.id]: val },
                        }))
                      }
                      placeholder="Paola ..."
                    />
                    {g && <FeedbackBox grade={g} />}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ACTIVITY 2 */}
      {activityId === 'act2' && (
        <div className="dossier-body">
          <div className="example-callout">
            <strong>Exemple :</strong> <em>un circuit – un itinéraire – </em>
            <span className="struck-example">une carte</span> (cliquez sur l’intrus pour le barrer !)
          </div>
          <div className="exercise-stack">
            {ACT2_INTRUS.map((row, idx) => {
              const chosen = d.act2[row.id];
              const g = gradeMap.get(row.id);
              return (
                <div
                  key={row.id}
                  className={`exercise-card ${
                    g ? (g.isCorrect ? 'is-correct' : 'is-wrong') : ''
                  }`}
                >
                  <div className="intrus-row">
                    <span className="exercise-num">{idx + 1}.</span>
                    <div className="intrus-words">
                      {row.items.map((word, wIdx) => (
                        <button
                          key={word}
                          type="button"
                          className={`intrus-word ${chosen === wIdx ? 'is-struck' : ''}`}
                          onClick={() =>
                            onChangeDossier((prev) => ({
                              ...prev,
                              act2: { ...prev.act2, [row.id]: wIdx },
                            }))
                          }
                        >
                          {word}
                        </button>
                      ))}
                    </div>
                  </div>
                  {g && <FeedbackBox grade={g} />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVITY 3 */}
      {activityId === 'act3' && (
        <div className="dossier-body">
          <div className="audio-hero">
            <div className="audio-hero__title">
              <Headphones size={18} />
              <span>Audio officiel du dossier — Piste 12 (José & Caterina)</span>
            </div>
            <AudioPlayer src="/audio/dossier-act3.mp3" label="Activité 3 : Écoutez et associez" />
          </div>

          <p className="helper-note">
            Cliquez sur <strong>José</strong> et/ou <strong>Caterina</strong> pour chaque préférence entendue. (Attention : une préférence peut correspondre aux deux personnes !)
          </p>

          <div className="pref-table">
            {ACT3_PREFERENCES.map((pref) => {
              const inJose = d.act3.jose.includes(pref.id);
              const inCat = d.act3.caterina.includes(pref.id);
              const isJoseExample = pref.id === 1;

              const toggle = (person: 'jose' | 'caterina') => {
                if (person === 'jose' && isJoseExample) return;
                onChangeDossier((prev) => {
                  const arr = prev.act3[person];
                  const next = arr.includes(pref.id)
                    ? arr.filter((x) => x !== pref.id)
                    : [...arr, pref.id];
                  return { ...prev, act3: { ...prev.act3, [person]: next } };
                });
              };

              return (
                <div key={pref.id} className="pref-row">
                  <div className="pref-row__label">
                    <span className="exercise-num">{pref.id}</span>
                    <span>{pref.label}</span>
                  </div>
                  <div className="pref-row__actions">
                    <button
                      type="button"
                      className={`bucket-toggle ${inJose ? 'is-cod' : ''}`}
                      onClick={() => toggle('jose')}
                      disabled={isJoseExample}
                    >
                      José {isJoseExample ? '(ex.)' : ''}
                    </button>
                    <button
                      type="button"
                      className={`bucket-toggle ${inCat ? 'is-coi' : ''}`}
                      onClick={() => toggle('caterina')}
                    >
                      Caterina
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {isChecked && (
            <div className="exercise-stack" style={{ marginTop: 16 }}>
              {grades.map((g) => (
                <FeedbackBox key={g.itemId} grade={g} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ACTIVITY 4 */}
      {activityId === 'act4' && (
        <div className="dossier-body">
          <div className="example-callout">
            <strong>Attention :</strong> certains verbes peuvent être dans les <strong>deux catégories</strong> ! (Exemple déjà placé : <em>donner quelque chose [COD]</em> et <em>donner à quelqu’un [COI]</em>.)
          </div>
          <div className="exercise-stack">
            {ACT4_VERBS.map((v) => {
              const sel = v.isExample
                ? { cod: true, coi: true }
                : d.act4[v.verb] || { cod: false, coi: false };
              const g = gradeMap.get(`act4-${v.verb}`);

              const toggle = (field: 'cod' | 'coi') => {
                if (v.isExample) return;
                onChangeDossier((prev) => {
                  const cur = prev.act4[v.verb] || { cod: false, coi: false };
                  return {
                    ...prev,
                    act4: { ...prev.act4, [v.verb]: { ...cur, [field]: !cur[field] } },
                  };
                });
              };

              return (
                <div
                  key={v.verb}
                  className={`exercise-card exercise-card--verb ${
                    g ? (g.isCorrect ? 'is-correct' : g.isPartial ? 'is-partial' : 'is-wrong') : ''
                  }`}
                >
                  <div className="verb-row">
                    <div>
                      <span className="verb-title">{v.verb}</span>
                      {v.isExample && <span className="pill pill--soft" style={{ marginLeft: 8 }}>Exemple</span>}
                    </div>
                    <div className="verb-toggles">
                      <button
                        type="button"
                        className={`bucket-toggle ${sel.cod ? 'is-cod' : ''}`}
                        onClick={() => toggle('cod')}
                        disabled={v.isExample}
                      >
                        Construction directe (COD)
                      </button>
                      <button
                        type="button"
                        className={`bucket-toggle ${sel.coi ? 'is-coi' : ''}`}
                        onClick={() => toggle('coi')}
                        disabled={v.isExample}
                      >
                        Construction indirecte (COI)
                      </button>
                    </div>
                  </div>
                  {g && <FeedbackBox grade={g} />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVITY 5 */}
      {activityId === 'act5' && (
        <div className="dossier-body">
          <div className="example-callout">
            <strong>À l’oral — Exemple :</strong> A. <em>Tu choisis le train quand tu voyages ?</em> → B. <em>Oui, je le choisis.</em> | B. <em>Tu écris à tes amis ?</em> → A. <em>Non, je ne leur écris pas.</em>
          </div>
          <p className="helper-note">
            Écoutez les 4 questions de votre partenaire, répondez <strong>à voix haute</strong> puis écrivez votre réponse avec un pronom COD ou COI (le, la, l’, les, lui, leur). Vous pouvez aussi personnaliser votre propre question !
          </p>
          <div className="exercise-stack">
            {ACT5_PROMPTS.map((p, idx) => {
              const entry = d.act5[idx] || { question: p.partnerQuestion, answer: '' };
              const g = gradeMap.get(`act5-${idx + 1}`);
              return (
                <div key={p.id} className="exercise-card">
                  <div className="exercise-card__head">
                    <span className="exercise-num">#{idx + 1}</span>
                    <div>
                      <p className="exercise-prompt">« {p.partnerQuestion} »</p>
                      <p className="exercise-context">Verbe ciblé : {p.suggestedVerbs}</p>
                    </div>
                  </div>
                  <div className="exercise-audio">
                    <AudioPlayer src={p.audio} label={`Écouter la question #${idx + 1}`} compact />
                  </div>
                  <VoiceRecorder label="Enregistrer ma réponse orale" />
                  <FrenchInput
                    value={entry.answer}
                    onChange={(val) =>
                      onChangeDossier((prev) => {
                        const copy = [...prev.act5];
                        copy[idx] = { question: p.partnerQuestion, answer: val };
                        return { ...prev, act5: copy };
                      })
                    }
                    placeholder="Oui, je ... / Non, je ne ... pas"
                  />
                  {g && <FeedbackBox grade={g} />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVITY 6 */}
      {activityId === 'act6' && (
        <div className="dossier-body">
          <div className="example-callout">
            <strong>Consigne :</strong> Sandra et Charles préparent leur voyage. Complétez le dialogue avec les pronoms <strong>l’ / le / la / les / lui / leur</strong>.
          </div>

          <div className="dialogue-box">
            {ACT6_DIALOGUE_LINES.map((line, lIdx) => (
              <div
                key={lIdx}
                className={`dialogue-line ${
                  line.speaker === 'Sandra' ? 'dialogue-line--sandra' : 'dialogue-line--charles'
                }`}
              >
                <span className="dialogue-speaker">{line.speaker}</span>
                <p className="dialogue-text">
                  {line.segments.map((seg, sIdx) => {
                    if (typeof seg === 'string') return <span key={sIdx}>{seg}</span>;
                    const g = gradeMap.get(seg.id);
                    return (
                      <span key={seg.id} className="inline-blank-wrap">
                        <input
                          type="text"
                          className={`inline-blank ${
                            activeBlankId === seg.id ? 'is-focused' : ''
                          } ${g ? (g.isCorrect ? 'is-ok' : 'is-err') : ''}`}
                          value={d.act6[seg.id] || ''}
                          onFocus={() => setActiveBlankId(seg.id)}
                          onChange={(e) =>
                            onChangeDossier((prev) => ({
                              ...prev,
                              act6: { ...prev.act6, [seg.id]: e.target.value },
                            }))
                          }
                          placeholder={`(${seg.number})`}
                          aria-label={`Trou ${seg.number}`}
                          spellCheck={false}
                        />
                      </span>
                    );
                  })}
                </p>
              </div>
            ))}
          </div>

          <div className="shared-accent-wrap">
            <span className="helper-note" style={{ marginBottom: 6, display: 'block' }}>
              Barre d’accents pour le champ actif ({activeBlankId.replace('6-', 'Trou #')}) :
            </span>
            <AccentBar
              onInsert={(ch) =>
                onChangeDossier((prev) => ({
                  ...prev,
                  act6: {
                    ...prev.act6,
                    [activeBlankId]: (prev.act6[activeBlankId] || '') + ch,
                  },
                }))
              }
            />
          </div>

          {isChecked && (
            <div className="exercise-stack" style={{ marginTop: 16 }}>
              {grades.map((g) => (
                <div key={g.itemId}>
                  <small className="grade-mini-label">{g.label}</small>
                  <FeedbackBox grade={g} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ACTIVITY 7 */}
      {activityId === 'act7' && (
        <div className="dossier-body">
          <div className="forum-card">
            <div className="forum-card__top">
              <span className="forum-badge">VOYAGE · FORUM</span>
              <span className="forum-author">
                <MessageSquare size={14} /> Micha
              </span>
            </div>
            <p className="forum-card__body">
              « Bonjour, je recherche une idée de circuit touristique dans votre pays pour une semaine. Pouvez-vous me recommander des villes, avec leurs caractéristiques ? Et quels moyens de transport choisir ? Où loger ? »
            </p>
          </div>

          <div className="rubric-strip">
            <span>Villes & caractéristiques</span>
            <span>Moyens de transport</span>
            <span>Où loger</span>
            <span>Pronoms COD / COI (te, le, la, les…)</span>
          </div>

          <FrenchTextarea
            value={d.act7}
            onChange={(val) => onChangeDossier((prev) => ({ ...prev, act7: val }))}
            rows={7}
            placeholder="Bonjour Micha ! Pour une semaine dans mon pays, je te conseille de visiter..."
          />

          {isChecked && grades[0] && (
            <div style={{ marginTop: 14 }}>
              <FeedbackBox grade={grades[0]} />
            </div>
          )}
        </div>
      )}

      {/* ACTIVITY 8 */}
      {activityId === 'act8' && (
        <div className="dossier-body">
          <div className="audio-hero">
            <div className="audio-hero__title">
              <Headphones size={18} />
              <span>Audio officiel du dossier — Piste 13 (Mode Temps Réel complet)</span>
            </div>
            <AudioPlayer
              src="/audio/dossier-act8.mp3"
              label="Piste 13 complète (avec pauses pour répondre à voix haute)"
            />
          </div>

          <h2 className="section-heading" style={{ marginTop: 24 }}>
            Mode Interactif Tour par Tour (5 réponses à votre ami)
          </h2>
          <p className="helper-note">
            Écoutez chaque intervention de votre ami puis répondez naturellement (utilisez les pronoms COD/COI : <strong>le, la, les, te, t’</strong>). La transcription est masquée par défaut pour un vrai entraînement d’écoute !
          </p>

          <div className="exercise-stack">
            {ACT8_TURNS.map((t) => {
              const g = gradeMap.get(t.id);
              const shown = !!showAct8Transcripts[t.id];
              return (
                <div key={t.id} className="exercise-card">
                  <div className="exercise-card__head">
                    <span className="exercise-num">#{t.turn}</span>
                    <div style={{ flex: 1 }}>
                      <p className="exercise-prompt">{t.promptLabel}</p>
                      <p className="exercise-context">{t.hint}</p>
                    </div>
                    <button
                      type="button"
                      className="chip-btn"
                      onClick={() =>
                        setShowAct8Transcripts((prev) => ({ ...prev, [t.id]: !prev[t.id] }))
                      }
                    >
                      {shown ? <EyeOff size={13} /> : <Eye size={13} />}
                      {shown ? 'Masquer texte' : 'Voir texte'}
                    </button>
                  </div>

                  <div className="exercise-audio">
                    <AudioPlayer
                      src="/audio/dossier-act8.mp3"
                      startTime={t.startTime}
                      endTime={t.endTime}
                      label={`Écouter l’intervention #${t.turn}`}
                      compact
                    />
                  </div>

                  {shown && <div className="transcript-box">{t.transcript}</div>}

                  <VoiceRecorder label={`Répondre à voix haute (Tour #${t.turn})`} />
                  <FrenchInput
                    value={d.act8[t.id] || ''}
                    onChange={(val) =>
                      onChangeDossier((prev) => ({
                        ...prev,
                        act8: { ...prev.act8, [t.id]: val },
                      }))
                    }
                    placeholder="Votre réponse à votre ami..."
                  />
                  {g && <FeedbackBox grade={g} />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <div className="stage-actions">
        <div className="stage-actions__left">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onSubmitActivity(activityId)}
          >
            <CheckCircle2 size={17} />
            {isChecked ? 'Recorriger cette activité' : 'Corriger cette activité'}
          </button>
          {isChecked && (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => onResetActivity(activityId)}
            >
              <RotateCcw size={15} /> Effacer
            </button>
          )}
        </div>

        {isChecked && (
          <div className="stage-score-pill">
            {activityId === 'act1' ? 'Mon score : ' : 'Score : '}
            <strong>
              {Number(totalEarned.toFixed(1))} / {Number(totalMax.toFixed(1))}
            </strong>
          </div>
        )}

        <button type="button" className="btn btn--secondary" onClick={onNext}>
          {nextLabel}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
