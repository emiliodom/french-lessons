import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Printer,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { SkillCategory, UserState } from '../types/lesson';
import { buildDiagnosticSummary, SKILL_LABELS } from '../utils/gradeEngine';

interface DiagnosticReportProps {
  state: UserState;
  onNavigate: (viewId: string) => void;
}

export const DiagnosticReport: React.FC<DiagnosticReportProps> = ({ state, onNavigate }) => {
  const summary = buildDiagnosticSummary(state);
  const [onlyErrors, setOnlyErrors] = useState(false);

  const hasData = summary.allGrades.length > 0;
  const verdict =
    !hasData
      ? {
          title: 'Commencez votre parcours',
          text: 'Validez au moins une étape de préparation ou une activité du dossier pour générer votre bilan personnalisé.',
          tone: 'soft',
        }
      : summary.overallPct >= 82
      ? {
          title: 'Prêt(e) pour répondre en temps réel en cours !',
          text: 'Excellente maîtrise des pronoms COD et COI. Vous pouvez aborder votre prochaine leçon avec confiance.',
          tone: 'teal',
        }
      : summary.overallPct >= 60
      ? {
          title: 'Très bonne progression — encore un petit effort !',
          text: 'Les bases sont solides. Ciblez les 1 à 2 points signalés ci-dessous pour automatiser vos réflexes à l’oral.',
          tone: 'amber',
        }
      : {
          title: 'Phase d’apprentissage actif',
          text: 'C’est normal au niveau A1–A2 ! Reprenez les étapes de préparation recommandées ci-dessous avant de refaire le dossier.',
          tone: 'coral',
        };

  const filteredGrades = onlyErrors
    ? summary.allGrades.filter((g) => !g.isCorrect)
    : summary.allGrades;

  return (
    <div className="lesson-stage">
      <header className="stage-header">
        <div className="stage-header__eyebrow">
          <span className="pill pill--teal">Bilan & Diagnostic COD / COI</span>
          <button
            type="button"
            className="chip-btn"
            onClick={() => window.print()}
            title="Imprimer ou enregistrer en PDF pour votre professeur"
          >
            <Printer size={14} /> Imprimer / PDF
          </button>
        </div>
        <h1 className="stage-header__title">Votre Rapport de Maîtrise</h1>
        <p className="stage-header__subtitle">
          Analyse automatique de vos forces, de vos erreurs récurrentes et des étapes à réviser avant votre cours.
        </p>
      </header>

      {/* Verdict Banner */}
      <div className={`verdict-card verdict-card--${verdict.tone}`}>
        <div className="verdict-card__icon">
          <Award size={28} />
        </div>
        <div className="verdict-card__content">
          <h2>{verdict.title}</h2>
          <p>{verdict.text}</p>
        </div>
        {hasData && (
          <div className="verdict-card__score">
            <span className="verdict-pct">{summary.overallPct}%</span>
            <span className="verdict-sub">Score global</span>
          </div>
        )}
      </div>

      {/* KPI Row */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Préparation (Étapes 1–6)</span>
          <strong className="kpi-value">
            {summary.prepMax > 0 ? `${summary.prepEarned} / ${summary.prepMax}` : 'Non évalué'}
          </strong>
          <span className="kpi-sub">
            {summary.prepMax > 0
              ? `${Math.round((summary.prepEarned / summary.prepMax) * 100)}% de réussite`
              : 'Commencez par l’Étape 1'}
          </span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Dossier Final (Activités 1–8)</span>
          <strong className="kpi-value">
            {summary.dossierMax > 0 ? `${summary.dossierEarned} / ${summary.dossierMax}` : 'Non évalué'}
          </strong>
          <span className="kpi-sub">
            {summary.dossierMax > 0
              ? `${Math.round((summary.dossierEarned / summary.dossierMax) * 100)}% de réussite`
              : 'Disponible après la prépa'}
          </span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Questions corrigées</span>
          <strong className="kpi-value">{summary.allGrades.length}</strong>
          <span className="kpi-sub">
            {summary.allGrades.filter((g) => g.isCorrect).length} réussies ·{' '}
            {summary.allGrades.filter((g) => !g.isCorrect).length} à revoir
          </span>
        </div>
      </div>

      {/* What went well / What needs updating */}
      <div className="two-col-grid">
        <section className="panel-card panel-card--good">
          <h3 className="panel-title">
            <TrendingUp size={18} /> Ce qui va très bien
          </h3>
          {summary.strengths.length > 0 ? (
            <ul className="diag-list">
              {summary.strengths.map((s, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={16} />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="helper-note">
              Terminez et corrigez votre première étape pour découvrir vos points forts !
            </p>
          )}
        </section>

        <section className="panel-card panel-card--warn">
          <h3 className="panel-title">
            <AlertTriangle size={18} /> À revoir / À améliorer
          </h3>
          {summary.improvements.length > 0 ? (
            <div className="improvement-list">
              {summary.improvements.map((imp, idx) => (
                <div key={idx} className="improvement-item">
                  <strong>{imp.title}</strong>
                  <p>{imp.detail}</p>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => onNavigate(imp.recommendedStepId)}
                  >
                    {imp.recommendedStepLabel} <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : hasData ? (
            <p className="helper-note">
              Aucun schéma d’erreur récurrent détecté pour le moment. Bravo !
            </p>
          ) : (
            <p className="helper-note">
              Vos axes de progression apparaîtront ici dès que vous corrigerez des exercices.
            </p>
          )}
        </section>
      </div>

      {/* Skills Breakdown */}
      <section className="section-block">
        <h2 className="section-heading">
          <Target size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          Maîtrise par compétence
        </h2>
        <div className="skills-grid">
          {(Object.keys(SKILL_LABELS) as SkillCategory[]).map((sk) => {
            const data = summary.bySkill[sk];
            return (
              <div key={sk} className="skill-bar-card">
                <div className="skill-bar-card__top">
                  <span>{SKILL_LABELS[sk]}</span>
                  <strong>{data.pct >= 0 ? `${data.pct}%` : '—'}</strong>
                </div>
                <div className="skill-track">
                  <div
                    className={`skill-fill ${
                      data.pct >= 80 ? 'is-high' : data.pct >= 55 ? 'is-mid' : 'is-low'
                    }`}
                    style={{ width: `${Math.max(0, data.pct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Itemized Review */}
      {hasData && (
        <section className="section-block">
          <div className="section-heading-row">
            <h2 className="section-heading">Détail des réponses corrigées</h2>
            <button
              type="button"
              className={`chip-btn ${onlyErrors ? 'is-active' : ''}`}
              onClick={() => setOnlyErrors((v) => !v)}
            >
              {onlyErrors ? 'Afficher tout' : 'Voir uniquement les points à revoir'}
            </button>
          </div>
          <div className="review-list">
            {filteredGrades.map((g) => (
              <div
                key={`${g.source}-${g.itemId}`}
                className={`review-row ${g.isCorrect ? 'is-ok' : 'is-err'}`}
              >
                <div className="review-row__main">
                  <span className="pill pill--soft">
                    {g.source === 'prep' ? 'Prépa' : 'Dossier'}
                  </span>
                  <strong>{g.label}</strong>
                  <p className="review-row__ans">
                    Votre réponse : <em>{g.userAnswer}</em>
                  </p>
                  <p className="review-row__fb">{g.feedback}</p>
                </div>
                <div className="review-row__pts">
                  {g.earned} / {g.max}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
