import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  FileText,
  GraduationCap,
  Headphones,
  Layers,
  Menu,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CurriculumLibrary } from './components/CurriculumLibrary';
import { DiagnosticReport } from './components/DiagnosticReport';
import { DOSSIER_ACTIVITIES, DossierArena } from './components/DossierArena';
import { MasteryLab } from './components/MasteryLab';
import { PrepPlayer } from './components/PrepPlayer';
import { getStandaloneStepById } from './data/modules';
import { PREP_STEPS } from './data/prepData';
import type { UserState } from './types/lesson';
import { buildDiagnosticSummary } from './utils/gradeEngine';

const STORAGE_KEY = 'cosmopolite-cod-coi-studio-v1';

function createInitialState(): UserState {
  return {
    prepAnswers: {},
    prepDualVerbs: {},
    prepChecked: {},
    dossier: {
      act1a: {},
      act1b: {},
      act2: {},
      act3: { jose: [1], caterina: [] },
      act4: {},
      act5: [
        { question: '', answer: '' },
        { question: '', answer: '' },
        { question: '', answer: '' },
        { question: '', answer: '' },
      ],
      act6: {},
      act7: '',
      act8: {},
    },
    dossierChecked: {},
  };
}

function loadState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return {
      ...createInitialState(),
      ...parsed,
      dossier: {
        ...createInitialState().dossier,
        ...(parsed.dossier || {}),
      },
    };
  } catch {
    return createInitialState();
  }
}

const ORDERED_VIEWS = [
  'home',
  ...PREP_STEPS.map((s) => s.id),
  ...DOSSIER_ACTIVITIES.map((a) => a.id),
  'report',
];

export default function App() {
  const [state, setState] = useState<UserState>(loadState);
  const [activeView, setActiveView] = useState<string>('home');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate = (viewId: string) => {
    setActiveView(viewId);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getNextView = (currentId: string): { id: string; label: string } => {
    const idx = ORDERED_VIEWS.indexOf(currentId);
    const nextId = ORDERED_VIEWS[idx + 1] || 'report';
    if (nextId === 'report') return { id: 'report', label: 'Voir mon bilan complet' };
    if (nextId.startsWith('prep-')) {
      const s = PREP_STEPS.find((x) => x.id === nextId);
      return { id: nextId, label: `Étape suivante : ${s?.title || ''}` };
    }
    const a = DOSSIER_ACTIVITIES.find((x) => x.id === nextId);
    return { id: nextId, label: `Activité ${a?.number || ''} : ${a?.title || ''}` };
  };

  const summary = buildDiagnosticSummary(state);
  const prepDoneCount = PREP_STEPS.filter((s) => state.prepChecked[s.id]).length;
  const dossierDoneCount = DOSSIER_ACTIVITIES.filter((a) => state.dossierChecked[a.id]).length;

  const activePrep = PREP_STEPS.find((s) => s.id === activeView);
  const activeStandalone = getStandaloneStepById(activeView);
  const activeDossier = DOSSIER_ACTIVITIES.find((a) => a.id === activeView);

  return (
    <div className="app-shell">
      {/* Mobile Header */}
      <div className="mobile-bar">
        <button
          type="button"
          className="mobile-bar__menu"
          onClick={() => setMobileNavOpen((v) => !v)}
          aria-label="Ouvrir le menu"
        >
          {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <span className="mobile-bar__brand">Cosmopolite · COD & COI</span>
        <button type="button" className="chip-btn" onClick={() => navigate('report')}>
          {summary.overallPct}%
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${mobileNavOpen ? 'is-open' : ''}`}>
        <div className="sidebar__brand" onClick={() => navigate('home')}>
          <div className="brand-mark">
            <GraduationCap size={20} />
          </div>
          <div>
            <div className="brand-title">Cosmopolite Studio</div>
            <div className="brand-sub">Dossier 1 · Leçon 3 (A1–A2)</div>
          </div>
        </div>

        <nav className="sidebar__nav">
          <button
            type="button"
            className={`nav-item ${activeView === 'home' ? 'is-active' : ''}`}
            onClick={() => navigate('home')}
          >
            <Compass size={16} />
            <span>Vue d’ensemble</span>
          </button>

          <div className="nav-group-title">
            <span>Partie 1 · Préparation</span>
            <span className="nav-count">{prepDoneCount}/{PREP_STEPS.length}</span>
          </div>
          {PREP_STEPS.map((step) => {
            const done = !!state.prepChecked[step.id];
            return (
              <button
                key={step.id}
                type="button"
                className={`nav-item ${activeView === step.id ? 'is-active' : ''}`}
                onClick={() => navigate(step.id)}
              >
                <span className={`nav-dot ${done ? 'is-done' : ''}`}>
                  {done ? <CheckCircle2 size={14} /> : step.number}
                </span>
                <span className="nav-item__text">{step.title}</span>
              </button>
            );
          })}

          <div className="nav-group-title">
            <span>Partie 2 · Dossier Final</span>
            <span className="nav-count">{dossierDoneCount}/8</span>
          </div>
          {DOSSIER_ACTIVITIES.map((act) => {
            const done = !!state.dossierChecked[act.id];
            return (
              <button
                key={act.id}
                type="button"
                className={`nav-item ${activeView === act.id ? 'is-active' : ''}`}
                onClick={() => navigate(act.id)}
              >
                <span className={`nav-dot nav-dot--coral ${done ? 'is-done' : ''}`}>
                  {done ? <CheckCircle2 size={14} /> : act.number}
                </span>
                <span className="nav-item__text">{act.title}</span>
              </button>
            );
          })}

          <div className="nav-group-title">
            <span>Partie 3 · Évaluation</span>
          </div>
          <button
            type="button"
            className={`nav-item ${activeView === 'report' ? 'is-active' : ''}`}
            onClick={() => navigate('report')}
          >
            <BarChart3 size={16} />
            <span>Bilan & Diagnostic</span>
            {summary.allGrades.length > 0 && (
              <span className="nav-score-tag">{summary.overallPct}%</span>
            )}
          </button>

          <div className="nav-group-title">
            <span>Catalogue A1–B1</span>
            <span className="nav-count">18</span>
          </div>
          <button
            type="button"
            className={`nav-item ${activeView === 'library' ? 'is-active' : ''}`}
            onClick={() => navigate('library')}
          >
            <Layers size={16} />
            <span>18 Modules Autonomes</span>
          </button>

          <div className="nav-group-title">
            <span>Sciences Cognitives</span>
          </div>
          <button
            type="button"
            className={`nav-item ${activeView === 'mastery-lab' ? 'is-active' : ''}`}
            onClick={() => navigate('mastery-lab')}
          >
            <Brain size={16} />
            <span>Labo Maîtrise (SRS · Mix)</span>
          </button>
        </nav>

        <div className="sidebar__footer">
          <button
            type="button"
            className="reset-all-btn"
            onClick={() => {
              if (window.confirm('Effacer toutes vos réponses et recommencer à zéro ?')) {
                setState(createInitialState());
                navigate('home');
              }
            }}
          >
            <Trash2 size={14} /> Réinitialiser la progression
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-stage">
        {activeView === 'home' && (
          <div className="lesson-stage">
            <header className="hero-card">
              <div className="hero-card__eyebrow">
                <span className="pill pill--teal">Niveau A1–A2</span>
                <span className="pill pill--coral">Cosmopolite 2 · Leçon 3</span>
              </div>
              <h1 className="hero-card__title">
                Maîtrisez les pronoms COD & COI pour répondre en temps réel en cours
              </h1>
              <p className="hero-card__desc">
                Un parcours progressif en <strong>6 étapes de préparation</strong> (100 % inédites, sans jamais dévoiler les réponses de votre cahier), suivi de votre <strong>Dossier PDF interactif complet</strong> avec audio authentique, barre d’accents français et diagnostic personnalisé.
              </p>
              <div className="hero-card__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--lg"
                  onClick={() => navigate('prep-1')}
                >
                  <Sparkles size={18} />
                  Commencer la Préparation (Étape 1)
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--lg"
                  onClick={() => navigate('act1')}
                >
                  <FileText size={18} />
                  Ouvrir le Dossier Final
                </button>
              </div>
            </header>

            <div className="roadmap-grid">
              <article className="roadmap-card">
                <div className="roadmap-card__icon roadmap-card__icon--teal">
                  <BookOpen size={22} />
                </div>
                <h3>1. Préparation guidée (6 étapes)</h3>
                <p>
                  Apprenez le réflexe COD vs COI, les pronoms <code>le / la / l’ / les</code> et <code>lui / leur</code>, les verbes à double construction, la négation, l’impératif et entraînez-vous au <strong>Simulateur Temps Réel</strong>.
                </p>
                <button type="button" className="link-btn" onClick={() => navigate('prep-1')}>
                  Lancer l’Étape 1 <ArrowRight size={14} />
                </button>
              </article>

              <article className="roadmap-card">
                <div className="roadmap-card__icon roadmap-card__icon--coral">
                  <Headphones size={22} />
                </div>
                <h3>2. Dossier PDF Interactif (8 activités)</h3>
                <p>
                  Toute la Leçon 3 (<em>Brest-Quimper</em>, pages 8–9) transformée en espace interactif : carte de Paola, intrus à barrer, audio Piste 12 & Piste 13, dialogue Sandra & Charles, forum de Micha et barre d’accents intégrée.
                </p>
                <button type="button" className="link-btn" onClick={() => navigate('act1')}>
                  Aller à l’Activité 1 <ArrowRight size={14} />
                </button>
              </article>

              <article className="roadmap-card">
                <div className="roadmap-card__icon roadmap-card__icon--navy">
                  <BarChart3 size={22} />
                </div>
                <h3>3. Correction & Bilan personnalisé</h3>
                <p>
                  Chaque exercice analyse vos erreurs précises (élision <code>l’</code>, <code>leur</code> sans <em>-s</em>, négation, accents) pour vous montrer <strong>ce qui va bien</strong> et <strong>quoi réviser</strong> avant votre prochain cours.
                </p>
                <button type="button" className="link-btn" onClick={() => navigate('report')}>
                  Consulter le bilan <ArrowRight size={14} />
                </button>
              </article>
            </div>
          </div>
        )}

        {activePrep && (
          <PrepPlayer
            step={activePrep}
            state={state}
            onUpdateAnswer={(itemId, val) =>
              setState((prev) => ({
                ...prev,
                prepAnswers: { ...prev.prepAnswers, [itemId]: val },
              }))
            }
            onUpdateDualVerb={(itemId, field) =>
              setState((prev) => {
                const cur = prev.prepDualVerbs[itemId] || { cod: false, coi: false };
                return {
                  ...prev,
                  prepDualVerbs: {
                    ...prev.prepDualVerbs,
                    [itemId]: { ...cur, [field]: !cur[field] },
                  },
                };
              })
            }
            onSubmitStep={(stepId) =>
              setState((prev) => ({
                ...prev,
                prepChecked: { ...prev.prepChecked, [stepId]: true },
              }))
            }
            onResetStep={(stepId) =>
              setState((prev) => {
                const nextAnswers = { ...prev.prepAnswers };
                const nextDual = { ...prev.prepDualVerbs };
                for (const ex of activePrep.exercises) {
                  delete nextAnswers[ex.id];
                  delete nextDual[ex.id];
                }
                return {
                  ...prev,
                  prepAnswers: nextAnswers,
                  prepDualVerbs: nextDual,
                  prepChecked: { ...prev.prepChecked, [stepId]: false },
                };
              })
            }
            onNext={() => navigate(getNextView(activePrep.id).id)}
            nextLabel={getNextView(activePrep.id).label}
          />
        )}

        {activeDossier && (
          <DossierArena
            activityId={activeDossier.id}
            state={state}
            onChangeDossier={(updater) =>
              setState((prev) => ({
                ...prev,
                dossier: updater(prev.dossier),
              }))
            }
            onSubmitActivity={(actId) =>
              setState((prev) => ({
                ...prev,
                dossierChecked: { ...prev.dossierChecked, [actId]: true },
              }))
            }
            onResetActivity={(actId) =>
              setState((prev) => {
                const fresh = createInitialState().dossier;
                const d = { ...prev.dossier };
                if (actId === 'act1') {
                  d.act1a = {};
                  d.act1b = {};
                } else if (actId === 'act2') d.act2 = {};
                else if (actId === 'act3') d.act3 = fresh.act3;
                else if (actId === 'act4') d.act4 = {};
                else if (actId === 'act5') d.act5 = fresh.act5;
                else if (actId === 'act6') d.act6 = {};
                else if (actId === 'act7') d.act7 = '';
                else if (actId === 'act8') d.act8 = {};
                return {
                  ...prev,
                  dossier: d,
                  dossierChecked: { ...prev.dossierChecked, [actId]: false },
                };
              })
            }
            onNext={() => navigate(getNextView(activeDossier.id).id)}
            nextLabel={getNextView(activeDossier.id).label}
          />
        )}

        {activeView === 'report' && <DiagnosticReport state={state} onNavigate={navigate} />}
        {activeView === 'mastery-lab' && <MasteryLab />}
        {activeView === 'library' && (
          <CurriculumLibrary
            state={state}
            onOpenCodCoi={() => navigate('prep-1')}
            onOpenStandaloneModule={(stepId) => navigate(stepId)}
          />
        )}
        {activeStandalone && (
          <PrepPlayer
            step={activeStandalone.step}
            state={state}
            onUpdateAnswer={(itemId, val) =>
              setState((prev) => ({
                ...prev,
                prepAnswers: { ...prev.prepAnswers, [itemId]: val },
              }))
            }
            onUpdateDualVerb={(itemId, field) =>
              setState((prev) => {
                const cur = prev.prepDualVerbs[itemId] || { cod: false, coi: false };
                return {
                  ...prev,
                  prepDualVerbs: {
                    ...prev.prepDualVerbs,
                    [itemId]: { ...cur, [field]: !cur[field] },
                  },
                };
              })
            }
            onSubmitStep={(stepId) =>
              setState((prev) => ({
                ...prev,
                prepChecked: { ...prev.prepChecked, [stepId]: true },
              }))
            }
            onResetStep={(stepId) =>
              setState((prev) => {
                const nextAnswers = { ...prev.prepAnswers };
                const nextDual = { ...prev.prepDualVerbs };
                for (const ex of activeStandalone.step.exercises) {
                  delete nextAnswers[ex.id];
                  delete nextDual[ex.id];
                }
                return {
                  ...prev,
                  prepAnswers: nextAnswers,
                  prepDualVerbs: nextDual,
                  prepChecked: { ...prev.prepChecked, [stepId]: false },
                };
              })
            }
            onNext={() => {
              const idx = activeStandalone.module.steps.findIndex(
                (s) => s.id === activeStandalone.step.id
              );
              const nextStep = activeStandalone.module.steps[idx + 1];
              navigate(nextStep ? nextStep.id : 'report');
            }}
            nextLabel={(() => {
              const idx = activeStandalone.module.steps.findIndex(
                (s) => s.id === activeStandalone.step.id
              );
              const nextStep = activeStandalone.module.steps[idx + 1];
              return nextStep
                ? `Étape ${nextStep.number} : ${nextStep.title}`
                : 'Voir mon bilan complet';
            })()}
            moduleContext={{
              title: activeStandalone.module.title,
              levelTag: activeStandalone.module.levelTag,
              totalSteps: activeStandalone.module.steps.length,
              steps: activeStandalone.module.steps,
              onSelectStep: (stepId) => navigate(stepId),
              onBackToLibrary: () => navigate('library'),
            }}
          />
        )}
      </main>
    </div>
  );
}
