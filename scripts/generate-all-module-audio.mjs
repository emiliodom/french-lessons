import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { ALL_STANDALONE_MODULES } from '../src/data/modules/index.ts';

const execFileAsync = promisify(execFile);

const tasks = [];
for (const mod of ALL_STANDALONE_MODULES) {
  const dir = join(process.cwd(), 'public', 'audio', 'modules', mod.slug);
  mkdirSync(dir, { recursive: true });
  for (const clip of mod.audioClips) {
    const mp3Path = join(dir, `${clip.file}.mp3`);
    if (!existsSync(mp3Path)) {
      tasks.push({
        aiffPath: join(dir, `${clip.file}.aiff`),
        mp3Path,
        voice: clip.voice,
        rate: String(clip.rate),
        text: clip.text,
      });
    }
  }
}

const CONCURRENCY = 6;
let done = 0;

async function worker(queue) {
  while (queue.length > 0) {
    const item = queue.shift();
    if (!item) break;
    await execFileAsync('say', ['-v', item.voice, '-r', item.rate, '-o', item.aiffPath, item.text]);
    await execFileAsync('ffmpeg', [
      '-y',
      '-loglevel',
      'error',
      '-i',
      item.aiffPath,
      '-codec:a',
      'libmp3lame',
      '-b:a',
      '112k',
      item.mp3Path,
    ]);
    unlinkSync(item.aiffPath);
    done++;
  }
}

const queue = [...tasks];
await Promise.all(Array.from({ length: CONCURRENCY }, () => worker(queue)));

console.log(`Generated ${done} French MP3 clips across ${ALL_STANDALONE_MODULES.length} standalone modules.`);
