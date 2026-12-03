import { execFileSync } from 'node:child_process';
import { mkdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = join(process.cwd(), 'public', 'audio', 'prep');
mkdirSync(OUT_DIR, { recursive: true });

// Authentic French voices available on macOS: Thomas (fr_FR), Amélie (fr_CA), Jacques (fr_FR)
const CLIPS = [
  // Step 1: Concept examples (COD vs COI)
  { id: 's1-cod', voice: 'Thomas', rate: 162, text: "Je visite le musée. Je le visite. Il n'y a pas de préposition 'à' : c'est un COD !" },
  { id: 's1-coi', voice: 'Amélie', rate: 162, text: "Je téléphone à Lucas. Je lui téléphone. Il y a 'à' plus une personne : c'est un COI !" },
  { id: 's1-compare', voice: 'Thomas', rate: 158, text: "Écoute la différence : Je vois Claire, je la vois. Je parle à Claire, je lui parle." },

  // Step 2: COD listening examples
  { id: 's2-q1', voice: 'Amélie', rate: 160, text: "Tu prends le métro pour aller à la gare ?" },
  { id: 's2-q2', voice: 'Thomas', rate: 160, text: "Tu visites la cathédrale de Strasbourg demain ?" },
  { id: 's2-q3', voice: 'Amélie', rate: 160, text: "Tu aimes l'hôtel près de la plage ?" },
  { id: 's2-q4', voice: 'Thomas', rate: 160, text: "Tu prépares tes valises ce soir ?" },

  // Step 3: COI listening examples
  { id: 's3-q1', voice: 'Thomas', rate: 160, text: "Tu téléphones à ta sœur avant de partir ?" },
  { id: 's3-q2', voice: 'Amélie', rate: 160, text: "Tu écris un message à tes collègues ?" },
  { id: 's3-q3', voice: 'Thomas', rate: 160, text: "Tu demandes un conseil au réceptionniste ?" },
  { id: 's3-q4', voice: 'Amélie', rate: 160, text: "Tu offres des souvenirs à tes grands-parents ?" },

  // Step 4: Dual construction verbs
  { id: 's4-ex1', voice: 'Thomas', rate: 158, text: "Je donne mon passeport : je le donne. Je donne mon passeport à l'agent : je lui donne mon passeport." },
  { id: 's4-ex2', voice: 'Amélie', rate: 158, text: "J'écris une carte postale : je l'écris. J'écris à mes cousins : je leur écris." },
  { id: 's4-ex3', voice: 'Thomas', rate: 158, text: "Je conseille ce restaurant : je le conseille. Je conseille ce restaurant à Nadia : je lui conseille ce restaurant." },

  // Step 5: Negation, Imperative, Future
  { id: 's5-neg', voice: 'Amélie', rate: 158, text: "Non, je ne le prends pas. Non, je ne lui téléphone pas. Le pronom reste collé au verbe !" },
  { id: 's5-imp', voice: 'Thomas', rate: 158, text: "À l'impératif affirmatif, le pronom passe après le verbe avec un trait d'union : Donne-lui ton adresse ! Écris-leur !" },
  { id: 's5-fut', voice: 'Amélie', rate: 158, text: "Avec deux verbes, le pronom se place devant l'infinitif : Je vais lui répondre. Je peux la visiter." },

  // Step 6: Real-time Teacher Simulator (8 fresh A1-A2 travel Q&A prompts + model answers)
  { id: 'sim-q1', voice: 'Thomas', rate: 162, text: "Bonjour ! Tu prends le bus pour aller au centre-ville ?" },
  { id: 'sim-a1', voice: 'Amélie', rate: 162, text: "Oui, je le prends. Ou : Non, je ne le prends pas." },

  { id: 'sim-q2', voice: 'Amélie', rate: 162, text: "Tu visites la vieille ville de Lyon ce week-end ?" },
  { id: 'sim-a2', voice: 'Thomas', rate: 162, text: "Oui, je la visite. Ou : Non, je ne la visite pas." },

  { id: 'sim-q3', voice: 'Thomas', rate: 162, text: "Tu téléphones à ton ami Julien ce soir ?" },
  { id: 'sim-a3', voice: 'Amélie', rate: 162, text: "Oui, je lui téléphone. Ou : Non, je ne lui téléphone pas." },

  { id: 'sim-q4', voice: 'Amélie', rate: 162, text: "Tu as l'application de la SNCF sur ton téléphone ?" },
  { id: 'sim-a4', voice: 'Thomas', rate: 162, text: "Oui, je l'ai. Ou : Non, je ne l'ai pas." },

  { id: 'sim-q5', voice: 'Thomas', rate: 162, text: "Tu écris des cartes postales à tes parents pendant tes voyages ?" },
  { id: 'sim-a5', voice: 'Amélie', rate: 162, text: "Oui, je leur écris. Ou : Non, je ne leur écris pas." },

  { id: 'sim-q6', voice: 'Amélie', rate: 162, text: "Tu rencontres souvent les habitants quand tu voyages ?" },
  { id: 'sim-a6', voice: 'Thomas', rate: 162, text: "Oui, je les rencontre. Ou : Non, je ne les rencontre pas." },

  { id: 'sim-q7', voice: 'Thomas', rate: 162, text: "Je donne mon numéro de téléphone à notre hôte ?" },
  { id: 'sim-a7', voice: 'Amélie', rate: 162, text: "Oui, donne-lui ton numéro !" },

  { id: 'sim-q8', voice: 'Amélie', rate: 162, text: "Tu expliques l'itinéraire à tes amis avant le départ ?" },
  { id: 'sim-a8', voice: 'Thomas', rate: 162, text: "Oui, je leur explique l'itinéraire." },

  // Step 7: Blind Listening & Dictation Lab (6 pure audio clips)
  { id: 'blind-1', voice: 'Amélie', rate: 156, text: "Je la visite demain." },
  { id: 'blind-2', voice: 'Thomas', rate: 156, text: "Je lui téléphone ce soir." },
  { id: 'blind-3', voice: 'Amélie', rate: 156, text: "Non, je ne leur écris pas." },
  { id: 'blind-4', voice: 'Thomas', rate: 156, text: "Oui, je l'ai dans mon sac." },
  { id: 'blind-5', voice: 'Amélie', rate: 156, text: "Donne-lui ton adresse !" },
  { id: 'blind-6', voice: 'Thomas', rate: 156, text: "Nous les rencontrons à la gare." },

  // Dossier Activity 5 optional oral partner prompts (open-ended, no answers spoiled!)
  { id: 'act5-p1', voice: 'Amélie', rate: 162, text: "Question 1 : Tu choisis l'avion ou le train quand tu pars en vacances ?" },
  { id: 'act5-p2', voice: 'Thomas', rate: 162, text: "Question 2 : Tu téléphones à ta famille tous les jours en voyage ?" },
  { id: 'act5-p3', voice: 'Amélie', rate: 162, text: "Question 3 : Tu prends toujours un guide touristique dans ton sac ?" },
  { id: 'act5-p4', voice: 'Thomas', rate: 162, text: "Question 4 : Tu conseilles ta ville aux touristes que tu rencontres ?" },
];

for (const clip of CLIPS) {
  const aiffPath = join(OUT_DIR, `${clip.id}.aiff`);
  const mp3Path = join(OUT_DIR, `${clip.id}.mp3`);
  execFileSync('say', ['-v', clip.voice, '-r', String(clip.rate), '-o', aiffPath, clip.text]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', aiffPath, '-codec:a', 'libmp3lame', '-b:a', '128k', mp3Path]);
  unlinkSync(aiffPath);
}

console.log(`Generated ${CLIPS.length} French training audio clips in ${OUT_DIR}`);
