import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Headphones,
  Layers,
} from 'lucide-react';
import type { CefrLevel, SubjectCategory } from '../data/curriculumCatalog';
import { ALL_STANDALONE_MODULES } from '../data/modules';
import { PREP_STEPS } from '../data/prepData';
import type { UserState } from '../types/lesson';
import { gradePrepStep } from '../utils/gradeEngine';

interface CurriculumLibraryProps {
  state: UserState;
  initialLevel?: 'ALL' | CefrLevel;
  onOpenCodCoi: () => void;
  onOpenStandaloneModule: (stepId: string) => void;
}

const LEVELS: Array<'ALL' | CefrLevel> = ['ALL', 'A1', 'A2', 'B1'];
const CATEGORIES: Array<'ALL' | SubjectCategory> = [
  'ALL',
  'Grammaire & Pronoms',
  'Temps & Verbes',
  'Vie Quotidienne & Voyages',
  'Communication & Débats',
  'Écoute & Phonétique',
];

export const CurriculumLibrary: React.FC<CurriculumLibraryProps> = ({
  state,
  initialLevel = 'ALL',
  onOpenCodCoi,
  onOpenStandaloneModule,
}) => {
  const [levelFilter, setLevelFilter] = useState<'ALL' | CefrLevel>(initialLevel);
  const [catFilter, setCatFilter] = useState<'ALL' | SubjectCategory>('ALL');

  const allCards = [
    ...ALL_STANDALONE_MODULES.filter((m) => m.level === 'A1').map((m) => ({
      id: m.id,
      title: m.title,
      subtitle: m.subtitle,
      level: m.level,
      levelTag: m.levelTag,
      category: m.category,
      duration: m.duration,
      objective: m.objective,
      stepIds: m.steps.map((s) => s.id),
      audioCount: m.audioClips.length,
      isFlagship: false,
    })),
    {
      id: 'a2-cod-coi',
      title: 'Maîtrise des pronoms COD & COI + Dossier PDF',
      subtitle: 'le, la, l’, les · lui, leur · 7 étapes + Dossier Brest-Quimper (8 activités)',
      level: 'A2' as CefrLevel,
      levelTag: 'A1–A2 · COMPLET',
      category: 'Grammaire & Pronoms' as SubjectCategory,
      duration: '45 min',
      objective:
        'Parcours immersif complet avec 7 étapes de préparation, 45 pistes audio et votre Dossier PDF interactif.',
      stepIds: PREP_STEPS.map((s) => s.id),
      audioCount: 45,
      isFlagship: true,
    },
    ...ALL_STANDALONE_MODULES.filter((m) => m.level !== 'A1').map((m) => ({
      id: m.id,
      title: m.title,
      subtitle: m.subtitle,
      level: m.level,
      levelTag: m.levelTag,
      category: m.category,
      duration: m.duration,
      objective: m.objective,
      stepIds: m.steps.map((s) => s.id),
      audioCount: m.audioClips.length,
      isFlagship: false,
    })),
  ];

  const filtered = allCards.filter((s) => {
    if (levelFilter !== 'ALL' && s.level !== levelFilter) return false;
    if (catFilter !== 'ALL' && s.category !== catFilter) return false;
    return true;
  });

  return (
    <div className="lesson-stage">
      <header className="stage-header">
        <div className="stage-header__eyebrow">
          <span className="pill pill--teal">18 / 18 Modules Construits & Actifs</span>
          <span className="pill pill--soft">Niveaux A1 · A2 · B1</span>
          <span className="pill pill--soft">215 pistes audio françaises</span>
        </div>
        <h1 className="stage-header__title">Tous les Modules Autonomes (A1–B1)</h1>
        <p className="stage-header__subtitle">
          Chaque sujet est 100 % interactif et autonome : Règles + QCM, Pratique guidée avec barre d’accents, Écoute aveugle & Dictée, et Simulateur temps réel avec micro.
        </p>
      </header>

      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Niveau :</span>
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`chip-btn ${levelFilter === lvl ? 'is-active' : ''}`}
              onClick={() => setLevelFilter(lvl)}
            >
              {lvl === 'ALL' ? 'Tous (18)' : `${lvl} (6)`}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <span className="filter-label">Catégorie :</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip-btn ${catFilter === cat ? 'is-active' : ''}`}
              onClick={() => setCatFilter(cat)}
            >
              {cat === 'ALL' ? 'Toutes' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="catalog-grid">
        {filtered.map((card) => {
          const doneSteps = card.stepIds.filter((id) => state.prepChecked[id]).length;
          const totalSteps = card.stepIds.length;
          const grades = card.stepIds
            .filter((id) => state.prepChecked[id])
            .flatMap((id) => gradePrepStep(id, state));
          const earned = grades.reduce((s, g) => s + g.earned, 0);
          const max = grades.reduce((s, g) => s + g.max, 0);
          const pct = max > 0 ? Math.round((earned / max) * 100) : null;

          const firstUnfinished =
            card.stepIds.find((id) => !state.prepChecked[id]) || card.stepIds[0];

          return (
            <article
              key={card.id}
              className={`catalog-card is-live ${doneSteps === totalSteps ? 'is-completed' : ''}`}
            >
              <div className="catalog-card__top">
                <span className="pill pill--teal">{card.levelTag}</span>
                <span className="catalog-cat">
                  <Layers size={12} /> {card.category}
                </span>
              </div>

              <h3 className="catalog-card__title">{card.title}</h3>
              <p className="catalog-card__sub">{card.subtitle}</p>
              <p className="catalog-card__obj">{card.objective}</p>

              <div className="catalog-meta-row">
                <span>
                  <Clock size={12} /> {card.duration}
                </span>
                <span>
                  <Headphones size={12} /> {card.audioCount} pistes audio
                </span>
                <span>
                  <CheckCircle2 size={12} /> {doneSteps}/{totalSteps} étapes
                  {pct !== null ? ` · ${pct}%` : ''}
                </span>
              </div>

              <div className="catalog-card__footer">
                <button
                  type="button"
                  className="btn btn--primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() =>
                    card.isFlagship
                      ? onOpenCodCoi()
                      : onOpenStandaloneModule(firstUnfinished)
                  }
                >
                  {doneSteps > 0 && doneSteps < totalSteps
                    ? 'Continuer le module'
                    : doneSteps === totalSteps
                    ? 'Réviser le module'
                    : 'Lancer le module'}
                  <ArrowRight size={15} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
