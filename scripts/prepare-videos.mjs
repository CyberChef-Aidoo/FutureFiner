import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';

// Optional authoring tool. Production builds use the prepared files in public/media.
const guides = JSON.parse(fs.readFileSync('src/data/video-guides.json', 'utf8'));
const output = path.resolve('public/media');
const work = path.join(os.tmpdir(), 'future-finder-video-source');
fs.mkdirSync(output, { recursive: true });
fs.mkdirSync(work, { recursive: true });
const regularFont = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';
const boldFont = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';

function run(command, args) {
  const result = spawnSync(command, args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed: ${result.stderr?.slice(-6000)}`);
  return result.stdout;
}

function wrap(text, width = 78) {
  const words = text.split(/\s+/);
  const lines = [''];
  for (const word of words) {
    if (`${lines.at(-1)} ${word}`.trim().length > width && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = `${lines.at(-1)} ${word}`.trim();
  }
  return lines.join('\n');
}

function timestamp(seconds) {
  return `00:${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}.000`;
}

for (const guide of guides) {
  if (!/^[a-z0-9-]+$/.test(guide.id)) throw new Error('Invalid video identifier');
  const sourceFile = path.join(work, `${guide.id}-source.mp4`);
  if (!fs.existsSync(sourceFile)) {
    console.log(`Downloading footage for ${guide.id}…`);
    const response = await fetch(guide.sourceUrl);
    if (!response.ok) throw new Error(`Footage download failed: ${response.status}`);
    fs.writeFileSync(sourceFile, Buffer.from(await response.arrayBuffer()));
  }
  const sourceDuration = Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', sourceFile]).trim());
  const trimDuration = Math.min(guide.durationSeconds, sourceDuration - 0.15);
  const stretch = guide.durationSeconds / trimDuration;
  const filters = [
    `trim=duration=${trimDuration}`,
    `setpts=${stretch.toFixed(7)}*(PTS-STARTPTS)`,
    'scale=1280:720:force_original_aspect_ratio=increase',
    'crop=1280:720', 'setsar=1', 'fps=24',
    'drawbox=x=28:y=26:w=238:h=43:color=0xfff9ee@0.96:t=fill',
    `drawtext=fontfile=${boldFont}:text='FUTURE FINDER':x=45:y=39:fontsize=19:fontcolor=0x21483d`,
    'drawbox=x=934:y=26:w=318:h=43:color=0x173f36@0.85:t=fill',
    `drawtext=fontfile=${regularFont}:text='A SILENT, ON-SCREEN GUIDE':x=952:y=42:fontsize=15:fontcolor=0xfff9ee`,
    'drawbox=x=0:y=524:w=1280:h=196:color=0x173f36@0.94:t=fill',
  ];
  guide.cues.forEach((cue, index) => {
    const heading = path.join(work, `${guide.id}-${index}-heading.txt`);
    const text = path.join(work, `${guide.id}-${index}-text.txt`);
    fs.writeFileSync(heading, cue.heading);
    fs.writeFileSync(text, wrap(cue.text));
    const enabled = `gte(t,${cue.start})*lt(t,${cue.end})`;
    filters.push(`drawtext=fontfile=${boldFont}:textfile=${heading}:x=48:y=552:fontsize=33:fontcolor=0xfff8ed:enable='${enabled}'`);
    filters.push(`drawtext=fontfile=${regularFont}:textfile=${text}:x=48:y=607:fontsize=25:line_spacing=9:fontcolor=0xe4ecd9:enable='${enabled}'`);
    filters.push(`drawtext=fontfile=${regularFont}:text='0${index + 1} / 0${guide.cues.length}':x=1139:y=561:fontsize=17:fontcolor=0xd9bea2:enable='${enabled}'`);
    filters.push(`drawbox=x=0:y=716:w=${Math.round(1280 * (index + 1) / guide.cues.length)}:h=4:color=0xe4ad88:t=fill:enable='${enabled}'`);
  });
  const destination = path.join(output, `${guide.id}.mp4`);
  console.log(`Preparing ${guide.id} (${guide.durationSeconds}s)…`);
  run('ffmpeg', ['-y', '-v', 'error', '-i', sourceFile, '-vf', filters.join(','), '-t', String(guide.durationSeconds), '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '26', '-profile:v', 'main', '-level', '3.1', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-threads', '2', destination]);
  const poster = await fetch(guide.posterSource);
  if (!poster.ok) throw new Error(`Poster download failed: ${poster.status}`);
  fs.writeFileSync(path.join(output, `${guide.id}.jpg`), Buffer.from(await poster.arrayBuffer()));
  const vtt = 'WEBVTT\n\n' + guide.cues.map((cue, index) => `${index + 1}\n${timestamp(cue.start)} --> ${timestamp(cue.end)} line:15% position:50% align:center size:90%\n${cue.heading}\n${cue.text}\n`).join('\n');
  fs.writeFileSync(path.join(output, `${guide.id}.en.vtt`), vtt);
  const size = (fs.statSync(destination).size / 1024 / 1024).toFixed(1);
  console.log(`Ready: ${guide.id}.mp4 (${size} MB), poster, and English captions`);
}
