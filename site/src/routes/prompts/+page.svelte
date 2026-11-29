<script>
	import who from '../../../../prompts-klavdiia.md?raw';
	import seedance from '../../../../prompts-seedance.md?raw';
	import { md } from '#lib/md.js';
	import Doc from '#lib/Doc.svelte';
	const html = `<div id="klavdiia">${md(who)}</div><hr><div id="seedance">${md(seedance)}</div>`;
</script>

<Doc {html} title="Klavdiia's prompts" description="The words that describe Klavdiia, the rules that kept her consistent, and three of STARSHIELD's Seedance prompts." />
