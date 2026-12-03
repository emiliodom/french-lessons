import { execFileSync } from 'node:child_process';
import { mkdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { SHADOWING_STORIES } from '../src/data/shadowingStories.ts';

const outDir = join(process.cwd(), 'public', 'audio', 'shadowing');
mkdirSync(outDir, { recursive: true });

let count = 0;
for (const story of SHADOWING_STORIES) {
  for (const line of story.lines) {
    const aiff = join(outDir, `${line.id}.aiff`);
    const mp3 = join(outDir, `${line.id}.mp3`);
    execFileSync('say', ['-v', line.voice, '-r', String(line.rate), '-o', aiff, line.fr]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', aiff, '-codec:a', 'libmp3lame', '-b:a', '128k', mp3]);
    unlinkSync(aiff);
    count++;
  }
}

console.log(`Generated ${count} i+1 French shadowing audio clips in ${outDir}`);
