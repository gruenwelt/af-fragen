import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const read = file => readFileSync('build/' + file, 'utf8');
const worker = read('sw.js');
for (const route of ['', 'fragen', 'pruefung', 'info']) {
	const html = read((route || 'index') + '.html');
	assert.match(html, /Content-Security-Policy/i);
	assert(worker.includes('"/' + route + '"'), 'Missing offline route /' + route);
	for (const [, file] of html.matchAll(/["'](?:\.\.?\/|\/)?(_app\/immutable\/[^"']+)["']/g)) {
		assert(statSync('build/' + file).isFile());
	}
}
const pdf = 'pdf-images/Hilfsmittel_12062024-2';
const { pages } = JSON.parse(read(pdf + '/manifest.json'));
assert(pages.length > 0);
for (const page of pages) assert(statSync('build' + page).isFile());
