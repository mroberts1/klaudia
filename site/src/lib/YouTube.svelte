<script>
	// A light YouTube player: the poster and a play button, and the real player only after a click.
	// The Ukrainian subtitles are burned into the video itself; Chinese is a YouTube track (CC).
	let { id, title, poster } = $props();
	let playing = $state(false);
</script>

<div class="player">
	{#if playing}
		<iframe
			src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0&playsinline=1"
			{title}
			allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
			allowfullscreen
		></iframe>
	{:else}
		<button onclick={() => (playing = true)} aria-label="Play {title}">
			<img src={poster} alt="" />
			<span class="play" aria-hidden="true">
				<svg viewBox="0 0 68 48"><path d="M66.5 7.7A8.5 8.5 0 0 0 60.5 1.7C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4A8.5 8.5 0 0 0 1.5 7.7C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6c5.3 1.4 26.5 1.4 26.5 1.4s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#FBD246"/><path d="M27 34.3 45 24 27 13.7z" fill="#0a1222"/></svg>
			</span>
		</button>
	{/if}
</div>

<style>
	.player { position: relative; aspect-ratio: 16 / 9; background: #000; border-radius: 6px; overflow: hidden; box-shadow: 0 20px 60px rgb(0 0 0 / 0.5); }
	iframe, button, img { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
	button { padding: 0; cursor: pointer; background: none; }
	img { object-fit: cover; transition: filter 0.3s; }
	button:hover img { filter: brightness(1.08); }
	.play { position: absolute; left: 50%; top: 50%; width: 88px; transform: translate(-50%, -50%); transition: transform 0.2s; }
	button:hover .play { transform: translate(-50%, -50%) scale(1.08); }
</style>
