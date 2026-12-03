# Learning Science & SLA Literature Audit — Closing the Gap to Durable Mastery

This document explains what was lacking in the initial lesson player from the standpoint of **Cognitive Psychology** and **Second-Language Acquisition (SLA) literature**, and how each gap was engineered into the application.

---

## 1. Scientific Gap Analysis & Implemented Solutions

| Learning Science Principle | Key Literature | What Was Lacking Before | What We Built |
| :--- | :--- | :--- | :--- |
| **Spaced Repetition (Spacing Effect)** | Ebbinghaus (1885); Cepeda et al. (2006); Wozniak (SM-2) | Completed steps stayed "Done" forever; without scheduled recall intervals, A1–B1 grammar reflexes decay rapidly over 3–7 days. | **`src/utils/srsEngine.ts` + `MasteryLab.tsx` (SM-2 Tab):** Automatically tracks interval days, ease factor, and due dates across all 18 live modules, scheduling daily reviews (`À revoir / Difficile / Bien / Facile`). |
| **Interleaved Mixed Practice** | Rohrer & Taylor (2007); Pan (2015) | Every module was strictly **blocked practice** (all COD together, all `y/en` together), creating an *illusion of mastery* because the learner already knew which rule was being tested. | **`buildInterleavedSession()` + Interleaved Tab:** Pulls randomized, **unlabeled** prompts across distinct modules (hiding the chapter title until after you answer), forcing real-time rule discrimination just like live conversation. |
| **Active Retrieval & Hypercorrection** | Roediger & Karpicke (2006 — *Testing Effect*); Bjork (*Desirable Difficulties*); Butterfield & Metcalfe (2001 — *Hypercorrection Effect*) | Concept cards remained visible directly above exercises (allowing passive peeking instead of memory retrieval), and learners did not calibrate their confidence before checking. | **1) `Mode Rappel Actif` toggle** in `PrepPlayer.tsx` hides concept rules during practice.<br>**2) Confidence Calibration** (`Pas sûr / Moyen / Sûr à 100 %`) in `MasteryLab.tsx` flags high-confidence mistakes as **Hypercorrection Alerts** for priority review. |
| **Comprehensible Input (`i+1`) & Shadowing** | Krashen (1985 — *Input Hypothesis*); Swain (1985 — *Output Hypothesis*); Hamada (2016 — *Audio Shadowing*) | Isolated sentence drills build rule accuracy, but learners also need connected natural discourse (`i+1`) and prosodic imitation (shadowing) to internalize rhythm and real-time fluency. | **`src/data/shadowingStories.ts` + Shadowing Tab:** 3 connected French audio stories (A1, A2, B1 — 9 MP3 clips) with phrase-by-phrase playback, speed control (`0.8× / 1×`), toggleable English support, grammar spotlight notes, and integrated microphone self-recording. |

---

## 2. Recommended Study Protocol for Real-Time Mastery

1. **Learn (10–15 min):** Complete a module's Step 1 (*Règles & Déclic*) and Step 2 (*Pratique Guidée*), then turn on **Mode Rappel Actif** to verify you don't need to peek at formulas.
2. **Automate Ear & Voice (10 min):** Complete Step 3 (*Écoute Aveugle*) and Step 4 (*Simulateur Temps Réel*) with the **12s / 8s timer** and **Microphone Self-Recorder**.
3. **Discriminate Across Topics (5–10 min/day):** Open **Labo Maîtrise → Entraînement Entrelacé** so your brain practices choosing between COD, COI, `Y/EN`, tenses, and relatives without chapter hints.
4. **Retain Forever (5 min/day):** Clear your **Révision Espacée (SM-2)** due queue and shadow 1 connected story in **Shadowing & Lecture `i+1`**.
