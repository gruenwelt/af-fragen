// Run before the static build with a local copy of the R2 study/ and titles/ folders.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const source = process.argv[2];
if (!source) throw new Error('Provide the path to the audio folder');
const read = name => JSON.parse(readFileSync('src/lib/data/' + name + '.json', 'utf8'));
const ids = Object.keys(read('questions-en'));
const titles = [...new Set(Object.values(read('titleAudio')))];
const out = "static/offline-audio";
mkdirSync(out, { recursive: true });
for (const lang of ['en', 'de']) {
	const paths = ids.map(id => `study/${lang}/${id}-${lang}.mp3`).concat(
		titles.map(id => `titles/${lang}/${lang === 'en' ? 'heart' : 'thorsten'}/${id}.mp3`)
	);
	const packs = [];
	for (let i = 0; i < paths.length; i += 40) {
		const files = paths.slice(i, i + 40);
		const buffers = files.map(file => readFileSync(join(source, file)));
		const data = Buffer.concat(buffers);
		const file = createHash('sha256').update(data).digest('hex').slice(0, 20) + '.bin';
		writeFileSync(join(out, file), data);
		packs.push({ file, tracks: files.map((path, j) => ({ path, size: buffers[j].length })) });
	}
	writeFileSync(join(out, lang + '.json'), JSON.stringify(packs));
}
