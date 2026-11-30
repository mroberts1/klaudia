<script>
	import who from '../../../../prompts-klaudia.md?raw';
	import seedance from '../../../../prompts-seedance.md?raw';
	import { md } from '#lib/md.js';
	import Doc from '#lib/Doc.svelte';
	const html = `<div id="klaudia">${md(who)}</div><hr><div id="seedance">${md(seedance)}</div>`;
</script>

<Doc {html} title="Klaudia's prompts" description="The words that describe Klaudia, the rules that kept her consistent, and three of STARSHIELD's Seedance prompts." />
