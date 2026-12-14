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

const data = (name) => JSON.parse(readFileSync('src/lib/data/' + name + '.json', 'utf8'));
const messages = data('messages');
const english = data('questions-en');
const topics = Object.keys(data('topics-en')).sort();
for (const [locale, labels] of Object.entries(messages)) {
	assert.deepEqual(Object.keys(labels).sort(), Object.keys(messages.tr).sort(), locale);
	assert.deepEqual(Object.keys(data('topics-' + locale)).sort(), topics, locale);
	const questions = data('questions-' + locale);
	assert.deepEqual(Object.keys(questions).sort(), Object.keys(english).sort(), locale);
	for (const [id, lines] of Object.entries(questions)) {
		assert.equal(lines.length, 5, locale + ' ' + id);
		for (const [i, line] of lines.entries()) {
			assert.equal(Boolean(line), Boolean(english[id][i]), locale + ' ' + id + ' ' + i);
			assert.doesNotMatch(line, /<(?:script|iframe|img|object|embed)\b/i);
		}
	}
}

for (const locale of ['en', ...Object.keys(messages)]) {
	const bank = locale === 'en' ? english : data('questions-' + locale);
	for (const [id, lines] of Object.entries(bank)) {
		assert.doesNotMatch(lines.join(' '), /&lt;\s*\/?\s*u\s*&gt;/i, locale + ' ' + id);
		if (english[id][0].includes('<u>')) {
			assert.match(lines[0], /<u>[^<]+<\/u>/, locale + ' ' + id);
		}
	}
}
