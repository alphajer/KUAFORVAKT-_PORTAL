<script lang="ts">
	import MenuIcon from '$lib/assets/icon/menu.svg';
	import { sidebarOpen } from '$lib/stores/sidebar';

	const { title }: { title: string } = $props();
</script>

<header class="bg-white shadow-sm border-b border-gray-200">
	<div class="flex items-center px-6 py-4">
		<button
			type="button"
			onclick={() => sidebarOpen.set(true)}
			class="lg:hidden mr-3 text-gray-600 hover:text-gray-800"
			aria-label="Menüyü aç"
		>
			<img src={MenuIcon} alt="Menu" class="w-6 h-6" />
		</button>
		<h2 class="text-xl font-semibold text-gray-800">{title}</h2>
	</div>
</header>
