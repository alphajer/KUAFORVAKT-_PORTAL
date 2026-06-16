<script lang="ts">
	import { onMount } from 'svelte';
	import DesktopTicketsPage from './DesktopTicketsPage.svelte';
	import MobileTicketsPage from './MobileTicketsPage.svelte';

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
	<MobileTicketsPage {data} />
{:else}
	<DesktopTicketsPage {data} />
{/if}
