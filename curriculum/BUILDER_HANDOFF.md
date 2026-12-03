# Builder Handoff — Standalone French A1–B1 Modules (Token-Efficient Architecture)

This folder (`curriculum/`) and [`src/data/curriculumCatalog.ts`](../src/data/curriculumCatalog.ts) contain **18 pre-authored standalone French subjects** (6 **A1**, 6 **A2**, 6 **B1**) across 5 categories, complete with:
- Learning objectives
- Concise concept rules
- Pre-written French TTS audio scripts (`voice`, `rate`, `text`)
- Starter drill prompts & answer keys

The goal is that a builder can spin up **any** of these 18 subjects as a standalone lesson player (or plug it into this app) **without wasting tokens brainstorming pedagogy or writing dialogue scripts from scratch**.

---

## 1. Subject Matrix (18 Standalone Modules · A1 → B1)

| Level | Category | Slug | Title | Status |
| :--- | :--- | :--- | :--- | :--- |
| **A1** | Grammaire & Pronoms | `articles-genre-partitifs` | Articles définis, indéfinis & partitifs | Ready |
| **A1** | Temps & Verbes | `present-verbes-essentiels` | Présent : -er + être, avoir, aller, faire | Ready |
| **A1** | Temps & Verbes | `futur-proche-passe-recent` | Futur proche & Passé récent | Ready |
| **A1** | Vie Quotidienne & Voyages | `au-cafe-et-au-restaurant` | Au café & au restaurant | Ready |
| **A1** | Vie Quotidienne & Voyages | `sorienter-en-ville-transports` | S’orienter en ville & transports | Ready |
| **A1–A2** | Écoute & Phonétique | `liaisons-elisions-nasales` | Liaisons, élisions & voyelles nasales | Ready |
| **A1–A2** | Grammaire & Pronoms | `pronoms-cod-coi` | Maîtrise des pronoms COD & COI | **LIVE** |
| **A2** | Grammaire & Pronoms | `pronoms-y-et-en` | Les pronoms Y et EN | Ready |
| **A2** | Temps & Verbes | `passe-compose-avoir-vs-etre` | Passé composé : avoir vs être | Ready |
| **A2** | Temps & Verbes | `imparfait-vs-passe-compose` | Imparfait vs Passé composé | Ready |
| **A2** | Vie Quotidienne & Voyages | `logement-reservations-imprevus` | Réserver un logement & gérer un imprévu | Ready |
| **A2** | Communication & Débats | `comparer-et-justifier` | Comparer & justifier un choix | Ready |
| **B1** | Grammaire & Pronoms | `pronoms-relatifs-qui-que-ou-dont` | Pronoms relatifs : qui, que, où, dont | Ready |
| **B1** | Grammaire & Pronoms | `ordre-des-doubles-pronoms` | Ordre des doubles pronoms | Ready |
| **B1** | Temps & Verbes | `futur-simple-et-conditionnel` | Futur simple & Conditionnel présent | Ready |
| **B1** | Temps & Verbes | `subjonctif-present-essentiel` | Le Subjonctif présent | Ready |
| **B1** | Communication & Débats | `connecteurs-logiques-et-opinion` | Connecteurs logiques & opinion | Ready |
| **B1** | Communication & Débats | `hypotheses-avec-si` | Les hypothèses avec SI | Ready |

---

## 2. How a Builder Turns Any Subject into a Live Module (3 Steps, Minimal Tokens)

All UI primitives are **already built and reusable**:
- `src/components/PrepPlayer.tsx` — Step-by-step concept cards, choice/typed/dual-bucket/simulator/blind-listening drills
- `src/components/AccentBar.tsx` — Non-focus-stealing French Accent Bar (`FrenchInput`, `FrenchTextarea`)
- `src/components/AudioPlayer.tsx` — Speed (`0.8× / 1× / 1.15×`), replay, scrub, and timestamp segment cueing
- `src/components/VoiceRecorder.tsx` — In-browser microphone self-recording & playback
- `src/utils/frenchGrading.ts` — Accent-aware normalization & error-tag grading

### Step-by-Step Build Recipe
1. **Pick a subject** from `curriculum/subjects.json` (e.g., `a2-pronoms-y-en`).
2. **Generate its MP3 audio** by passing its `audioScripts` array into `scripts/generate-audio.mjs` (outputs to `public/audio/<slug>/`).
3. **Create one data file** `src/data/modules/<slug>.ts` conforming to `PrepStep[]` (from `src/types/lesson.ts`) using the pre-authored `keyRules`, `audioScripts`, and `sampleDrills` as the seed.
4. **Mount `<PrepPlayer>`** with that `PrepStep[]` array — grading, accent bar, voice recorder, blind listening, and diagnostic reporting work automatically!
