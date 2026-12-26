import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const sourceFlag = args.indexOf('--source');
const sourceRoot = sourceFlag >= 0 ? path.resolve(args[sourceFlag + 1] ?? '') : process.env.MV_SOURCE;
if (!sourceRoot) throw new Error('Provide the local delivery directory with --source <path> or MV_SOURCE.');

const output = path.join(root, 'public', 'media', 'laoshan');
const images = path.join(output, 'images');
const videos = path.join(output, 'video');
fs.mkdirSync(images, { recursive: true });
fs.mkdirSync(videos, { recursive: true });

const provenance = [];
const sourcePath = (relative) => path.join(sourceRoot, relative);
const record = (outputFile, source, operation) => {
  provenance.push({
    output: path.relative(root, outputFile).replaceAll('\\', '/'),
    source: path.join(sourceRoot, source),
    operation,
    usage: 'local preview only; music and public distribution rights are unconfirmed',
  });
};

function ffmpeg(input, outputFile, operation, extraArgs = []) {
  const result = spawnSync('ffmpeg', [
    '-v', 'error', '-i', input, '-vf', 'scale=min(1600\\,iw):-2',
    '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', ...extraArgs, '-y', outputFile,
  ], { stdio: 'inherit' });
  if (result.status !== 0) throw new Error(`FFmpeg failed for ${input}`);
  record(outputFile, path.relative(sourceRoot, input), operation);
}

const imageMap = [
  ['output/covers/contact-sheet.png', 'directions.webp', 'Early four-direction contact sheet resized and encoded as WebP'],
  ['output/revisions/woodcut-song/motion.jpg', 'identity-sample.webp', 'Approved song-identity sample contact sheet resized and encoded as WebP'],
  ['output/full-song/contact.jpg', 'full-timeline.webp', 'Full-song contact sheet resized and encoded as WebP'],
  ['output/c-opening-motion.jpg', 'opening-c.webp', 'C opening contact sheet resized and encoded as WebP'],
  ['output/e-recording-motion.jpg', 'opening-e.webp', 'E opening contact sheet resized and encoded as WebP'],
  ['output/review-dense-stage1/gold-white-wall.png', 'action-gold.webp', 'Gold/white action review image resized and encoded as WebP'],
  ['output/review-dense-stage1/mouth-ear.png', 'action-mouth.webp', 'Mouth/ear action review image resized and encoded as WebP'],
  ['output/review-dense-stage1/body-touch-self.png', 'action-body.webp', 'Body/touch/self action review image resized and encoded as WebP'],
  ['output/dense-banquet-contact.jpg', 'banquet-contact.webp', 'Banquet correction contact sheet resized and encoded as WebP'],
  ['output/dense-landscape-contact.jpg', 'landscape-contact.webp', 'Landscape correction contact sheet resized and encoded as WebP'],
  ['output/dense-final/contact.jpg', 'final-contact.webp', 'Final full-film contact sheet resized and encoded as WebP'],
];

for (const [source, name, operation] of imageMap) {
  ffmpeg(sourcePath(source), path.join(images, name), operation);
}

const poster = path.join(images, 'poster.webp');
const finalSource = sourcePath('output/laoshan-dense-final.mp4');
const posterResult = spawnSync('ffmpeg', [
  '-v', 'error', '-ss', '64', '-i', finalSource, '-frames:v', '1',
  '-vf', 'scale=1600:-2', '-c:v', 'libwebp', '-quality', '86', '-y', poster,
], { stdio: 'inherit' });
if (posterResult.status !== 0) throw new Error('Failed to extract the final-film poster');
record(poster, 'output/laoshan-dense-final.mp4', 'Frame at 64 seconds, resized to 1600px wide and encoded as WebP');

const videoMap = [
  ['output/laoshan-dense-final.mp4', 'final.mp4'],
  ['output/revisions/woodcut-song/approved-29-59.mp4', 'identity-sample.mp4'],
  ['output/dense-banquet-preview.mp4', 'banquet.mp4'],
  ['output/dense-landscape-preview.mp4', 'landscape.mp4'],
];
for (const [source, name] of videoMap) {
  const destination = path.join(videos, name);
  fs.copyFileSync(sourcePath(source), destination);
  record(destination, source, 'Unmodified local copy; loaded only after an explicit user action');
}

fs.writeFileSync(path.join(output, 'provenance.json'), JSON.stringify({
  project: 'Laoshan code-generated MV',
  sourceRoot,
  publicDistribution: 'not approved by this preparation step',
  assets: provenance,
}, null, 2) + '\n');

console.log(`Prepared ${provenance.length} local assets in ${path.relative(root, output)}`);
