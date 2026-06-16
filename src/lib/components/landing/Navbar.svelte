<script lang="ts">
	import { onMount } from 'svelte';

	let isScrolled = $state(false);
	let isMobileMenuOpen = $state(false);

	const navLinks = [
		{ href: '#features', label: 'Özellikler' },
		{ href: '#pricing', label: 'Fiyatlandırma' },
		{ href: '#contact', label: 'İletişim' }
	];

	function handleScroll() {
		isScrolled = window.scrollY > 20;
	}

	function handleNavClick(e: MouseEvent, href: string) {
		e.preventDefault();
		const target = document.querySelector(href);
		if (target) {
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
		isMobileMenuOpen = false;
	}

	onMount(() => {
		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<!-- Floating Navbar -->
<nav
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out
		{isScrolled
			? 'bg-[#2A1421]/70 backdrop-blur-md border-b border-white/[0.05] py-3'
			: 'bg-transparent py-5'}"
>
	<div class="max-w-7xl mx-auto px-4 sm:px-6">
		<div class="flex items-center justify-between">
			<!-- Logo: sadece marka yazısı (büyütüldü) -->
			<a
				href="/"
				class="flex items-center gap-3 group"
				aria-label="KuaförVakti anasayfa"
			>
				<!-- Marka yazısı (ilk harf neon pembe, geri kalanı saf beyaz) -->
				<span class="font-heading text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-tight">
					<span class="text-[#E14D85]">K</span>uaförVakti
				</span>
			</a>

			<!-- Desktop Nav Links (Linear.app kalitesi) -->
			<div class="hidden md:flex items-center gap-1">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={(e) => handleNavClick(e, link.href)}
						class="group relative px-4 py-2 text-sm font-normal text-zinc-400 hover:text-white tracking-wide transition-colors duration-300"
					>
						{link.label}
						<!-- Linear.app tarzı alt çizgi animasyonu (neon pembe) -->
						<span
							class="absolute left-0 right-0 -bottom-0.5 mx-auto h-px bg-[#E14D85] opacity-0 scale-x-0 origin-center transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-x-100"
						></span>
					</a>
				{/each}
			</div>

			<!-- Desktop CTA -->
			<div class="hidden md:flex items-center gap-3">
				<a
					href="/login"
					class="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-300"
				>
					Giriş Yap
				</a>
				<a
					href="/demo"
					class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#E14D85] text-white shadow-[0_4px_20px_rgba(225,77,133,0.25)] hover:bg-[#F05A94] hover:shadow-[0_4px_25px_rgba(225,77,133,0.4)] hover:-translate-y-0.5 transition-all duration-300"
				>
					Demo İste
				</a>
			</div>

			<!-- Mobile Hamburger -->
			<button
				type="button"
				onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)}
				class="md:hidden p-2 text-zinc-300 hover:text-[#E14D85] transition-colors"
				aria-label="Menüyü aç/kapat"
				aria-expanded={isMobileMenuOpen}
			>
				{#if isMobileMenuOpen}
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
					</svg>
				{:else}
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
					</svg>
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Menu Drawer -->
	<div
		class="md:hidden overflow-hidden transition-all duration-500 ease-out
			{isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}"
	>
		<div class="bg-[#2A1421]/95 backdrop-blur-xl border-t border-white/[0.05]">
			<div class="max-w-7xl mx-auto px-6 py-6 space-y-1">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={(e) => handleNavClick(e, link.href)}
						class="block px-4 py-3 text-base font-medium text-zinc-300 hover:text-[#E14D85] hover:bg-white/[0.02] rounded-lg transition-colors duration-300"
					>
						{link.label}
					</a>
				{/each}
				<div class="pt-4 mt-4 border-t border-white/[0.05] space-y-2">
					<a
						href="/login"
						class="block w-full px-4 py-3 text-center text-base font-medium text-zinc-300 border border-zinc-800 rounded-lg hover:border-zinc-700 hover:text-white transition-colors"
					>
						Giriş Yap
					</a>
					<a
						href="/demo"
						class="block w-full px-4 py-3 text-center text-base font-semibold bg-[#E14D85] text-white rounded-lg hover:bg-[#F05A94] transition-colors"
					>
						Demo İste
					</a>
				</div>
			</div>
		</div>
	</div>
</nav>
