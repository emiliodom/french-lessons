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
import type { CefrLevel } from './data/curriculumCatalog';
import { ALL_STANDALONE_MODULES, getStandaloneStepById } from './data/modules';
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
  const [libraryLevel, setLibraryLevel] = useState<'ALL' | CefrLevel>('ALL');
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

  const openLibraryAt = (lvl: 'ALL' | CefrLevel) => {
    setLibraryLevel(lvl);
    navigate('library');
  };

  const countCompletedModulesByLevel = (lvl: CefrLevel) => {
    const standalone = ALL_STANDALONE_MODULES.filter((m) => m.level === lvl);
    let done = standalone.filter((m) => m.steps.every((s) => state.prepChecked[s.id])).length;
    if (lvl === 'A2' && PREP_STEPS.every((s) => state.prepChecked[s.id])) {
      done += 1;
    }
    return done;
  };

  const summary = buildDiagnosticSummary(state);
  const prepDoneCount = PREP_STEPS.filter((s) => state.prepChecked[s.id]).length;
  const dossierDoneCount = DOSSIER_ACTIVITIES.filter((a) => state.dossierChecked[a.id]).length;
  const totalCompletedModules =
    countCompletedModulesByLevel('A1') +
    countCompletedModulesByLevel('A2') +
    countCompletedModulesByLevel('B1');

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
        <span className="mobile-bar__brand">Atelier Français · A1–B1</span>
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
            <div className="brand-title">Atelier Français</div>
            <div className="brand-sub">Studio A1 · A2 · B1 · 18 Modules</div>
          </div>
        </div>

        <nav className="sidebar__nav">
          <button
            type="button"
            className={`nav-item ${activeView === 'home' ? 'is-active' : ''}`}
            onClick={() => navigate('home')}
          >
            <Compass size={16} />
            <span>Accueil</span>
          </button>

          <div className="nav-group-title">
            <span>Parcours A1–B1</span>
            <span className="nav-count">{totalCompletedModules}/18</span>
          </div>
          <button
            type="button"
            className={`nav-item ${activeView === 'library' ? 'is-active' : ''}`}
            onClick={() => openLibraryAt('ALL')}
          >
            <Layers size={16} />
            <span>18 Modules Autonomes</span>
          </button>
          <button
            type="button"
            className={`nav-item ${activeView === 'mastery-lab' ? 'is-active' : ''}`}
            onClick={() => navigate('mastery-lab')}
          >
            <Brain size={16} />
            <span>Labo Maîtrise (SRS · Mix)</span>
          </button>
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
            <span>Dossier COD/COI · Prépa</span>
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
            <span>Dossier PDF · Leçon 3</span>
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
                <span className="pill pill--teal">CECRL A1 · A2 · B1</span>
                <span className="pill pill--coral">18 Modules Autonomes Live</span>
                <span className="pill pill--soft">224 pistes audio françaises</span>
              </div>
              <h1 className="hero-card__title">
                Votre studio complet pour maîtriser le français du niveau A1 au B1
              </h1>
              <p className="hero-card__desc">
                Progressez de vos premières phrases jusqu’à l’aisance en temps réel grâce à <strong>18 modules interactifs autonomes</strong>, un <strong>Labo Maîtrise basé sur les sciences cognitives</strong> (SM-2, pratique entrelacée, rappel actif, shadowing <em>i+1</em>), une barre d’accents français intégrée et un micro d’entraînement oral.
              </p>
              <div className="hero-card__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--lg"
                  onClick={() => openLibraryAt('ALL')}
                >
                  <Layers size={18} />
                  Explorer les 18 Modules (A1–B1)
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--lg"
                  onClick={() => navigate('mastery-lab')}
                >
                  <Brain size={18} />
                  Ouvrir le Labo Maîtrise
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--lg"
                  onClick={() => navigate('report')}
                >
                  <BarChart3 size={18} />
                  Mon bilan {summary.allGrades.length > 0 ? `(${summary.overallPct}%)` : ''}
                </button>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <strong>18</strong>
                  <span>Modules complets (A1–B1)</span>
                </div>
                <div className="hero-stat">
                  <strong>224</strong>
                  <span>Pistes audio natives</span>
                </div>
                <div className="hero-stat">
                  <strong>4</strong>
                  <span>Étapes actives par sujet</span>
                </div>
                <div className="hero-stat">
                  <strong>{totalCompletedModules}/18</strong>
                  <span>Modules validés</span>
                </div>
              </div>
            </header>

            {/* Level Track Selector */}
            <section className="section-block">
              <h2 className="section-heading">Choisissez votre niveau CECRL</h2>
              <div className="level-track-grid">
                <article className="level-card level-card--a1">
                  <div className="level-card__top">
                    <span className="pill pill--teal">Niveau A1 · Fondations</span>
                    <span className="level-card__progress">
                      {countCompletedModulesByLevel('A1')}/6 terminés
                    </span>
                  </div>
                  <h3>Bases solides & survie quotidienne</h3>
                  <p>
                    Articles & partitifs, présent des verbes moteurs, futur proche & passé récent, café/restaurant, ville & transports, liaisons & nasales.
                  </p>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => openLibraryAt('A1')}
                  >
                    Voir les 6 modules A1 <ArrowRight size={14} />
                  </button>
                </article>

                <article className="level-card level-card--a2">
                  <div className="level-card__top">
                    <span className="pill pill--coral">Niveau A2 · Autonomie</span>
                    <span className="level-card__progress">
                      {countCompletedModulesByLevel('A2')}/6 terminés
                    </span>
                  </div>
                  <h3>Pronoms, récits au passé & voyages</h3>
                  <p>
                    COD & COI (+ Dossier PDF interactif), pronoms Y & EN, passé composé (avoir/être), imparfait vs PC, réservations, comparer & justifier.
                  </p>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => openLibraryAt('A2')}
                  >
                    Voir les 6 modules A2 <ArrowRight size={14} />
                  </button>
                </article>

                <article className="level-card level-card--b1">
                  <div className="level-card__top">
                    <span className="pill pill--soft">Niveau B1 · Fluidité</span>
                    <span className="level-card__progress">
                      {countCompletedModulesByLevel('B1')}/6 terminés
                    </span>
                  </div>
                  <h3>Nuance, argumentation & spontanéité</h3>
                  <p>
                    Relatifs (qui/que/où/dont), doubles pronoms, futur simple & conditionnel, subjonctif présent, connecteurs d’opinion et hypothèses avec SI.
                  </p>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => openLibraryAt('B1')}
                  >
                    Voir les 6 modules B1 <ArrowRight size={14} />
                  </button>
                </article>
              </div>
            </section>

            {/* 4 Pillars */}
            <section className="section-block">
              <h2 className="section-heading">Une méthode complète fondée sur la science</h2>
              <div className="pillars-grid">
                <article className="roadmap-card">
                  <div className="roadmap-card__icon roadmap-card__icon--teal">
                    <Brain size={22} />
                  </div>
                  <h3>Labo Maîtrise (SM-2 & Entrelacement)</h3>
                  <p>
                    Répétition espacée, pratique entrelacée sans étiquette de chapitre, calibration de confiance (hypercorrection) et histoires audio <em>i+1</em> en shadowing.
                  </p>
                  <button type="button" className="link-btn" onClick={() => navigate('mastery-lab')}>
                    Lancer une session <ArrowRight size={14} />
                  </button>
                </article>

                <article className="roadmap-card">
                  <div className="roadmap-card__icon roadmap-card__icon--coral">
                    <Headphones size={22} />
                  </div>
                  <h3>Écoute aveugle & Simulateur oral</h3>
                  <p>
                    Chaque module entraîne votre oreille sans texte (dictée aveugle), puis vous fait répondre à un professeur virtuel avec chrono (8s/12s) et micro.
                  </p>
                  <button type="button" className="link-btn" onClick={() => openLibraryAt('ALL')}>
                    Choisir un module <ArrowRight size={14} />
                  </button>
                </article>

                <article className="roadmap-card">
                  <div className="roadmap-card__icon roadmap-card__icon--navy">
                    <BookOpen size={22} />
                  </div>
                  <h3>Dossier spécial : Cosmopolite 2 (Leçon 3)</h3>
                  <p>
                    Votre parcours complet COD & COI (7 étapes sans spoiler) suivi de la version interactive des 8 activités du cahier <em>Brest-Quimper</em> avec pistes officielles.
                  </p>
                  <button type="button" className="link-btn" onClick={() => navigate('act1')}>
                    Ouvrir le Dossier PDF <ArrowRight size={14} />
                  </button>
                </article>

                <article className="roadmap-card">
                  <div className="roadmap-card__icon roadmap-card__icon--teal">
                    <Sparkles size={22} />
                  </div>
                  <h3>Correction fine & Barre d’accents</h3>
                  <p>
                    Barre d’accents français sur chaque champ, détection automatique des erreurs clés et bilan imprimable (<em>Ce qui va bien</em> / <em>À revoir</em>).
                  </p>
                  <button type="button" className="link-btn" onClick={() => navigate('report')}>
                    Voir le diagnostic <ArrowRight size={14} />
                  </button>
                </article>
              </div>
            </section>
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
            key={libraryLevel}
            state={state}
            initialLevel={libraryLevel}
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
