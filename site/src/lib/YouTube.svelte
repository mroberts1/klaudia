<script>
	// A light YouTube player: the poster and a play button, and the real player only after a click.
	// The Ukrainian subtitles are burned into the video itself, so the player starts with YouTube's captions
	// off (otherwise YouTube may switch on its automatic English under them). The CC button still works:
	// a viewer can pick the Chinese track there.
	let { id, title, poster } = $props();
	let playing = $state(false);
	let host;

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

	async function play() {
		playing = true;
		const YT = await loadApi();
		let started = false;
		const captionsOff = (p) => {
			try {
				p.unloadModule('captions');
				p.unloadModule('cc');
			} catch {}
		};
		new YT.Player(host, {
			host: 'https://www.youtube-nocookie.com',
			videoId: id,
			width: '100%',
			height: '100%',
			playerVars: { autoplay: 1, rel: 0, playsinline: 1, cc_load_policy: 0 },
			events: {
				onReady: (e) => {
					captionsOff(e.target);
					e.target.playVideo();
				},
				// once, when playback first starts; after that the viewer's own CC choice stands
				onStateChange: (e) => {
					if (e.data === 1 && !started) {
						started = true;
						captionsOff(e.target);
					}
				}
			}
		});
	}
</script>

<div class="player">
	{#if playing}
		<div class="frame"><div bind:this={host}></div></div>
	{:else}
		<button onclick={play} aria-label="Play {title}">
			<img src={poster} alt="" />
			<span class="play" aria-hidden="true">
				<svg viewBox="0 0 68 48"><path d="M66.5 7.7A8.5 8.5 0 0 0 60.5 1.7C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4A8.5 8.5 0 0 0 1.5 7.7C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6c5.3 1.4 26.5 1.4 26.5 1.4s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#FBD246"/><path d="M27 34.3 45 24 27 13.7z" fill="#0a1222"/></svg>
			</span>
		</button>
	{/if}
</div>

<style>
	.player { position: relative; aspect-ratio: 16 / 9; background: #000; border-radius: 6px; overflow: hidden; box-shadow: 0 20px 60px rgb(0 0 0 / 0.5); }
	.frame, .frame :global(iframe), button, img { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
	button { padding: 0; cursor: pointer; background: none; }
	img { object-fit: cover; transition: filter 0.3s; }
	button:hover img { filter: brightness(1.08); }
	.play { position: absolute; left: 50%; top: 50%; width: 88px; transform: translate(-50%, -50%); transition: transform 0.2s; }
	button:hover .play { transform: translate(-50%, -50%) scale(1.08); }
</style>
