<script>
	import '@fontsource/jost/400.css';
	import '@fontsource/jost/500.css';
	import '@fontsource/jost/600.css';
	import '../app.css';
	import { REPO } from '#lib/md.js';
	// Font Awesome Free by @fontawesome - https://fontawesome.com (icons: CC BY 4.0, https://fontawesome.com/license/free)
	import { faGithub } from '@fortawesome/free-brands-svg-icons';
	const [gw, gh, , , gpath] = faGithub.icon;
	let { children } = $props();
</script>

<header>
	<nav class="wrap">
		<a class="brand" href="/">КЛАВДІЯ</a>
		<div class="links">
			<a href="/#watch">Watch</a>
			<a href="/making-of">Making-of</a>
			<a href="/prompts">Prompts</a>
			<a href="/lyrics">Lyrics</a>
			<a class="gh" href={REPO} target="_blank" rel="noopener" aria-label="GitHub" title="Source on GitHub">
				<svg viewBox="0 0 {gw} {gh}" aria-hidden="true"><path fill="currentColor" d={gpath} /></svg>
			</a>
			<a class="btn solid small donate-btn" href="https://u24.gov.ua/sky-defense" target="_blank" rel="noopener"><span class="long">Donate to Air Defenses</span><span class="short">Donate</span></a>
		</div>
	</nav>
</header>

<main>{@render children()}</main>

<footer>
	<div class="wrap">
		<p class="pages"><a href="/#watch">Watch</a> · <a href="/making-of">Making-of</a> · <a href="/prompts">Prompts</a> · <a href="/lyrics">Lyrics</a> · <a href={REPO} target="_blank" rel="noopener">GitHub</a></p>
		<p class="donate">Protect Ukrainian Skies. <a href="https://u24.gov.ua/sky-defense" target="_blank" rel="noopener">Donate to Air Defenses</a> via UNITED24 Sky Defence.</p>
		<p>Production by Claude Opus 5.5 (Anthropic) through the Claudia Grok Bot · Klavdiia is based on Claudia, an open character by <a href="https://www.youtube.com/@anabology" target="_blank" rel="noopener">@anabology</a> (<a href="https://claudia.gallery" target="_blank" rel="noopener">claudia.gallery</a>)</p>
		<p>Made with AI: Seedance, Higgsfield, Suno, GPT Image, Grok Imagine; colour and titles in code. Sheet, text and prompts under the <a href="{REPO}/blob/main/LICENSE" target="_blank" rel="noopener">MIT licence</a> · <a href={REPO} target="_blank" rel="noopener">Source on GitHub</a></p>
	</div>
</footer>

<style>
	.donate-btn { white-space: nowrap; }
	.donate-btn .short { display: none; }
	@media (max-width: 640px) { .donate-btn .long { display: none; } .donate-btn .short { display: inline; } }
	header { position: sticky; top: 0; z-index: 10; background: rgb(10 18 34 / 0.86); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
	nav { display: flex; align-items: center; justify-content: space-between; height: 64px; gap: 16px; }
	.brand { font-weight: 600; letter-spacing: 0.32em; color: var(--yellow); text-decoration: none; font-size: 1.05rem; }
	.links { display: flex; align-items: center; gap: 22px; }
	.links a:not(.btn) { color: var(--ink); text-decoration: none; font-size: 0.95rem; }
	.links a:not(.btn):hover { color: var(--yellow); }
	.small { padding: 0.4em 1.1em; font-size: 0.9rem; }
	.gh { display: inline-flex; align-items: center; }
	.gh svg { width: 22px; height: 22px; }
	footer { border-top: 1px solid var(--line); padding: 48px 0 64px; color: var(--muted); font-size: 0.9rem; }
	footer .donate { color: var(--ink); font-size: 1.05rem; }
	footer .pages a { color: var(--ink); text-decoration: none; }
	footer .pages a:hover { color: var(--yellow); }
	@media (max-width: 720px) {
		.links a:not(.btn):not(:first-child) { display: none; }
	}
</style>
