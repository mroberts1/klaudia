import { marked } from 'marked';

const REPO = 'https://github.com/mroberts1/klavdiia';

// Links between the repo's files become links between the site's pages.
const LINKS = {
	'making-of.md': '/making-of',
	'prompts-klavdiia.md': '/prompts#klavdiia',
	'prompts-seedance.md': '/prompts#seedance',
	'lyrics.md': '/lyrics',
	'klavdiia-character-sheet.png': 'https://raw.githubusercontent.com/mroberts1/klavdiia/main/klavdiia-character-sheet.png',
	LICENSE: `${REPO}/blob/main/LICENSE`
};

export function md(text) {
	let html = marked.parse(text, { gfm: true });
	html = html.replace(/href="([^"#]+)(#[^"]*)?"/g, (m, url, hash = '') =>
		LINKS[url] ? `href="${LINKS[url]}${LINKS[url].includes('#') ? '' : hash}"` : m
	);
	// GitHub's "> [!NOTE]" callout becomes a boxed aside, not a big italic quote
	html = html.replace(/<blockquote>\s*<p>\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*([\s\S]*?)<\/blockquote>/g,
		'<aside class="callout"><p>$1</aside>');
	// external links open in a new tab
	return html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
}

// The text of one "## Heading" section of a markdown file, without its heading.
export function section(text, heading) {
	const start = text.indexOf(`\n## ${heading}`);
	if (start < 0) return '';
	const body = text.slice(text.indexOf('\n', start + 1) + 1);
	const end = body.search(/\n## /);
	return end < 0 ? body : body.slice(0, end);
}

// Drop the first "# Title" line of a file.
export const untitled = (text) => text.replace(/^# .*\n+/, '');

export { REPO };
