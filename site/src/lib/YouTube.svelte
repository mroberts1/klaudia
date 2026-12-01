<script>
	// A light YouTube player: the poster and a play button, and the real player only after a click.
	// The subtitles are drawn here, in the site's yellow, from the Ukrainian SRT; YouTube's own caption
	// module is unloaded so its captions (automatic English included) never show on this page.
	import { onDestroy } from 'svelte';
	import srt from './starshield-uk.srt?raw';

	let { id, title, poster } = $props();
	let playing = $state(false);
	let line = $state('');
	let expanded = $state(false);
	let isFull = $state(false);
	let box, host, timer;

	const stamp = (h, m, s, ms) => +h * 3600 + +m * 60 + +s + +ms / 1000;
	const cues = srt
		.replace(/\r/g, '')
		.trim()
		.split(/\n\s*\n/)
		.map((block) => {
			const rows = block.split('\n');
			const i = rows.findIndex((r) => r.includes('-->'));
			const m = rows[i]?.match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/);
			return m && { a: stamp(m[1], m[2], m[3], m[4]), b: stamp(m[5], m[6], m[7], m[8]), text: rows.slice(i + 1).join('\n') };
		})
		.filter(Boolean);

	function loadApi() {
		if (window.YT?.Player) return Promise.resolve(window.YT);
		return new Promise((resolve) => {
			const before = window.onYouTubeIframeAPIReady;
			window.onYouTubeIframeAPIReady = () => {
				before?.();
				resolve(window.YT);
			};
			if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
				const s = document.createElement('script');
				s.src = 'https://www.youtube.com/iframe_api';
				document.head.append(s);
			}
		});
	}

	function noCaptions(p) {
		try {
			p.unloadModule('captions');
			p.unloadModule('cc');
		} catch {}
	}

	async function play() {
		playing = true;
		const YT = await loadApi();
		new YT.Player(host, {
			host: 'https://www.youtube-nocookie.com',
			videoId: id,
			width: '100%',
			height: '100%',
			// fs=0: full screen goes through our button, so the subtitles come along (YouTube's own full
			// screen, and the iPhone's native one, would leave them behind)
			playerVars: { autoplay: 1, rel: 0, playsinline: 1, cc_load_policy: 0, iv_load_policy: 3, fs: 0 },
			events: {
				onReady: (e) => {
					noCaptions(e.target);
					e.target.playVideo();
					timer = setInterval(() => {
						const t = e.target.getCurrentTime?.() ?? 0;
						line = cues.find((c) => t >= c.a && t < c.b)?.text ?? '';
					}, 100);
				},
				onApiChange: (e) => noCaptions(e.target),
				onStateChange: (e) => noCaptions(e.target)
			}
		});
	}

	// Real full screen where the browser allows it for a page element (desktop, Android, iPad);
	// on an iPhone, where only a bare video may go full screen, the player fills the window instead.
	const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement;
	function expand(on) {
		expanded = on;
		document.documentElement.style.overflow = on ? 'hidden' : '';
	}
	async function fullScreen() {
		if (expanded) return expand(false);
		if (fsElement()) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
		const request = box.requestFullscreen || box.webkitRequestFullscreen;
		if (request && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
			try {
				await request.call(box);
				screen.orientation?.lock?.('landscape').catch(() => {});
				return;
			} catch {}
		}
		expand(true);
	}
	function onFsChange() {
		isFull = fsElement() === box;
		if (!isFull) screen.orientation?.unlock?.();
	}
	const onKey = (e) => e.key === 'Escape' && expanded && expand(false);

	onDestroy(() => {
		clearInterval(timer);
		if (expanded) expand(false);
	});
</script>

<svelte:document onfullscreenchange={onFsChange} onwebkitfullscreenchange={onFsChange} onkeydown={onKey} />

<div class="player" class:expanded bind:this={box}>
	{#if playing}
		<div class="stage">
			<div class="frame"><div bind:this={host}></div></div>
			<div class="subs" lang="uk" aria-hidden="true">{#if line}<span>{line}</span>{/if}</div>
			<button class="full" onclick={fullScreen} aria-label={expanded || isFull ? 'Exit full screen' : 'Full screen'}>
				{#if expanded || isFull}
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
				{:else}
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
				{/if}
			</button>
		</div>
	{:else}
		<button class="poster" onclick={play} aria-label="Play {title}">
			<img src={poster} alt="" />
			<span class="play" aria-hidden="true">
				<svg viewBox="0 0 68 48"><path d="M66.5 7.7A8.5 8.5 0 0 0 60.5 1.7C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4A8.5 8.5 0 0 0 1.5 7.7C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6c5.3 1.4 26.5 1.4 26.5 1.4s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#FBD246"/><path d="M27 34.3 45 24 27 13.7z" fill="#0a1222"/></svg>
			</span>
		</button>
	{/if}
</div>

<style>
	.player { position: relative; aspect-ratio: 16 / 9; background: #000; border-radius: 6px; overflow: hidden; box-shadow: 0 20px 60px rgb(0 0 0 / 0.5); container-type: inline-size; }
	.player:fullscreen { border-radius: 0; aspect-ratio: auto; width: 100vw; height: 100vh; container-type: size; }
	.player:-webkit-full-screen { border-radius: 0; aspect-ratio: auto; width: 100vw; height: 100vh; container-type: size; }
	.player.expanded { position: fixed; inset: 0; z-index: 1000; border-radius: 0; aspect-ratio: auto; width: 100vw; height: 100vh; height: 100dvh; container-type: size; box-shadow: none; }
	/* the video area: the whole box normally, the largest 16:9 rectangle in full screen, so the subtitles sit on the picture */
	.stage { position: absolute; inset: 0; margin: auto; width: 100%; height: 100%; container-type: inline-size; }
	.player:fullscreen .stage, .player.expanded .stage { width: min(100cqw, 100cqh * 16 / 9); height: min(100cqh, 100cqw * 9 / 16); }
	.player:-webkit-full-screen .stage { width: min(100cqw, 100cqh * 16 / 9); height: min(100cqh, 100cqw * 9 / 16); }
	.frame, .frame :global(iframe), .poster, img { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
	.poster { padding: 0; cursor: pointer; background: none; }
	img { object-fit: cover; transition: filter 0.3s; }
	.poster:hover img { filter: brightness(1.08); }
	.play { position: absolute; left: 50%; top: 50%; width: 88px; transform: translate(-50%, -50%); transition: transform 0.2s; }
	.poster:hover .play { transform: translate(-50%, -50%) scale(1.08); }
	.subs { position: absolute; left: 8%; right: 8%; bottom: 14%; text-align: center; pointer-events: none; }
	.subs span { color: var(--yellow); font-weight: 500; font-size: clamp(11px, 1.5cqw, 30px); line-height: 1.3; letter-spacing: 0.01em; white-space: pre-line; text-shadow: 0 0 6px rgb(0 0 0 / 0.85), 0 1px 2px rgb(0 0 0 / 0.9); }
	/* full screen: a few px bigger (#565): 14 px on a phone instead of 11, 32 px on a 1920 screen instead of 29 */
	.player:fullscreen .subs span, .player.expanded .subs span { font-size: clamp(14px, 1.7cqw, 32px); }
	.player:-webkit-full-screen .subs span { font-size: clamp(14px, 1.7cqw, 32px); }
	.full { position: absolute; right: 12px; bottom: calc(22% + 8px); width: 34px; height: 34px; padding: 7px; border: 0; border-radius: 4px; background: rgb(10 18 34 / 0.55); color: var(--yellow); cursor: pointer; opacity: 0; transition: opacity 0.2s; }
	.full svg { width: 100%; height: 100%; display: block; }
	.player:hover .full, .full:focus-visible { opacity: 1; }
	@media (hover: none) { .full { opacity: 0.8; } }
	.expanded .full { opacity: 0.8; }
	@container (max-width: 560px) { .full { bottom: 42%; } }
</style>
