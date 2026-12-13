import preprocess from 'svelte-preprocess';
import adapter from '@sveltejs/adapter-static';
import path from 'path';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: preprocess({ typescript: { compilerOptions: { verbatimModuleSyntax: true } } }),
	kit: {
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
		alias: {
			$lib: path.resolve('src/lib')
		},
		paths: {
			base: ''
		},
		prerender: {
			entries: ['*', '/', '/offline.html', '/404.html']
		}
	}
};

export default config;