import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { codes, routes, localPath, metadata } from '../src/lib/config/seoConfig.ts';

const urls = [];
for (const route of routes) {
	const file = path => 'build' + path + (path.endsWith('/') ? 'index' : '') + '.html';
	const template = readFileSync(file(route), 'utf8');
	for (const code of codes) {
		const path = localPath(code, route);
		const tags = metadata(code, route).replace(/<(title|meta|script|link)\b/g, '<$1 data-seo');
		const html = template.replace('<html lang="de"', '<html lang="' + code + '"')
			.replace('</head>', () => tags + '\n</head>');
		mkdirSync(dirname(file(path)), { recursive: true });
		writeFileSync(file(path), html);
		urls.push('  <url><loc>https://funkfragen.de' + path + '</loc></url>');
	}
}
writeFileSync('build/sitemap.xml', [
	'<?xml version="1.0" encoding="UTF-8"?>',
	'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	...urls, '</urlset>', ''
].join('\n'));
