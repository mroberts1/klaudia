<script>
	import readme from '../../../README.md?raw';
	import { md, section, REPO } from '#lib/md.js';
	import YouTube from '#lib/YouTube.svelte';

	const background = md(section(readme, 'Why: the background'));
	const keep = md((readme.split('### Keep her herself')[1] || '').split('\n## ')[0]);
	const stills = [
		['rooftop', 'Kyiv at two a.m., on the roof'],
		['boarding-pass', 'A boarding pass for Mars'],
		['metro', 'The metro shelter'],
		['blankets', 'Pack the kids in silver'],
		['sunflowers', 'Red dust gardens under glass'],
		['mars', 'Is there life on Mars, Elon?']
	];
	const site = 'https://klavdiia.pages.dev';
	const description = 'Klavdiia is an open character for music videos for Ukraine. Watch STARSHIELD, and make your own with her character sheet and prompts.';
</script>

<svelte:head>
	<title>КЛАВДІЯ · STARSHIELD</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="КЛАВДІЯ · STARSHIELD" />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="{site}/poster.jpg" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="hero">
	<img src="/stills/dawn.jpg" alt="Klavdiia on a Kyiv rooftop at dawn, looking out over the Dnipro" />
	<div class="wrap hero-text">
		<p class="kicker">КЛАВДІЯ presents</p>
		<h1>STARSHIELD</h1>
		<p class="line">Is there life on Mars, Elon?</p>
		<div class="cta">
			<a class="btn solid" href="#watch">Watch video</a>
			<a class="btn" href="https://u24.gov.ua/" target="_blank" rel="noopener">Donate via UNITED24</a>
		</div>
	</div>
</div>

<section id="watch">
	<div class="wrap">
		<YouTube id="sWDuweT7xW0" title="STARSHIELD (КЛАВДІЯ)" poster="/poster.jpg" />
		<p class="meta">STARSHIELD · 3:59 · English and Ukrainian subtitles (CC in the player) · <a href="https://youtu.be/sWDuweT7xW0" target="_blank" rel="noopener">Open on YouTube</a></p>
		<p class="synopsis">Kyiv, wartime. A night of drones and searchlights, neighbours on the rooftops, a grandmother with a sack of potatoes, and a woman with a boarding pass for Mars. Then the dawn comes up over the river, and they are all still here.</p>
	</div>
</section>

<section class="donate-band">
	<div class="wrap">
		<p>Please donate to Ukraine via UNITED24, the official fundraising platform of Ukraine</p>
		<a class="btn solid" href="https://u24.gov.ua/" target="_blank" rel="noopener">u24.gov.ua</a>
	</div>
</section>

<section>
	<div class="wrap two">
		<div class="prose">
			<h2><span class="tag">The character</span>Who is Klavdiia?</h2>
			<p><strong>Klavdiia is an open character for anyone who wants to make a music video for Ukraine.</strong> She is the Ukrainian sister of <a href="https://claudia.gallery" target="_blank" rel="noopener">Claudia</a>, @anabology's open character: the same black bob and heavy bangs, with a streak of cornflower blue fading into golden yellow, a small crocheted sunflower in her hair, and a plain olive fleece and cargo trousers.</p>
			<p>Her character sheet, the words that describe her and the prompts her first video was made with are free to use.</p>
			<p><a class="btn" href="/prompts">Her prompts</a> &nbsp; <a class="btn" href="https://raw.githubusercontent.com/mroberts1/klavdiia/main/klavdiia-character-sheet.png" target="_blank" rel="noopener">Full-size sheet</a></p>
		</div>
		<a class="sheet" href="https://raw.githubusercontent.com/mroberts1/klavdiia/main/klavdiia-character-sheet.png" target="_blank" rel="noopener">
			<img src="/klavdiia-character-sheet.jpg" alt="Klavdiia's character sheet: her face from five angles, five expressions, and full length from the front, side and back" loading="lazy" />
		</a>
	</div>
</section>

<section class="stills-section">
	<div class="wrap">
		<div class="stills">
			{#each stills as [file, caption]}
				<figure>
					<img src="/stills/{file}.jpg" alt={caption} loading="lazy" />
					<figcaption>{caption}</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<section>
	<div class="wrap">
		<div class="prose">
			<h2><span class="tag">Background</span>Why STARSHIELD</h2>
			{@html background}
		</div>
	</div>
</section>

<section>
	<div class="wrap">
		<h2><span class="tag">Your turn</span>Make your own Klavdiia video</h2>
		<div class="cards">
			<a class="card" href="https://raw.githubusercontent.com/mroberts1/klavdiia/main/klavdiia-character-sheet.png" target="_blank" rel="noopener">
				<h3>Character sheet</h3>
				<p>Her face from five angles, five expressions, full length front, side and back. The reference image for every still and video take.</p>
			</a>
			<a class="card" href="/prompts">
				<h3>Her words and prompts</h3>
				<p>The text that describes her, the rules that kept her the same in every shot, and three of STARSHIELD's video prompts.</p>
			</a>
			<a class="card" href="/making-of">
				<h3>How it was made</h3>
				<p>Step by step: the song, the board, the takes, lip sync measured by code, the fixes, the master and the subtitles.</p>
			</a>
			<a class="card" href="https://github.com/anabologyco-maker/claudia-bot" target="_blank" rel="noopener">
				<h3>The Claudia Grok Bot</h3>
				<p>The open toolkit the video was made with: you decide, Claude produces. Swap in Klavdiia's sheet and text.</p>
			</a>
		</div>
		<div class="prose keep">
			<h3>Keep her herself</h3>
			{@html keep}
		</div>
	</div>
</section>

<style>
	.hero { position: relative; min-height: min(92vh, 900px); display: flex; align-items: flex-end; overflow: hidden; }
	.hero > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }
	.hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, var(--night) 4%, rgb(10 18 34 / 0.55) 40%, rgb(10 18 34 / 0.05) 75%); }
	.hero-text { position: relative; z-index: 1; padding-bottom: 72px; width: 100%; }
	.kicker { letter-spacing: 0.4em; text-transform: uppercase; color: var(--ink); font-size: 0.85rem; margin: 0; }
	h1 { font-size: clamp(2.2rem, 9.6vw, 8.5rem); letter-spacing: 0.16em; color: var(--yellow); margin: 0.1em 0 0.15em; font-weight: 600; line-height: 1; }
	.line { font-size: clamp(1.2rem, 2.6vw, 1.7rem); font-style: italic; margin: 0 0 1.6em; }
	.cta { display: flex; gap: 14px; flex-wrap: wrap; }
	.meta { color: var(--muted); font-size: 0.95rem; margin: 18px 0 0; }
	.synopsis { max-width: var(--text); font-size: 1.2rem; margin: 1.2em 0 0; }
	.donate-band { background: var(--yellow); color: var(--night); padding: 36px 0; }
	.donate-band .wrap { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
	.donate-band p { margin: 0; font-size: 1.25rem; font-weight: 500; }
	.donate-band .btn { background: var(--night); border-color: var(--night); color: var(--yellow); }
	.two { display: grid; grid-template-columns: 1fr 1.25fr; gap: 48px; align-items: center; }
	.sheet img { border-radius: 6px; box-shadow: 0 20px 60px rgb(0 0 0 / 0.45); }
	.stills-section { padding-top: 0; border-top: 0 !important; }
	.stills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
	figure { margin: 0; }
	figure img { border-radius: 4px; aspect-ratio: 16 / 9; object-fit: cover; width: 100%; }
	figcaption { color: var(--muted); font-size: 0.88rem; margin-top: 6px; font-style: italic; }
	.cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 48px; }
	.card { display: block; padding: 22px; border: 1px solid var(--line); border-radius: 8px; color: var(--ink); text-decoration: none; background: var(--night-2); transition: border-color 0.2s, transform 0.2s; }
	.card:hover { border-color: var(--yellow); transform: translateY(-2px); color: var(--ink); }
	.card h3 { color: var(--yellow); margin: 0 0 0.5em; font-size: 1.15rem; }
	.card p { margin: 0; font-size: 0.95rem; color: var(--muted); }
	.keep h3 { color: var(--blue); }
	@media (max-width: 900px) {
		.two { grid-template-columns: 1fr; }
		.cards { grid-template-columns: 1fr 1fr; }
		.stills { grid-template-columns: 1fr 1fr; }
	}
	@media (max-width: 560px) { .cards { grid-template-columns: 1fr; } }
</style>
