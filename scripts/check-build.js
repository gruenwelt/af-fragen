import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync } from 'node:fs';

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
for (const suffix of ['-2', '_en']) {
	const manifest = 'pdf-images/Hilfsmittel_12062024' + suffix + '/manifest.json';
	const { pages } = JSON.parse(read(manifest));
	assert(worker.includes(manifest), manifest);
	assert(pages.length > 0);
	if (suffix === '_en') assert.equal(pages.length, 20);
	for (const page of pages) {
		assert(statSync('build' + page).isFile());
		assert(!worker.includes(page.slice(1)), page);
	}
}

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
			// A word identical in English and German (e.g. Gold) can need translation elsewhere.
			assert(typeof line === "string" && (line.trim() || !english[id][i]), locale + ' ' + id + ' ' + i);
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

const sitemap = read('sitemap.xml');
const locales = ['de', 'en', ...Object.keys(messages)];
const assets = readdirSync('build/_app/immutable/assets');
for (const code of locales) {
	if (code !== 'de') {
		for (const type of ['questions', 'topics']) {
			const file = assets.find(name => name.startsWith(type + '-' + code + '.') && name.endsWith('.json'));
			assert(file && !worker.includes(file), type + '-' + code);
		}
	}
	for (const route of ['/', '/fragen', '/pruefung', '/info']) {
		const path = (code === 'de' ? '' : '/' + code) + route;
		const url = 'https://funkfragen.de' + path;
		const html = read(path.slice(1) + (route === '/' ? 'index' : '') + '.html');
		assert(sitemap.includes('<loc>' + url + '</loc>'), path);
		assert(worker.includes('"' + path + '"'), path);
		assert(html.includes('<html lang="' + code + '"'), path);
		assert(html.includes('rel="canonical" href="' + url + '"'), path);
		assert.equal(html.match(/<title\b/g)?.length, 1, path);
		assert.equal(html.match(/name="description"/g)?.length, 1, path);
		for (const lang of [...locales, 'x-default']) assert(html.includes('hreflang="' + lang + '"'), path);
		const schema = JSON.parse(html.match(/type="application\/ld\+json">(.+?)<\/script>/)[1]);
		assert.equal(schema.inLanguage, code);
		assert.equal(schema.url, url);
	}
}
