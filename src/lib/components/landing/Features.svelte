<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';

	let selectedFeature = $state<typeof features[0] | null>(null);

	const features = [
		{
			id: 'calendar',
			icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
			title: 'Akıllı Takvim',
			short: 'Müşterileriniz istediği an randevu alabilsin. 7/24 açık.',
			detail:
				'Çakışmaları önleyen yapay zeka destekli akıllı algoritma, kuaför bazlı çalışma saatleri özelleştirme ve mola zamanı bloklama yönetimi. Müşterileriniz gerçek zamanlı uygunluk durumunu görür, çift randevu gibi sorunlar otomatik olarak engellenir.',
			bullets: [
				'Yapay zeka destekli çakışma önleme',
				'Kuaför bazlı çalışma saati tanımlama',
				'Mola ve öğle arası bloklama sistemi',
				'Google Calendar & Apple Calendar senkronizasyonu',
				'Müşteri tarafında 7/24 canlı uygunluk görüntüleme'
			]
		},
		{
			id: 'reminder',
			icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
			title: 'Otomatik Hatırlatma',
			short: 'Randevudan önce otomatik bildirim. Müşterinizi kaçırmayın.',
			detail:
				'WhatsApp ve SMS üzerinden randevuya 2 saat ve 24 saat kala otomatik şablonlu hatırlatmalar. Geç kalan müşterileri minimize edin, gelir kaybınızı düşürün. Tüm mesajlar özelleştirilebilir şablonlarla gönderilir.',
			bullets: [
				'WhatsApp Business API entegrasyonu',
				'SMS gateway üzerinden toplu hatırlatma',
				'24 saat ve 2 saat öncesi otomatik bildirim',
				'Özelleştirilebilir mesaj şablonları',
				'Müşteri yanıtlarına göre akıllı takip'
			]
		},
		{
			id: 'reports',
			icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
			title: 'Detaylı Raporlar',
			short: 'Gelir, müşteri, hizmet analizleri tek panelde.',
			detail:
				'Günlük, haftalık ve aylık ciro analizleri. En çok tercih edilen personeller ve en popüler hizmetlerin grafiksel dökümü. Tüm veriler tek bir profesyonel panelde toplanır, kararlarınızı veriye dayandırın.',
			bullets: [
				'Günlük, haftalık, aylık ciro analizleri',
				'En popüler hizmetler ve personeller',
				'Müşteri segmentasyonu ve sadakat skorları',
				'PDF/Excel formatında rapor dışa aktarma',
				'Gerçek zamanlı dashboard ve KPI takibi'
			]
		},
		{
			id: 'mobile',
			icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
			title: 'Mobil Uygulama',
			short: 'Çok Yakında.',
			detail:
				'Hem salon sahipleri için yönetim paneli hem de müşteriler için tek tıkla randevu alma deneyimi sunan iOS ve Android native uygulamalarımız çok yakında yayında! Native performans, offline çalışma ve push notification özellikleriyle geliyor.',
			bullets: [
				'iOS ve Android native uygulamalar',
				'Salon sahipleri için yönetim paneli',
				'Müşteriler için tek tıkla randevu',
				'Push notification desteği',
				'Offline çalışma ve veri senkronizasyonu'
			]
		},
		{
			id: 'salon',
			icon: 'M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z',
			title: 'Salon & Güzellik Merkezi',
			short: 'Tüm salonlar ve güzellik merkezleri için özel tasarlandı.',
			detail:
				'Koltuk/Tezgah yönetimi, erkek berberleri, kadın kuaförleri ve güzellik merkezlerinin dinamik ihtiyaçlarına tam uyumlu altyapı. Sektöre özel terminoloji, hizmet tipleri ve operasyonel akışlar.',
			bullets: [
				'Koltuk/Tezgah bazlı kapasite yönetimi',
				'Erkek berberi ve kadın kuaförü için ayrı profiller',
				'Güzellik merkezi uyumluluğu (cilt bakımı, manikür vb.)',
				'Sektörel hizmet tipi tanımlamaları',
				'Dinamik fiyatlandırma ve paket yönetimi'
			]
		},
		{
			id: 'integration',
			icon: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
			title: 'Kolay Entegrasyon',
			short: "Mevcut sitenize veya Instagram'a kolayca bağlayın.",
			detail:
				'Instagram "Şimdi Rezervasyon Yap" buton entegrasyonu, WhatsApp profil linki ve web sitenize gömülebilir (embed) randevu widget\'ı. Mevcut dijital varlığınızı bozmadan dakikalar içinde entegre olun.',
			bullets: [
				'Instagram "Şimdi Rezervasyon Yap" butonu',
				'WhatsApp Business profil linki',
				'Web sitenize embed edilebilir widget',
				'Google My Business entegrasyonu',
				'Tek satır JavaScript kodu ile kurulum'
			]
		}
	];

	function openFeature(feature: typeof features[0]) {
		selectedFeature = feature;
	}

	function closeFeature() {
		selectedFeature = null;
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			closeFeature();
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') closeFeature();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<section id="features" class="relative bg-[#1A0B14] py-20 sm:py-28 overflow-x-hidden">
	<!-- Section radial glow (neon pembe) -->
	<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#E14D85]/[0.05] rounded-full blur-[140px] pointer-events-none"></div>

	<div class="relative max-w-7xl mx-auto px-4 sm:px-6">
		<!-- Section Header -->
		<div class="text-center mb-16 sm:mb-20">
			<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E14D85]/25 bg-[#E14D85]/[0.05] mb-6 shadow-[0_0_20px_rgba(225,77,133,0.08)]">
				<span class="text-xs font-medium tracking-[0.2em] text-[#E14D85] uppercase">
					Özellikler
				</span>
			</div>
			<h2 class="font-heading tracking-tight text-3xl sm:text-4xl md:text-5xl font-semibold mb-5 text-zinc-50">
				Her Şey <span class="bg-gradient-to-r from-[#E14D85] to-[#F05A94] bg-clip-text text-transparent">Tek Yerde</span>
			</h2>
			<p class="max-w-2xl mx-auto text-base sm:text-lg text-purple-200/60">
				Salonunuzu yönetmenin en modern, en zarif yolu.
			</p>
		</div>

		<!-- Bento Grid -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			<!-- 1. Akıllı Takvim (md:col-span-2) -->
			<button
				type="button"
				onclick={() => openFeature(features[0])}
				class="group relative md:col-span-2 border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500 overflow-hidden text-left cursor-pointer"
			>
				<div class="absolute top-0 right-0 w-64 h-64 bg-[#E14D85]/[0.04] rounded-full blur-[80px] pointer-events-none"></div>
				<div class="relative flex flex-col md:flex-row items-start gap-8">
					<div class="flex-1">
						<div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E14D85]/10 border border-[#E14D85]/25 mb-6">
							<svg class="w-6 h-6 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={features[0].icon}/>
							</svg>
						</div>
						<h3 class="font-heading text-2xl sm:text-3xl font-semibold mb-3 tracking-tight text-zinc-50">
							{features[0].title}
						</h3>
						<p class="text-purple-200/60 leading-relaxed max-w-md">
							{features[0].short}
						</p>
						<span class="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-[#E14D85] group-hover:text-[#F05A94] transition-colors">
							Detayları gör
							<svg class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
							</svg>
						</span>
					</div>
				</div>
			</button>

			<!-- 2. Otomatik Hatırlatma (md:col-span-1) -->
			<button
				type="button"
				onclick={() => openFeature(features[1])}
				class="group relative md:col-span-1 border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500 overflow-hidden text-left cursor-pointer"
			>
				<div class="absolute top-0 right-0 w-48 h-48 bg-[#E14D85]/[0.05] rounded-full blur-[80px] pointer-events-none"></div>
				<div class="relative">
					<div class="relative inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E14D85]/10 border border-[#E14D85]/25 mb-6">
						<div class="absolute inset-0 bg-[#E14D85]/25 blur-md rounded-xl"></div>
						<svg class="relative w-6 h-6 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={features[1].icon}/>
						</svg>
					</div>
					<h3 class="font-heading text-xl sm:text-2xl font-semibold mb-3 tracking-tight text-zinc-50">
						{features[1].title}
					</h3>
					<p class="text-purple-200/60 leading-relaxed text-sm">
						{features[1].short}
					</p>
				</div>
			</button>

			<!-- 3. Detaylı Raporlar (md:col-span-1) -->
			<button
				type="button"
				onclick={() => openFeature(features[2])}
				class="group relative md:col-span-1 border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500 overflow-hidden text-left cursor-pointer"
			>
				<div class="absolute bottom-0 left-0 w-48 h-48 bg-[#E14D85]/[0.05] rounded-full blur-[80px] pointer-events-none"></div>
				<div class="relative">
					<div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E14D85]/10 border border-[#E14D85]/25 mb-6">
						<svg class="w-6 h-6 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={features[2].icon}/>
						</svg>
					</div>
					<h3 class="font-heading text-xl sm:text-2xl font-semibold mb-3 tracking-tight text-zinc-50">
						{features[2].title}
					</h3>
					<p class="text-purple-200/60 leading-relaxed text-sm mb-5">
						{features[2].short}
					</p>
					<div class="flex items-end gap-1.5 h-12">
						<div class="flex-1 bg-zinc-800/60 rounded-t" style="height: 30%"></div>
						<div class="flex-1 bg-zinc-800/60 rounded-t" style="height: 55%"></div>
						<div class="flex-1 bg-gradient-to-t from-[#E14D85]/40 to-[#E14D85] rounded-t shadow-[0_0_15px_rgba(225,77,133,0.4)]" style="height: 100%"></div>
					</div>
				</div>
			</button>

			<!-- 4. Mobil Uygulama (md:col-span-2) -->
			<button
				type="button"
				onclick={() => openFeature(features[3])}
				class="group relative md:col-span-2 border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500 overflow-hidden text-left cursor-pointer"
			>
				<div class="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#E14D85]/[0.05] rounded-full blur-[100px] pointer-events-none"></div>
				<div class="relative flex flex-col md:flex-row items-start gap-8">
					<div class="flex-1">
						<div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E14D85]/10 border border-[#E14D85]/25 mb-6">
							<svg class="w-6 h-6 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={features[3].icon}/>
							</svg>
						</div>
						<h3 class="font-heading text-2xl sm:text-3xl font-semibold mb-3 tracking-tight text-zinc-50">
							{features[3].title}
						</h3>
						<p class="text-purple-200/60 leading-relaxed mb-4 max-w-md">
							{features[3].short}
						</p>
						<span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-[#E14D85] bg-[#E14D85]/10 border border-[#E14D85]/30">
							<span class="w-1.5 h-1.5 rounded-full bg-[#E14D85] animate-pulse shadow-[0_0_8px_rgba(225,77,133,0.6)]"></span>
							Çok Yakında
						</span>
					</div>
				</div>
			</button>

			<!-- 5. Salon & Güzellik Merkezi (md:col-span-1) -->
			<button
				type="button"
				onclick={() => openFeature(features[4])}
				class="group relative md:col-span-1 border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500 overflow-hidden text-left cursor-pointer"
			>
				<div class="absolute -top-10 -right-10 w-48 h-48 bg-[#E14D85]/[0.05] rounded-full blur-[80px] pointer-events-none"></div>
				<div class="relative">
					<div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E14D85]/10 border border-[#E14D85]/25 mb-6">
						<svg class="w-6 h-6 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={features[4].icon}/>
						</svg>
					</div>
					<h3 class="font-heading text-xl sm:text-2xl font-semibold mb-3 tracking-tight text-zinc-50">
						{features[4].title}
					</h3>
					<p class="text-purple-200/60 leading-relaxed text-sm">
						{features[4].short}
					</p>
				</div>
			</button>

			<!-- 6. Kolay Entegrasyon (md:col-span-1) -->
			<button
				type="button"
				onclick={() => openFeature(features[5])}
				class="group relative md:col-span-1 border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500 overflow-hidden text-left cursor-pointer"
			>
				<div class="absolute bottom-0 right-0 w-48 h-48 bg-[#E14D85]/[0.05] rounded-full blur-[80px] pointer-events-none"></div>
				<div class="relative">
					<div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E14D85]/10 border border-[#E14D85]/25 mb-6">
						<svg class="w-6 h-6 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={features[5].icon}/>
						</svg>
					</div>
					<h3 class="font-heading text-xl sm:text-2xl font-semibold mb-3 tracking-tight text-zinc-50">
						{features[5].title}
					</h3>
					<p class="text-purple-200/60 leading-relaxed text-sm">
						{features[5].short}
					</p>
				</div>
			</button>
		</div>
	</div>
</section>

<!-- Feature Detail Modal -->
{#if selectedFeature}
	<div
		class="fixed inset-0 z-[100] flex items-stretch sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xl"
		onclick={handleBackdropClick}
		onkeydown={handleKeydown}
		role="dialog"
		aria-modal="true"
		aria-labelledby="feature-modal-title"
		transition:fade={{ duration: 300 }}
	>
		<div
			class="relative w-full sm:max-w-xl bg-[#2A1421]/85 backdrop-blur-2xl border border-white/[0.06] rounded-none sm:rounded-2xl p-6 sm:p-8 shadow-[0_30px_120px_rgba(0,0,0,0.6),0_0_50px_rgba(225,77,133,0.1)] text-white overflow-hidden flex flex-col max-h-[100dvh] sm:max-h-[90vh] my-0 sm:my-auto"
			transition:fly={{ y: 30, duration: 500, easing: cubicOut }}
			onclick={(e) => e.stopPropagation()}
			onkeydown={(e) => e.key === 'Escape' && closeFeature()}
		>
			<!-- Soft pink ambient glow inside modal -->
			<div class="absolute -top-20 -right-20 w-60 h-60 bg-[#E14D85]/[0.08] rounded-full blur-[100px] pointer-events-none"></div>
			<div class="absolute -bottom-20 -left-20 w-60 h-60 bg-[#E14D85]/[0.06] rounded-full blur-[100px] pointer-events-none"></div>

			<!-- Close button -->
			<button
				type="button"
				onclick={closeFeature}
				class="absolute top-4 right-4 z-20 w-9 h-9 inline-flex items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.06] text-zinc-400 hover:text-white hover:bg-[#E14D85]/20 hover:border-[#E14D85]/40 transition-all duration-300 cursor-pointer"
				aria-label="Kapat"
			>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
				</svg>
			</button>

			<!-- Content area — flex-col, shrinks to fit, no scrollbar -->
			<div class="relative z-10 flex flex-col min-h-0 flex-1 gap-0">
				<!-- Icon -->
				<div class="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#E14D85]/10 border border-[#E14D85]/30 mb-6 shadow-[0_0_20px_rgba(225,77,133,0.15)] flex-shrink-0">
					<svg class="w-7 h-7 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={selectedFeature.icon}/>
					</svg>
				</div>

				<!-- Title -->
				<h3
					id="feature-modal-title"
					class="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-4 pr-8 flex-shrink-0"
				>
					{selectedFeature.title}
				</h3>

				<!-- Detail description -->
				<p class="text-purple-200/60 leading-relaxed mb-6 flex-shrink-0">
					{selectedFeature.detail}
				</p>

				<!-- Bullets -->
				<ul class="space-y-3 flex-shrink-0">
					{#each selectedFeature.bullets as bullet}
						<li class="flex items-start gap-3 text-sm text-zinc-200">
							<svg class="w-5 h-5 text-[#E14D85] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
							</svg>
							<span>{bullet}</span>
						</li>
					{/each}
				</ul>
			</div>

			<!-- CTA — always at bottom, never moves -->
			<button
				type="button"
				onclick={closeFeature}
				class="relative w-full px-6 py-3.5 rounded-xl font-semibold text-sm bg-[#E14D85] text-white shadow-[0_4px_20px_rgba(225,77,133,0.3)] hover:bg-[#F05A94] hover:shadow-[0_4px_30px_rgba(225,77,133,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all duration-500 cursor-pointer flex-shrink-0 mt-6"
			>
				Anladım, Kapat
			</button>
		</div>
	</div>
{/if}
