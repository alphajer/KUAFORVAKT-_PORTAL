<script lang="ts">
	let isYearly = $state(true);

	const plans = [
		{
			id: 'mini',
			name: 'Mini Paket',
			monthly: 999,
			yearly: 9999,
			tagline: 'Yeni başlayan salonlar için ideal başlangıç.',
			features: [
				'Akıllı Online Randevu',
				'Temel Müşteri Yönetimi',
				'SMS Bildirimleri',
				'1 Kullanıcı Hesabı',
				'Web Sitesi Entegrasyonu',
				'7/24 Temel Destek'
			]
		},
		{
			id: 'max',
			name: 'Max Paket',
			monthly: 2499,
			yearly: 25000,
			tagline: 'Büyüyen işletmeler için tam kontrol.',
			features: [
				'Akıllı Online Randevu',
				'WhatsApp & SMS Bildirimleri',
				'7/24 Öncelikli Destek',
				'Gelişmiş Finansal Analiz',
				'Sınırsız Kullanıcı Hesabı',
				'Özel Marka & Tema Tasarımı',
				'Instagram & Web Entegrasyonu',
				'Müşteri Sadakat Programı'
			]
		}
	];

	const miniDisplayPrice = $derived(isYearly ? plans[0].yearly : plans[0].monthly);
	const maxDisplayPrice = $derived(isYearly ? plans[1].yearly : plans[1].monthly);
	const miniMonthlyEquiv = $derived(Math.round(plans[0].yearly / 12));
	const maxMonthlyEquiv = $derived(Math.round(plans[1].yearly / 12));
</script>

<section id="pricing" class="relative bg-[#1A0B14] py-20 sm:py-28 overflow-x-hidden">
	<!-- Section radial glow (neon pembe) -->
	<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#E14D85]/[0.06] rounded-full blur-[140px] pointer-events-none"></div>

	<div class="relative max-w-6xl mx-auto px-4 sm:px-6">
		<!-- Section Header -->
		<div class="text-center mb-12 sm:mb-16">
			<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E14D85]/25 bg-[#E14D85]/[0.05] mb-6 shadow-[0_0_20px_rgba(225,77,133,0.08)]">
				<span class="text-xs font-medium tracking-[0.2em] text-[#E14D85] uppercase">
					Fiyatlandırma
				</span>
			</div>
			<h2 class="font-heading tracking-tight text-3xl sm:text-4xl md:text-5xl font-semibold mb-5 text-zinc-50">
				Size Uygun <span class="bg-gradient-to-r from-[#E14D85] to-[#F05A94] bg-clip-text text-transparent">Paket</span>
			</h2>
			<p class="max-w-2xl mx-auto text-base sm:text-lg text-purple-200/60">
				Salonunuza uygun paketi seçin. 14 gün boyunca ücretsiz deneyin, beğenmezseniz iptal edin.
			</p>
		</div>

		<!-- Billing Toggle (Segmented Control) -->
		<div class="flex items-center justify-center mb-12 sm:mb-16">
			<div class="relative inline-flex items-center p-1 rounded-full bg-[#2A1421]/80 border border-white/[0.06] backdrop-blur-xl">
				<!-- Sliding indicator (neon pembe kapsül) -->
				<div
					class="absolute top-1 bottom-1 rounded-full bg-[#E14D85] shadow-[0_0_15px_rgba(225,77,133,0.35)] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
					style="left: {isYearly ? '50%' : '4px'}; width: calc(50% - 4px);"
				></div>

				<button
					type="button"
					onclick={() => (isYearly = false)}
					class="relative z-10 px-5 sm:px-7 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 {!isYearly ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}"
				>
					Aylık
				</button>
				<button
					type="button"
					onclick={() => (isYearly = true)}
					class="relative z-10 px-5 sm:px-7 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 flex items-center gap-2 {isYearly ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}"
				>
					Yıllık
					{#if !isYearly}
						<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#E14D85]/15 text-[#E14D85] border border-[#E14D85]/30">
							%30 Avantaj
						</span>
					{/if}
				</button>
			</div>
		</div>

		<!-- Pricing Cards (Equal Height Grid) -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto items-stretch">
			<!-- Mini Paket -->
			<div class="group relative flex flex-col h-full border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 sm:p-10 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500">
				<div class="mb-8">
					<h3 class="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50 mb-2">
						{plans[0].name}
					</h3>
					<p class="text-purple-200/60 text-sm">{plans[0].tagline}</p>
				</div>

				<div class="mb-8">
					<div class="flex items-baseline gap-2">
						<span class="font-heading text-5xl sm:text-6xl font-semibold tracking-tight text-zinc-50">
							{miniDisplayPrice.toLocaleString('tr-TR')}
						</span>
						<span class="text-[#E14D85] font-medium text-base">TL</span>
					</div>
					<p class="text-zinc-500 text-sm mt-2">
						{isYearly ? 'yıl başına' : 'ay başına'} · KDV dahil
					</p>
					{#if isYearly}
						<p class="text-[#E14D85]/80 text-sm mt-1 font-medium">
							Aylık sadece {miniMonthlyEquiv.toLocaleString('tr-TR')} TL
						</p>
					{/if}
				</div>

				<div class="h-px bg-white/[0.06] mb-8"></div>

				<ul class="space-y-4 mb-8 flex-1">
					{#each plans[0].features as feature}
						<li class="flex items-start gap-3 text-sm text-purple-200/60">
							<svg class="w-5 h-5 text-[#E14D85] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
							</svg>
							<span>{feature}</span>
						</li>
					{/each}
				</ul>

				<a
					href="/plans/mini"
					data-sveltekit-preload-data
					class="mt-auto w-full px-6 py-3.5 rounded-xl font-semibold text-sm border border-zinc-700 text-zinc-200 hover:border-[#E14D85] hover:text-white hover:bg-[#E14D85]/[0.05] hover:shadow-[0_0_20px_rgba(225,77,133,0.15)] transition-all duration-500 cursor-pointer text-center"
				>
					Mini Paketi İncele
				</a>
			</div>

			<!-- Max Paket (Premium) -->
			<div class="group relative flex flex-col h-full border border-[#E14D85]/40 bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 sm:p-10 shadow-[0_0_50px_rgba(225,77,133,0.1)] hover:border-[#E14D85]/70 hover:shadow-[0_0_70px_rgba(225,77,133,0.2)] transition-all duration-500 overflow-visible">
				<!-- Soft pink aura behind card -->
				<div class="absolute -top-20 -right-20 w-64 h-64 bg-[#E14D85]/[0.08] rounded-full blur-[100px] pointer-events-none"></div>

				<!-- "En Popüler" Badge -->
				<div class="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
					<span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase bg-[#E14D85] border border-[#E14D85]/50 text-white shadow-[0_4px_20px_rgba(225,77,133,0.35)]">
						<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
							<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
						</svg>
						En Popüler
					</span>
				</div>

				<div class="mb-8">
					<h3 class="font-heading text-2xl sm:text-3xl font-semibold tracking-tight mb-2 bg-gradient-to-r from-[#E14D85] to-[#F05A94] bg-clip-text text-transparent">
						{plans[1].name}
					</h3>
					<p class="text-purple-200/60 text-sm">{plans[1].tagline}</p>
				</div>

				<div class="mb-8">
					<div class="flex items-baseline gap-2">
						<span class="font-heading text-5xl sm:text-6xl font-semibold tracking-tight text-zinc-50">
							{maxDisplayPrice.toLocaleString('tr-TR')}
						</span>
						<span class="text-[#E14D85] font-medium text-base">TL</span>
					</div>
					<p class="text-zinc-500 text-sm mt-2">
						{isYearly ? 'yıl başına' : 'ay başına'} · KDV dahil
					</p>
					{#if isYearly}
						<p class="text-[#E14D85]/80 text-sm mt-1 font-medium">
							Aylık sadece {maxMonthlyEquiv.toLocaleString('tr-TR')} TL
						</p>
					{/if}
				</div>

				<div class="h-px bg-[#E14D85]/15 mb-8"></div>

				<ul class="space-y-4 mb-8 flex-1">
					{#each plans[1].features as feature}
						<li class="flex items-start gap-3 text-sm text-white">
							<svg class="w-5 h-5 text-[#E14D85] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
							</svg>
							<span>{feature}</span>
						</li>
					{/each}
				</ul>

				<a
					href="/plans/max"
					data-sveltekit-preload-data
					class="mt-auto w-full px-6 py-3.5 rounded-xl font-semibold text-sm bg-[#E14D85] text-white shadow-[0_4px_20px_rgba(225,77,133,0.3)] hover:bg-[#F05A94] hover:shadow-[0_4px_30px_rgba(225,77,133,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all duration-500 cursor-pointer text-center"
				>
					Max Paketi İncele
				</a>
			</div>
		</div>
	</div>
</section>
