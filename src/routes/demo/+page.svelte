<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import Navbar from '$lib/components/landing/Navbar.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';
	import { fadeIn } from '$lib/actions/fadeIn';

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

	let isYearly = $state(true);

	onMount(() => {
		window.scrollTo(0, 0);
	});

	function goBack() {
		history.length > 1 ? history.back() : goto('/');
	}

	function focusContact() {
		const el = document.getElementById('demo-contact');
		if (el) {
			el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	function formatPrice(amount: number) {
		return amount.toLocaleString('tr-TR');
	}
</script>

<svelte:head>
	<title>Demo İste - KuaförVakti</title>
	<meta name="description" content="KuaförVakti demo talep edin. Mini veya Max paketi seçin, 14 gün ücretsiz deneyin." />
</svelte:head>

<div class="relative w-full overflow-x-hidden bg-[#1A0B14] min-h-screen">
	<Navbar />

	<main>
		<!-- ============== HEADER ============== -->
		<section class="relative bg-[#1A0B14] pt-32 pb-12 sm:pt-36 sm:pb-16 overflow-x-hidden" use:fadeIn={{ duration: 600 }}>
			<!-- Decorative glow (neon pembe) -->
			<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#E14D85]/[0.06] rounded-full blur-[120px] pointer-events-none"></div>

			<div class="relative max-w-6xl mx-auto px-4 sm:px-6">
				<!-- Back button -->
				<button
					type="button"
					onclick={goBack}
					class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-[#E14D85] transition-colors duration-300 mb-8 cursor-pointer"
				>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
					</svg>
					Anasayfaya Dön
				</button>

				<div class="text-center">
					<!-- Small label -->
					<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E14D85]/25 bg-[#E14D85]/[0.05] mb-6 shadow-[0_0_20px_rgba(225,77,133,0.08)]">
						<span class="w-1.5 h-1.5 rounded-full bg-[#E14D85] animate-pulse shadow-[0_0_8px_rgba(225,77,133,0.6)]"></span>
						<span class="text-xs font-medium tracking-[0.25em] text-[#E14D85] uppercase">
							KuaförVakti Demo Talebi
						</span>
					</div>

					<!-- Main heading -->
					<h1 class="font-heading tracking-tight text-4xl sm:text-5xl md:text-6xl font-semibold mb-5 text-zinc-50">
						Salonunuzu <span class="bg-gradient-to-r from-[#E14D85] to-[#F05A94] bg-clip-text text-transparent">Dijital Çağa</span> Taşıyın
					</h1>

					<!-- Description -->
					<p class="max-w-2xl mx-auto text-base sm:text-lg text-purple-200/60 leading-relaxed">
						Sistemi test etmek ve işletmenize en uygun paketi seçmek için aşağıdaki adımlardan devam edin.
					</p>
				</div>
			</div>
		</section>

		<!-- ============== PRICING CARDS ============== -->
		<section class="relative bg-[#1A0B14] py-12 sm:py-16 overflow-x-hidden" use:fadeIn={{ delay: 100, duration: 700 }}>
			<div class="relative max-w-5xl mx-auto px-4 sm:px-6">
				<!-- Section title -->
				<div class="text-center mb-10">
					<p class="font-heading text-sm font-semibold tracking-[0.2em] uppercase text-zinc-400">
						Paket Seçenekleri
					</p>
				</div>

				<!-- Pricing Cards (Equal Height Grid) -->
				<div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
					<!-- Mini Paket -->
					<div class="group relative flex flex-col h-full border border-white/[0.05] bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 sm:p-10 hover:border-[#E14D85]/30 hover:shadow-[0_0_30px_rgba(225,77,133,0.08)] transition-all duration-500">
						<div class="mb-6">
							<h3 class="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50 mb-2">
								{plans[0].name}
							</h3>
							<p class="text-purple-200/60 text-sm">{plans[0].tagline}</p>
						</div>

						<div class="mb-6">
							<div class="flex items-baseline gap-2">
								<span class="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-50">
									{formatPrice(isYearly ? plans[0].yearly : plans[0].monthly)}
								</span>
								<span class="text-[#E14D85] font-medium text-sm">TL</span>
							</div>
							<p class="text-zinc-500 text-xs mt-1">
								{isYearly ? 'yıl başına' : 'ay başına'} · KDV dahil
							</p>
						</div>

						<div class="h-px bg-white/[0.06] mb-6"></div>

						<ul class="space-y-3 mb-8 flex-1">
							{#each plans[0].features as feature}
								<li class="flex items-start gap-3 text-sm text-purple-200/60">
									<svg class="w-5 h-5 text-[#E14D85] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
									</svg>
									<span>{feature}</span>
								</li>
							{/each}
						</ul>

						<button
							type="button"
							onclick={focusContact}
							class="mt-auto w-full px-6 py-3 rounded-xl font-semibold text-sm border border-zinc-700 text-zinc-200 hover:border-[#E14D85] hover:text-white hover:bg-[#E14D85]/[0.05] hover:shadow-[0_0_20px_rgba(225,77,133,0.15)] transition-all duration-500 cursor-pointer"
						>
							Mini Paketle Devam Et
						</button>
					</div>

					<!-- Max Paket (Premium) -->
					<div class="group relative flex flex-col h-full border border-[#E14D85]/40 bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 sm:p-10 shadow-[0_0_50px_rgba(225,77,133,0.1)] hover:border-[#E14D85]/70 hover:shadow-[0_0_70px_rgba(225,77,133,0.2)] transition-all duration-500 overflow-visible">
						<div class="absolute -top-20 -right-20 w-64 h-64 bg-[#E14D85]/[0.08] rounded-full blur-[100px] pointer-events-none"></div>

						<div class="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
							<span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase bg-[#E14D85] border border-[#E14D85]/50 text-white shadow-[0_4px_20px_rgba(225,77,133,0.35)]">
								<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
									<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
								</svg>
								En Popüler
							</span>
						</div>

						<div class="mb-6">
							<h3 class="font-heading text-2xl sm:text-3xl font-semibold tracking-tight mb-2 bg-gradient-to-r from-[#E14D85] to-[#F05A94] bg-clip-text text-transparent">
								{plans[1].name}
							</h3>
							<p class="text-purple-200/60 text-sm">{plans[1].tagline}</p>
						</div>

						<div class="mb-6">
							<div class="flex items-baseline gap-2">
								<span class="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-50">
									{formatPrice(isYearly ? plans[1].yearly : plans[1].monthly)}
								</span>
								<span class="text-[#E14D85] font-medium text-sm">TL</span>
							</div>
							<p class="text-zinc-500 text-xs mt-1">
								{isYearly ? 'yıl başına' : 'ay başına'} · KDV dahil
							</p>
						</div>

						<div class="h-px bg-[#E14D85]/15 mb-6"></div>

						<ul class="space-y-3 mb-8 flex-1">
							{#each plans[1].features as feature}
								<li class="flex items-start gap-3 text-sm text-white">
									<svg class="w-5 h-5 text-[#E14D85] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
									</svg>
									<span>{feature}</span>
								</li>
							{/each}
						</ul>

						<button
							type="button"
							onclick={focusContact}
							class="mt-auto w-full px-6 py-3 rounded-xl font-semibold text-sm bg-[#E14D85] text-white shadow-[0_4px_20px_rgba(225,77,133,0.3)] hover:bg-[#F05A94] hover:shadow-[0_4px_30px_rgba(225,77,133,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all duration-500 cursor-pointer"
						>
							Max Paketle Devam Et
						</button>
					</div>
				</div>
			</div>
		</section>

		<!-- ============== DEMO CONTACT ============== -->
		<section id="demo-contact" class="relative bg-[#1A0B14] py-12 sm:py-20 overflow-x-hidden scroll-mt-20" use:fadeIn={{ delay: 200, duration: 700 }}>
			<!-- Section glow (neon pembe) -->
			<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#E14D85]/[0.06] rounded-full blur-[120px] pointer-events-none"></div>

			<div class="relative max-w-4xl mx-auto px-4 sm:px-6">
				<!-- Glass Card Container -->
				<div class="bg-[#2A1421]/60 backdrop-blur-2xl border border-white/[0.06] rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.4)] text-center">
					<!-- Section title -->
					<p class="tracking-[0.25em] text-xs font-semibold uppercase text-[#E14D85] mb-3">
						İletişim Kanalları
					</p>
					<h2 class="font-heading tracking-tight text-3xl md:text-4xl font-semibold text-white mb-4">
						Demo Talebi Oluşturun
					</h2>
					<p class="text-purple-200/60 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
						Size en uygun yöntemi seçin, 24 saat içinde dönüş yapalım ve salonunuz için en uygun paketi birlikte belirleyelim.
					</p>

					<!-- 3 Demo Contact Buttons -->
					<div class="flex flex-col sm:flex-row items-stretch gap-3 max-w-2xl mx-auto">
						<!-- E-posta (Neon pembe solid) -->
						<a
							href="mailto:aykutsancaktutan@gmail.com?subject=KuaförVakti%20Demo%20Talebi"
							class="flex-1 min-w-0 inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-3.5 rounded-xl bg-[#E14D85] text-white font-semibold text-sm sm:text-base shadow-[0_4px_20px_rgba(225,77,133,0.3)] hover:bg-[#F05A94] hover:shadow-[0_4px_25px_rgba(225,77,133,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all duration-500"
						>
							<svg class="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
							</svg>
							<span class="truncate">E-posta ile Demo İste</span>
						</a>

						<!-- Telefon (Pembe border) -->
						<a
							href="tel:05457173653"
							class="flex-1 min-w-0 inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-3.5 rounded-xl text-[#E14D85] font-semibold text-sm sm:text-base border border-[#E14D85]/40 hover:bg-[#E14D85]/10 hover:border-[#E14D85] hover:-translate-y-0.5 active:scale-95 transition-all duration-500"
						>
							<svg class="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
							</svg>
							<span class="truncate">Ara: (0545) 717 36 53</span>
						</a>

						<!-- WhatsApp (Pembe-beyaz gradient, orijinal ikon korundu) -->
						<a
							href="https://wa.me/905457173653?text=Merhaba,%20KuaförVakti%20sistemini%20test%20etmek%20ve%20demo%20talep%20etmek%20istiyorum."
							target="_blank"
							rel="noopener noreferrer"
							class="flex-1 min-w-0 inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-gradient-to-r from-[#E14D85] to-[#F05A94] text-white shadow-[0_4px_20px_rgba(225,77,133,0.35)] hover:shadow-[0_8px_30px_rgba(225,77,133,0.5)] hover:-translate-y-0.5 active:scale-95 transition-all duration-500"
						>
							<svg class="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
							</svg>
							<span class="truncate">WhatsApp</span>
						</a>
					</div>

					<!-- Sub note -->
					<p class="text-zinc-500 text-sm mt-10">
						Çalışma saatleri: Pazartesi – Cumartesi, 09:00 – 19:00
					</p>
				</div>
			</div>
		</section>
	</main>

	<Footer />
</div>
