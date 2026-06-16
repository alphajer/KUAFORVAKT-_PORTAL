<script lang="ts">
	import { onMount } from 'svelte';
	import DesktopCustomersPage from './DesktopCustomersPage.svelte';
	import MobileCustomersPage from './MobileCustomersPage.svelte';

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
	<MobileCustomersPage {data} />
{:else}
	<DesktopCustomersPage {data} />
{/if}
