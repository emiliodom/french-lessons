import React, { useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  Check,
  Copy,
  Headphones,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  CURRICULUM_SUBJECTS,
  type CefrLevel,
  type SubjectCategory,
} from '../data/curriculumCatalog';

interface CurriculumLibraryProps {
  onOpenLiveModule: () => void;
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

export const CurriculumLibrary: React.FC<CurriculumLibraryProps> = ({ onOpenLiveModule }) => {
  const [levelFilter, setLevelFilter] = useState<'ALL' | CefrLevel>('ALL');
  const [catFilter, setCatFilter] = useState<'ALL' | SubjectCategory>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = CURRICULUM_SUBJECTS.filter((s) => {
    if (levelFilter !== 'ALL' && s.level !== levelFilter) return false;
    if (catFilter !== 'ALL' && s.category !== catFilter) return false;
    return true;
  });

  const copySpec = async (spec: (typeof CURRICULUM_SUBJECTS)[number]) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(spec, null, 2));
      setCopiedId(spec.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="lesson-stage">
      <header className="stage-header">
        <div className="stage-header__eyebrow">
          <span className="pill pill--teal">Catalogue A1 → B1</span>
          <span className="pill pill--soft">18 modules autonomes pré-écrits</span>
        </div>
        <h1 className="stage-header__title">Bibliothèque de Modules (A1–B1)</h1>
        <p className="stage-header__subtitle">
          18 sujets autonomes classés par niveau CECRL et catégorie, avec scripts audio, règles clés et exercices prêts pour le builder (<code>curriculum/subjects.json</code>).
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
              {lvl === 'ALL' ? 'Tous (18)' : lvl}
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
        {filtered.map((sub) => {
          const isOpen = expandedId === sub.id;
          return (
            <article
              key={sub.id}
              className={`catalog-card ${sub.status === 'live' ? 'is-live' : ''}`}
            >
              <div className="catalog-card__top">
                <span className={`pill ${sub.status === 'live' ? 'pill--teal' : 'pill--soft'}`}>
                  {sub.levelTag}
                </span>
                <span className="catalog-cat">
                  <Layers size={12} /> {sub.category}
                </span>
              </div>

              <h3 className="catalog-card__title">{sub.title}</h3>
              <p className="catalog-card__sub">{sub.subtitle}</p>
              <p className="catalog-card__obj">{sub.objective}</p>

              {isOpen && (
                <div className="catalog-details">
                  <div className="catalog-details__block">
                    <strong>
                      <BookMarked size={13} /> Règles clés pré-rédigées
                    </strong>
                    <ul>
                      {sub.keyRules.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="catalog-details__block">
                    <strong>
                      <Headphones size={13} /> Scripts audio TTS ({sub.audioScripts.length})
                    </strong>
                    <ul>
                      {sub.audioScripts.map((a) => (
                        <li key={a.id}>
                          <code>{a.voice}</code> : « {a.text} »
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="catalog-details__block">
                    <strong>
                      <Sparkles size={13} /> Exercices modèles
                    </strong>
                    <ul>
                      {sub.sampleDrills.map((d, i) => (
                        <li key={i}>
                          {d.prompt} → <code>{d.expected}</code>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="catalog-card__footer">
                {sub.status === 'live' ? (
                  <button type="button" className="btn btn--primary" onClick={onOpenLiveModule}>
                    Ouvrir ce module <ArrowRight size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="chip-btn"
                    onClick={() => setExpandedId(isOpen ? null : sub.id)}
                  >
                    {isOpen ? 'Masquer le blueprint' : 'Voir scripts & blueprint'}
                  </button>
                )}

                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => copySpec(sub)}
                  title="Copier le JSON prêt pour le builder"
                >
                  {copiedId === sub.id ? <Check size={13} /> : <Copy size={13} />}
                  {copiedId === sub.id ? 'JSON copié' : 'Copier JSON'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
