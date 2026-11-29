import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Static site for Cloudflare Pages: every page is prerendered to plain HTML in build/.
export default defineConfig({
	plugins: [sveltekit({ adapter: adapter({ pages: 'build', assets: 'build', fallback: undefined, strict: true }) })],
	server: { fs: { allow: ['..'] } } // the pages read the repo's own markdown files one level up
});
