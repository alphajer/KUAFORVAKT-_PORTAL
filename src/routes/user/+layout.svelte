<script lang="ts">
	import DesktopSidebar from '$lib/components/DesktopSidebar.svelte';
	import MobileSidebar from '$lib/components/MobileSidebar.svelte';
	import { sidebarOpen } from '$lib/stores/sidebar';

	let { children } = $props();
</script>

<div class="flex min-h-screen bg-gray-100">
	<DesktopSidebar role="customer" />
	<MobileSidebar
		role="customer"
		mobileOpen={$sidebarOpen}
		onClose={() => sidebarOpen.set(false)}
	/>
	<main class="flex-1">
		{@render children()}
	</main>
</div>
