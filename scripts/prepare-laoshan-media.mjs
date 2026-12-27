// 正常运行使用仓库内的现成媒体；只有重新生成时才需要原始交付目录和 FFmpeg。
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public', 'media', 'laoshan');
const images = path.join(output, 'images');
const videos = path.join(output, 'video');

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
const videoMap = [
  ['output/laoshan-dense-final.mp4', 'final.mp4'],
  ['output/revisions/woodcut-song/approved-29-59.mp4', 'identity-sample.mp4'],
  ['output/dense-banquet-preview.mp4', 'banquet.mp4'],
  ['output/dense-landscape-preview.mp4', 'landscape.mp4'],
];
const expectedOutputs = [
  ...imageMap.map(([, name]) => path.join(images, name)),
  ...videoMap.map(([, name]) => path.join(videos, name)),
  path.join(images, 'poster.webp'),
];

const args = process.argv.slice(2);
const sourceFlag = args.indexOf('--source');
const sourceArgument = sourceFlag >= 0 ? args[sourceFlag + 1] : undefined;
const sourceRoot = sourceArgument ? path.resolve(sourceArgument) : process.env.MV_SOURCE;
if (!sourceRoot) {
  const missing = expectedOutputs.filter((file) => !fs.existsSync(file));
  if (missing.length === 0) {
    console.log('All bundled Laoshan media are present. No source directory or FFmpeg is needed.');
    process.exit(0);
  }
  throw new Error(`Missing ${missing.length} media files. Restore them from the repository, or regenerate with --source <path> / MV_SOURCE and FFmpeg.`);
}
if (!fs.existsSync(sourceRoot)) throw new Error(`Source directory does not exist: ${sourceRoot}`);

fs.mkdirSync(images, { recursive: true });
fs.mkdirSync(videos, { recursive: true });
const provenance = [];
const sourcePath = (relative) => path.join(sourceRoot, relative);
const record = (outputFile, source, operation) => {
  provenance.push({
    output: path.relative(root, outputFile).replaceAll('\\', '/'),
    source: source.replaceAll('\\', '/'),
    operation,
    usage: 'bundled for portable development preview; verify rights before public distribution',
  });
};

function ffmpeg(input, outputFile, operation, extraArgs = []) {
  const result = spawnSync('ffmpeg', [
    '-v', 'error', '-i', input, '-vf', 'scale=min(1600\\,iw):-2',
    '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', ...extraArgs, '-y', outputFile,
  ], { stdio: 'inherit' });
  if (result.status !== 0) throw result.error ?? new Error(`FFmpeg failed for ${input}`);
  record(outputFile, path.relative(sourceRoot, input), operation);
}

for (const [source, name, operation] of imageMap) {
  ffmpeg(sourcePath(source), path.join(images, name), operation);
}

const poster = path.join(images, 'poster.webp');
const finalSource = sourcePath('output/laoshan-dense-final.mp4');
const posterResult = spawnSync('ffmpeg', [
  '-v', 'error', '-ss', '64', '-i', finalSource, '-frames:v', '1',
  '-vf', 'scale=1600:-2', '-c:v', 'libwebp', '-quality', '86', '-y', poster,
], { stdio: 'inherit' });
if (posterResult.status !== 0) throw posterResult.error ?? new Error('Failed to extract the final-film poster');
record(poster, 'output/laoshan-dense-final.mp4', 'Frame at 64 seconds, resized to 1600px wide and encoded as WebP');

for (const [source, name] of videoMap) {
  const destination = path.join(videos, name);
  fs.copyFileSync(sourcePath(source), destination);
  record(destination, source, 'Unmodified local copy; loaded only after an explicit user action');
}

fs.writeFileSync(path.join(output, 'provenance.json'), JSON.stringify({
  project: 'Laoshan code-generated MV',
  sourceLocation: 'Provided only at preparation time through --source or MV_SOURCE; not required at runtime.',
  publicDistribution: 'not approved by this preparation step',
  assets: provenance,
}, null, 2) + '\n');

console.log(`Prepared ${provenance.length} portable assets in ${path.relative(root, output)}`);
