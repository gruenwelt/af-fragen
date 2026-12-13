import preprocess from 'svelte-preprocess';
import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit/vite').Config} */
const config = {
	alias: { '$lib': 'src/lib' },
	preprocess: preprocess({ typescript: { compilerOptions: { verbatimModuleSyntax: true } } }),
	csp: {
		mode: 'hash',
		directives: {
			'script-src': ['self', 'https://cloud.umami.is'],
			'object-src': ['none'],
			'base-uri': ['self']
		}
	},
	adapter: adapter({
		fallback: 'index.html'
	}),
	paths: {
		relative: false
	},
	prerender: {
		entries: ['*', '/', '/offline.html', '/404.html']
	}
};

export default config;