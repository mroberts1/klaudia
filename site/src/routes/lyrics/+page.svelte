<script>
	import text from '../../../../lyrics.md?raw';
	import { md } from '#lib/md.js';
	import Doc from '#lib/Doc.svelte';
</script>

<Doc html={md(text)} title="STARSHIELD: the lyric" description="The lyric of STARSHIELD, Klavdiia's first song." />
