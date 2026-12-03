# Dossier Analysis — Cosmopolite 2, Dossier 1, Leçon 3 (Brest-Quimper)

**Source:** `assets-dossier-cod-coi/Cosmopolite 2 - Cahier (Version 2).pdf` (pages 8–9)  
**Attached Audio:** `CACOS2_PISTE012.mp3` (Activity 3) & `CACOS2_PISTE013.mp3` (Activity 8)  
**Target Level:** CEFR A1–A2

---

## 1. Core Grammar Skills Tested by the Dossier

| Skill Area | What the Dossier Demands | Key A1–A2 Traps Addressed in Prep |
| :--- | :--- | :--- |
| **COD Pronouns** (`le, la, l', les`) | Replacing places, objects, and direct-verb people (`Paola le visite`, `Paola l'invite`, `je l'ai`, `je les prends`) | Missing vowel elision (`je le ai` → `je l'ai`); mistaking `inviter` / `rencontrer` for COI because they refer to people |
| **COI Pronouns** (`lui, leur`) | Replacing `à + person` (`Paola lui demande`, `je lui téléphonerai`, `je leur écris`, `je leur téléphone`) | Adding `-s` to pronoun `leur`; thinking `lui` is masculine-only |
| **Dual-Construction Verbs** | Classifying 11 verbs in Activity 4 where 4 verbs (`donner, conseiller, écrire, expliquer`) fit BOTH COD and COI | Treating verbs as strictly one category instead of `verbe + qqch (COD) + à qqn (COI)` |
| **Word Order & Negation** | Negative oral responses (`Non, je ne leur écris pas`) and affirmative imperative (`Oui, donne-lui...`) | Putting `ne...pas` inside the pronoun-verb pair; forgetting the hyphen in `donne-lui` |
| **Listening Comprehension** | Extracting travel preferences from José & Caterina (Piste 12) and reacting live to a friend asking about `francevoyage.com` (Piste 13) | Natural speech speed and multi-preference overlap (`rencontrer des gens` applies to both speakers) |
| **Written & Oral Production** | Describing Paola's itinerary (Act. 1b), answering travel habit questions (Act. 5), replying to Micha's forum post (Act. 7), and live dialogue (Act. 8) | Answering without repeating nouns by weaving COD/COI pronouns naturally |

---

## 2. Activity-by-Activity Mapping

- **Activité 1 (p. 8 — `/10`):** Visual itinerary of Paola's 4-day Provence trip (*Aix-en-Provence → Salon-de-Provence → Avignon*) using bike and carpooling, meeting Mathilde. Tests reading comprehension (`1a`) and pronoun-based summaries (`1b`).
- **Activité 2 (p. 8):** Travel vocabulary odd-one-out (*Barrez l'intrus*, 6 sets).
- **Activité 3 (p. 9 — Piste 12):** Listening comprehension matching 8 travel preferences to José and Caterina.
- **Activité 4 (p. 9):** Verb construction classification (direct COD vs indirect COI vs dual).
- **Activité 5 (p. 9):** Oral pair Q&A on travel habits using Activity 4 verbs and COD/COI responses.
- **Activité 6 (p. 9):** 7-blank dialogue between Sandra and Charles preparing a carpool trip. *(Note: Blank #4 replaces `les cartes` and requires `les`, even though the printed textbook header omitted `les` from the list.)*
- **Activité 7 (p. 9):** Travel forum reply to Micha recommending a 1-week itinerary (cities, characteristics, transport, lodging).
- **Activité 8 (p. 9 — Piste 13):** 5-turn real-time audio conversation with a friend asking how to use `francevoyage.com` and requesting another site recommendation.

---

## 3. Diagnostic Error Taxonomy

The app's grading engine (`src/utils/frenchGrading.ts` and `src/utils/gradeEngine.ts`) tags mistakes automatically so learners get actionable feedback instead of just a raw score:

- `cod-coi-confusion` → Routes to **Prep Step 1 (Le Déclic)**
- `elision-missing` → Routes to **Prep Step 2 (Pronoms COD)**
- `plural-leur-s` → Routes to **Prep Step 3 (Pronoms COI)**
- `verb-classification` → Routes to **Prep Step 4 (Verbes Caméléons)**
- `negation-order` / `imperative-hyphen` → Routes to **Prep Step 5 (Négation & Impératif)**
- `listening-detail` → Routes to **Prep Step 6 (Simulateur Temps Réel)**
- `accent-missing` → Gentle reminder to use the built-in **French Accent Bar**
