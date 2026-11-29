<script>
	// One of the repo's markdown files as a page.
	let { html, title, description } = $props();
</script>

<svelte:head>
	<title>{title} · КЛАВДІЯ</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="{title} · КЛАВДІЯ" />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://klavdiia.pages.dev/poster.jpg" />
</svelte:head>

<article class="wrap prose doc">{@html html}</article>

<style>
	.doc { padding-top: 64px; padding-bottom: 96px; }
</style>
