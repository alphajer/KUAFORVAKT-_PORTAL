<script lang="ts">
	import { onMount } from 'svelte';
	import DesktopAdminPage from './DesktopAdminPage.svelte';
	import MobileAdminPage from './MobileAdminPage.svelte';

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
	<MobileAdminPage {data} />
{:else}
	<DesktopAdminPage {data} />
{/if}
