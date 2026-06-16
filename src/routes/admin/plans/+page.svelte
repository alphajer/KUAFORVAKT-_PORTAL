<script lang="ts">
	import { onMount } from 'svelte';
	import DesktopPlansPage from './DesktopPlansPage.svelte';
	import MobilePlansPage from './MobilePlansPage.svelte';

	let { data } = $props();

	let isMobile = $state(true);

	onMount(() => {
		isMobile = window.innerWidth < 1024;

		const handleResize = () => {
			isMobile = window.innerWidth < 1024;
		};

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	});
</script>

{#if isMobile}
	<MobilePlansPage {data} />
{:else}
	<DesktopPlansPage {data} />
{/if}
