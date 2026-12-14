import copy from './seo.json' with { type: 'json' };

type Code = keyof typeof copy;
type Route = keyof typeof copy.de.pages;
export const codes = Object.keys(copy) as Code[];
export const routes = Object.keys(copy.de.pages) as Route[];
export function splitPath(path: string) {
	const code = codes.find(c => c !== 'de' && (path === '/' + c || path.startsWith('/' + c + '/')));
	return { code, route: code ? path.slice(3) || '/' : path };
}
export function localPath(code: Code, route: string) {
	return (code === 'de' ? '' : '/' + code) + route;
}
const origin = 'https://funkfragen.de';
export function metadata(code: Code, path: string) {
	const route = routes.find(r => r === path);
	if (!route) return '';
	const { title, description } = copy[code].pages[route];
	const url = origin + localPath(code, route);
	const schema = {
		'@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url,
		inLanguage: code,
		isPartOf: { '@type': 'WebSite', name: 'Funkfragen', url: origin + '/', inLanguage: codes },
		about: { '@type': 'WebApplication', name: 'Funkfragen', applicationCategory: 'EducationalApplication',
			operatingSystem: 'All', inLanguage: codes, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } }
	};
	const escape = (s: string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
	const alternates = codes.map(c =>
		`<link rel="alternate" hreflang="${c}" href="${origin + localPath(c, route)}">`
	);
	return [
		`<title>${escape(title)}</title>`,
		`<meta name="description" content="${escape(description)}">`,
		`<link rel="canonical" href="${url}">`,
		...alternates, `<link rel="alternate" hreflang="x-default" href="${origin + route}">`,
		...Object.entries({ title, description, url, type: 'website', site_name: 'Funkfragen', locale: copy[code].locale })
			.map(([key, value]) => `<meta property="og:${key}" content="${escape(value)}">`),
		`<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`
	].join('\n');
}
