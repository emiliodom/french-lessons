# french-lessons — Cosmopolite Studio (Maîtrise COD & COI · A1–A2)

An interactive French **Lesson Player & Dossier Arena** built around **Cosmopolite 2 — Cahier d'activités (Dossier 1, Leçon 3 : Brest-Quimper, pp. 8–9)** to help A1–A2 learners master **COD (`le, la, l', les`)** and **COI (`lui, leur`)** pronouns and respond in real time during class.

---

## Pedagogical Philosophy

- **Zero Dossier Spoilers in Prep:** The 6-step Preparation Path teaches every grammar rule, verb construction, negation/imperative reflex, and real-time listening/speaking skill using **100% original A1–A2 travel examples** — never giving away the answers to your homework dossier.
- **Immersive Audio & Voice Studio:** Includes **43 generated French training audio clips** (`public/audio/prep/`), a **Blind Listening & Dictation Lab** (audio-only with hidden transcripts), an in-browser **Microphone Self-Recorder** (`VoiceRecorder.tsx`) to compare your spoken French with native models, plus the authentic textbook audio tracks for **Activity 3** (`CACOS2_PISTE012.mp3`) and **Activity 8** (`CACOS2_PISTE013.mp3`).
- **Built-in French Accent Bar:** Every typed input and textarea includes a non-intrusive French Accent Bar (`é è ê ë à â ç ù û ô î ï œ ' -` + uppercase toggle) that inserts characters at the cursor position without losing focus — ideal for non-French keyboards.
- **Automated Grading & Diagnostic Report:** Grades both the Prep Modules and all 8 Dossier Activities, detects specific A1–A2 error patterns (COD/COI confusion, missing vowel elision `l'`, `leurs` vs `leur`, negation order, imperative hyphens, missing accents), and produces a printable **What Went Well / What Needs Updating** summary with direct links to review steps.

---

## Learning Path Structure

### Part 1 — Préparation (7 Steps, Zero Spoilers)
1. **Le Déclic : COD vs COI** — Spot direct objects vs `à + person` in 1 second.
2. **Les Pronoms COD (`le, la, l', les`)** — Gender, number, word order, and vowel elision.
3. **Les Pronoms COI (`lui, leur`)** — Singular `lui` (masculine & feminine) and invariable plural `leur`.
4. **Les Verbes Caméléons** — Dual-construction verbs (`donner`, `écrire`, `conseiller`, `expliquer`, `envoyer`, `offrir`, etc.).
5. **Négation, Impératif & Futur** — Negation sandwich (`ne + pronom + verbe + pas`), affirmative imperative hyphen (`donne-lui !`), and two-verb placement (`je vais lui téléphoner`).
6. **Simulateur Temps Réel** — 8-turn live audio teacher Q&A drill with optional 12s / 8s countdown timer, **microphone self-recording**, and native model audio answers.
7. **Écoute Aveugle & Dictée** — 6 audio-only ear-training challenges (transcripts hidden by default) to lock in `le/la/l'/les/lui/leur` reflexes at natural speed.

### Part 2 — Dossier Final (Interactive PDF Dossier Arena)
Faithful interactive conversion of all 8 activities from *Cosmopolite 2 — Cahier, Dossier 1, Leçon 3*:
- **Activité 1:** Interactive Provence itinerary map for Paola + `1a` comprehension questions + `1b` COD/COI descriptions (`/10`).
- **Activité 2:** *Barrez l'intrus* — clickable strikethrough odd-one-out drill.
- **Activité 3:** Authentic audio (`dossier-act3.mp3`) + José & Caterina preference matcher.
- **Activité 4:** Interactive verb classification (COD / COI / both).
- **Activité 5:** *À l'oral* — 4 audio-prompted travel habit Q&A exchanges.
- **Activité 6:** *Sandra et Charles préparent leur voyage* — 7-blank interactive dialogue with shared Accent Bar.
- **Activité 7:** *Forum Voyage (Micha)* — guided written production with live rubric criteria.
- **Activité 8:** Authentic audio (`dossier-act8.mp3`) in both **Full Real-Time Mode** and **Turn-by-Turn Interactive Mode** (5 friend prompts with toggleable transcripts).

### Part 3 — Bilan & Diagnostic
- Overall readiness verdict for class.
- Separate Prep vs Dossier scores and per-skill mastery bars.
- **Ce qui va très bien** (strengths) & **À revoir / À améliorer** (targeted remediation links).
- Printable / PDF-exportable report (`Imprimer / PDF`).

### Part 4 — 18 / 18 Live Standalone A1–B1 Modules (Fully Built!)
- All **18 standalone French modules** (6 **A1**, 6 **A2**, 6 **B1** across 5 categories) are **100% built, playable, and audio-enabled** directly inside the **18 Modules Autonomes** tab!
- Each standalone module in `src/data/modules/` includes **4 complete interactive parts**:
  1. **Règles & Déclic** (concept card + audio + 4 QCM diagnostics)
  2. **Pratique Guidée** (4 typed drills with the French Accent Bar)
  3. **Écoute Aveugle & Dictée** (3 audio-only blind listening challenges)
  4. **Simulateur Temps Réel** (3 live teacher Q&A turns with countdown timer, microphone self-recorder, and model French audio)
- **224 total French MP3 tracks** (`2` authentic textbook tracks + `43` COD/COI prep clips + `170` standalone module clips + `9` `i+1` shadowing story clips).

### Part 5 — Labo Maîtrise (Cognitive Science & SLA Engine)
Built directly from evidence-based learning literature (see [`docs/LEARNING_SCIENCE_ANALYSIS.md`](docs/LEARNING_SCIENCE_ANALYSIS.md)):
- **SM-2 Spaced Repetition (`Révision Espacée`):** Schedules reviews across all 18 live modules with dynamic intervals and ease factors.
- **Interleaved Practice (`Entraînement Entrelacé`):** Unlabeled mixed sessions across topics to train real-time rule discrimination.
- **Active Retrieval & Confidence Calibration:** `Mode Rappel Actif` hides rules during practice; confidence ratings detect **Hypercorrection Alerts** (confident mistakes prioritized for review).
- **Shadowing & `i+1` Comprehensible Input:** Connected A1, A2, and B1 French audio stories with phrase-by-phrase shadowing playback and microphone self-recording.

---

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

### Build for Production
```bash
npm run build
npm run preview
```

### Regenerate French Prep Audio Clips (macOS)
```bash
node scripts/generate-audio.mjs
```
*(Requires macOS `say` with French voices `Thomas`/`Amélie` and `ffmpeg`.)*

---

## Project Structure

```text
├── assets-dossier-cod-coi/     # Original PDF dossier & MP3 audio tracks
├── docs/
│   └── DOSSIER_ANALYSIS.md     # Detailed pedagogical breakdown of Leçon 3
├── public/audio/
│   ├── dossier-act3.mp3        # Authentic Activity 3 track (Piste 12)
│   ├── dossier-act8.mp3        # Authentic Activity 8 track (Piste 13)
│   └── prep/                   # 37 generated French training MP3 clips
├── scripts/
│   └── generate-audio.mjs      # Audio generation script
└── src/
    ├── components/
    │   ├── AccentBar.tsx       # Reusable French Accent Bar + input wrappers
    │   ├── AudioPlayer.tsx     # Custom speed/segment audio player
    │   ├── PrepPlayer.tsx      # 6-step Prep lesson player + Real-Time Simulator
    │   ├── DossierArena.tsx    # Interactive 8-activity PDF Dossier player
    │   └── DiagnosticReport.tsx# Grading summary & remediation report
    ├── data/
    │   ├── prepData.ts         # Zero-spoiler A1–A2 Prep curriculum
    │   └── dossierData.ts      # Converted PDF dossier content & rubrics
    ├── utils/
    │   ├── frenchGrading.ts    # Accent-aware & error-pattern French grader
    │   └── gradeEngine.ts      # Unified Prep + Dossier diagnostic engine
    └── styles/app.css          # Editorial responsive theme + print styles
```
