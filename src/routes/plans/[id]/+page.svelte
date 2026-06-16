<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import Navbar from '$lib/components/landing/Navbar.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';
	import { fadeIn } from '$lib/actions/fadeIn';

	const allPlans = [
		{
			id: 'mini',
			name: 'Mini Paket',
			monthly: 999,
			yearly: 9999,
			tagline: 'Yeni başlayan salonlar için ideal başlangıç.',
			shortDescription: 'Akıllı randevu yönetimiyle işletmenizi dijitale taşıyın.',
			features: [
				'Akıllı Online Randevu',
				'Temel Müşteri Yönetimi',
				'SMS Bildirimleri',
				'1 Kullanıcı Hesabı',
				'Web Sitesi Entegrasyonu',
				'7/24 Temel Destek'
			],
			futureFeatures: [
				'Yapay Zeka Destekli Müşteri Analizi',
				'Çoklu Şube Yönetimi',
				'Otomatik Stok Takip Sistemi'
			]
		},
		{
			id: 'max',
			name: 'Max Paket',
			monthly: 2499,
			yearly: 25000,
			tagline: 'Büyüyen işletmeler için tam kontrol.',
			shortDescription: 'Sınırsız özelliklerle salonunuzun her ihtiyacına cevap verin.',
			features: [
				'Akıllı Online Randevu',
				'WhatsApp & SMS Bildirimleri',
				'7/24 Öncelikli Destek',
				'Gelişmiş Finansal Analiz',
				'Sınırsız Kullanıcı Hesabı',
				'Özel Marka & Tema Tasarımı',
				'Instagram & Web Entegrasyonu',
				'Müşteri Sadakat Programı'
			],
			futureFeatures: [
				'Müşteri Duygu & Memnuniyet Analizi',
				'Influencer İşbirliği Modülü',
				'VIP & Premium Üyelik Sistemi'
			]
		}
	];

	let isYearly = $state(true);

	const currentPlanId = $derived($page.params.id);
	const plan = $derived(allPlans.find((p) => p.id === currentPlanId) ?? null);
	const displayPrice = $derived(plan ? isYearly ? plan.yearly : plan.monthly : 0);
	const monthlyEquiv = $derived(plan ? Math.round(plan.yearly / 12) : 0);

	function goBack() {
		goto('/');
	}

	function switchPlan(planId: string) {
		if (planId === currentPlanId) return;
		goto(`/plans/${planId}`);
	}

	onMount(() => {
		window.scrollTo(0, 0);
	});
</script>

<svelte:head>
	<title>{plan ? plan.name + ' - KuaförVakti Fiyatlandırma' : 'Paket Detayı - KuaförVakti'}</title>
	<meta name="description" content={plan ? plan.shortDescription : 'KuaförVakti paket detayları'} />
</svelte:head>

{#if plan}
	<div class="relative w-full overflow-x-hidden bg-[#1A0B14] min-h-screen">
		<Navbar />

		<main>
			<!-- ============== HEADER ============== -->
			<section class="relative bg-[#1A0B14] pt-32 pb-12 sm:pt-36 sm:pb-16 overflow-x-hidden" use:fadeIn={{ duration: 600 }}>
				<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#E14D85]/[0.06] rounded-full blur-[120px] pointer-events-none"></div>

				<div class="relative max-w-6xl mx-auto px-4 sm:px-6">
					<button
						type="button"
						onclick={goBack}
						class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-[#E14D85] transition-colors duration-300 mb-8 cursor-pointer"
					>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
						</svg>
						Geri Dön
					</button>

					<div class="text-center">
						<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E14D85]/25 bg-[#E14D85]/[0.05] mb-6 shadow-[0_0_20px_rgba(225,77,133,0.08)]">
							<span class="text-xs font-medium tracking-[0.2em] text-[#E14D85] uppercase">Paket Detayı</span>
						</div>

						<h1 class="font-heading tracking-tight text-4xl sm:text-5xl md:text-6xl font-semibold mb-5 text-zinc-50">
							<span class="bg-gradient-to-r from-[#E14D85] to-[#F05A94] bg-clip-text text-transparent">
								{plan.name}
							</span>
						</h1>

						<p class="max-w-2xl mx-auto text-base sm:text-lg text-purple-200/60">{plan.tagline}</p>
					</div>

					<div class="flex items-center justify-center gap-3 mt-10">
						{#each allPlans as p}
							<button
								type="button"
								onclick={() => switchPlan(p.id)}
								class="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-500 cursor-pointer {currentPlanId === p.id
									? 'bg-[#E14D85] text-white shadow-[0_0_20px_rgba(225,77,133,0.4)]'
									: 'bg-[#2A1421]/80 text-zinc-300 border border-white/[0.06] hover:border-[#E14D85]/40 hover:text-white'}"
							>
								{p.name}
							</button>
						{/each}
					</div>
				</div>
			</section>

			<!-- ============== PLAN DETAIL ============== -->
			<section class="relative bg-[#1A0B14] py-16 sm:py-20 overflow-x-hidden" use:fadeIn={{ delay: 100, duration: 700 }}>
				<div class="relative max-w-6xl mx-auto px-4 sm:px-6">
					<div class="grid grid-cols-1 lg:grid-cols-5 gap-8">
						<!-- LEFT: Text Content -->
						<div class="lg:col-span-3 flex flex-col">
							<!-- Price Card -->
							<div class="relative border {plan.id === 'max' ? 'border-[#E14D85]/40' : 'border-white/[0.05]'} bg-[#2A1421]/80 backdrop-blur-xl rounded-2xl p-8 sm:p-10 shadow-[0_0_50px_rgba(225,77,133,0.1)] overflow-visible mb-8">
								<div class="absolute -top-20 -right-20 w-64 h-64 bg-[#E14D85]/[0.08] rounded-full blur-[100px] pointer-events-none"></div>

								{#if plan.id === 'max'}
									<div class="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
										<span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase bg-[#E14D85] border border-[#E14D85]/50 text-white shadow-[0_4px_20px_rgba(225,77,133,0.35)]">
											<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
												<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
											</svg>
											Yıldız Paket
										</span>
									</div>
								{/if}

								<div class="relative text-center">
									<!-- Billing Toggle -->
									<div class="flex items-center justify-center mb-8">
										<div class="relative inline-flex items-center p-1 rounded-full bg-[#0A0A0C] border border-white/[0.06]">
											<div
												class="absolute top-1 bottom-1 rounded-full bg-[#E14D85] shadow-[0_0_15px_rgba(225,77,133,0.35)] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
												style="left: {isYearly ? '50%' : '4px'}; width: calc(50% - 4px);"
											></div>
											<button
												type="button"
												onclick={() => (isYearly = false)}
												class="relative z-10 px-5 py-2 rounded-full text-xs font-medium transition-colors duration-300 {!isYearly ? 'text-white' : 'text-zinc-400'}"
											>
												Aylık
											</button>
											<button
												type="button"
												onclick={() => (isYearly = true)}
												class="relative z-10 px-5 py-2 rounded-full text-xs font-medium transition-colors duration-300 {isYearly ? 'text-white' : 'text-zinc-400'}"
											>
												Yıllık
											</button>
										</div>
									</div>

									<div class="mb-4">
										<div class="flex items-baseline justify-center gap-2">
											<span class="font-heading text-6xl sm:text-7xl font-semibold tracking-tight text-zinc-50">
												{displayPrice.toLocaleString('tr-TR')}
											</span>
											<span class="text-[#E14D85] font-medium text-lg">TL</span>
										</div>
										<p class="text-zinc-500 text-sm mt-2">
											{isYearly ? 'yıl başına' : 'ay başına'} · KDV dahil
										</p>
										{#if isYearly}
											<p class="text-[#E14D85]/80 text-sm mt-1 font-medium">
												Aylık sadece {monthlyEquiv.toLocaleString('tr-TR')} TL
											</p>
										{/if}
									</div>
								</div>
							</div>

							<!-- Current Features -->
							<div class="bg-[#2A1421]/60 backdrop-blur-2xl border border-white/[0.06] rounded-2xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] mb-8">
								<div class="flex items-center gap-2 mb-6">
									<span class="w-1.5 h-1.5 rounded-full bg-[#E14D85] shadow-[0_0_8px_rgba(225,77,133,0.6)]"></span>
									<h3 class="font-heading text-lg font-semibold tracking-[0.1em] uppercase text-zinc-200">Pakete Dahil Özellikler</h3>
								</div>
								<ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
									{#each plan.features as feature}
										<li class="flex items-start gap-3 text-sm text-zinc-200">
											<svg class="w-5 h-5 text-[#E14D85] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
											</svg>
											<span>{feature}</span>
										</li>
									{/each}
								</ul>
							</div>

							<!-- Future Features -->
							<div class="bg-[#2A1421]/60 backdrop-blur-2xl border border-white/[0.06] rounded-2xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
								<div class="flex items-center gap-2 mb-6">
									<span class="w-1.5 h-1.5 rounded-full bg-zinc-500"></span>
									<h3 class="font-heading text-lg font-semibold tracking-[0.1em] uppercase text-zinc-500">Çok Yakında · Gelecek Özellikler</h3>
								</div>
								<ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
									{#each plan.futureFeatures as feature}
										<li class="flex items-start gap-3 text-sm text-zinc-500">
											<svg class="w-5 h-5 text-zinc-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
											</svg>
											<span class="opacity-70">{feature}</span>
										</li>
									{/each}
								</ul>
							</div>
						</div>

						<!-- RIGHT: Mobile Mockup -->
						<div class="lg:col-span-2 flex items-center justify-center lg:sticky lg:top-24 lg:self-start">
							<div class="relative w-full max-w-[260px] aspect-[9/19] rounded-[2.5rem] bg-gradient-to-b from-[#1A0B14] to-[#12070E] border-[6px] border-[#3D1A2E] shadow-[0_30px_80px_rgba(0,0,0,0.5),0_0_40px_rgba(225,77,133,0.2)] overflow-hidden">
								<div class="absolute -top-10 -right-10 w-40 h-40 bg-[#E14D85]/20 rounded-full blur-[60px] pointer-events-none"></div>

								<div class="relative h-7 flex items-center justify-between px-5 text-[10px] text-zinc-400 z-10">
									<span class="font-medium">9:41</span>
									<div class="flex items-center gap-1">
										<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11h2v3H2v-3zm4-2h2v5H6V9zm4-3h2v8h-2V6zm4 5h2v3h-2v-3z"/></svg>
										<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 4.5A2.5 2.5 0 014.5 2h11A2.5 2.5 0 0118 4.5v11a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 012 15.5v-11z"/></svg>
									</div>
								</div>

								<div class="absolute top-1.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20"></div>

								<div class="px-3.5 pt-8 pb-3 h-[calc(100%-1.75rem)] flex flex-col">
									<div class="text-left mb-3">
										<p class="text-[9px] text-purple-200/60 tracking-wide">Hoş geldiniz ✨</p>
										<h5 class="text-[13px] font-semibold text-white leading-tight mt-0.5">Merhaba, Ayşe</h5>
									</div>

									<div class="relative rounded-2xl bg-gradient-to-br from-[#E14D85] to-[#A02E5C] p-3 mb-3 shadow-[0_8px_24px_rgba(225,77,133,0.35)] overflow-hidden">
										<div class="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-md"></div>
										<p class="relative text-[8px] text-white/80 uppercase tracking-[0.15em]">Bugün</p>
										<p class="relative text-lg font-bold text-white leading-none mt-1">3 Randevu</p>
										<p class="relative text-[9px] text-white/70 mt-1">2'si onaylandı</p>
									</div>

									<div class="space-y-1.5 flex-1">
										{#each [
											{ time: '10:30', service: 'Saç Boyama', client: 'Zeynep K.', min: '90', color: '#E14D85' },
											{ time: '12:00', service: 'Manikür', client: 'Elif A.', min: '60', color: '#E14D85' },
											{ time: '14:30', service: 'Keratin Bakım', client: 'Selin M.', min: '120', color: null }
										] as appt}
											<div class="rounded-xl bg-[#2A1421] border border-white/[0.06] p-2 flex items-center gap-2">
												<div class="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style="background: {appt.color ? appt.color + '20' : 'rgba(255,255,255,0.04)'}">
													<span class="text-[9px] font-bold" style="color: {appt.color || '#71717a'}">{appt.time}</span>
												</div>
												<div class="min-w-0 flex-1">
													<p class="text-[10px] text-white font-medium truncate">{appt.service}</p>
													<p class="text-[8px] text-purple-200/60">{appt.client} · {appt.min} dk</p>
												</div>
											</div>
										{/each}
									</div>

									<button
										type="button"
										class="mt-2 w-full py-2 rounded-full bg-[#E14D85] text-white text-[10px] font-semibold shadow-[0_4px_12px_rgba(225,77,133,0.4)]"
									>
										+ Yeni Randevu
									</button>

									<div class="mt-2 rounded-full bg-[#2A1421] border border-white/[0.05] h-7 flex items-center justify-around px-2">
										<div class="w-1.5 h-1.5 rounded-full bg-[#E14D85] shadow-[0_0_6px_rgba(225,77,133,0.6)]"></div>
										<div class="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
										<div class="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
										<div class="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<!-- 3'lü İLETİŞİM BARı -->
					<div class="mt-8 bg-[#2A1421]/60 backdrop-blur-2xl border border-white/[0.06] rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
						<p class="text-center text-[10px] font-semibold tracking-[0.25em] uppercase text-zinc-500 mb-5">
							Paketi Hemen Aktive Edin
						</p>
						<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
							<a
								href="mailto:aykutsancaktutan@gmail.com?subject={plan.name} Paket Talebi"
								class="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-zinc-200 hover:border-[#E14D85]/50 hover:bg-[#E14D85]/[0.06] hover:text-white transition-all duration-500"
							>
								<svg class="w-4 h-4 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
								</svg>
								<span class="text-sm font-medium">E-posta İle Talep Et</span>
							</a>

							<a
								href="tel:05457173653"
								class="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-zinc-200 hover:border-[#E14D85]/50 hover:bg-[#E14D85]/[0.06] hover:text-white transition-all duration-500"
							>
								<svg class="w-4 h-4 text-[#E14D85]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
								</svg>
								<span class="text-sm font-medium">Ara: (0545) 717 36 53</span>
							</a>

							<a
								href="https://wa.me/905457173653?text=Merhaba, {plan.name} hakkında bilgi almak istiyorum."
								target="_blank"
								rel="noopener noreferrer"
								class="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-gradient-to-r from-[#E14D85] to-[#F05A94] text-white font-semibold shadow-[0_4px_20px_rgba(225,77,133,0.35)] hover:shadow-[0_8px_30px_rgba(225,77,133,0.5)] hover:-translate-y-0.5 transition-all duration-500"
							>
								<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
									<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
								</svg>
								<span class="text-sm">WhatsApp İle Satın Al</span>
							</a>
						</div>
						<p class="text-center text-[11px] text-zinc-500 mt-4">
							Tüm kanallar aynı gün içinde yanıtlanır · ortalama dönüş süresi: <span class="text-[#E14D85] font-medium">2 saat</span>
						</p>
					</div>
				</div>
			</section>
		</main>

		<Footer />
	</div>
{:else}
	<div class="relative w-full overflow-x-hidden bg-[#1A0B14] min-h-screen flex items-center justify-center">
		<div class="text-center">
			<h1 class="font-heading text-4xl font-semibold text-white mb-4">Paket Bulunamadı</h1>
			<p class="text-purple-200/60 mb-8">Aradığınız paket mevcut değil.</p>
			<a href="/" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E14D85] text-white font-semibold hover:bg-[#F05A94] transition-all duration-500">
				Anasayfaya Dön
			</a>
		</div>
	</div>
{/if}
