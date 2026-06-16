<script lang="ts">
	const features = [
		{ emoji: '⚡', text: '7/24 Online Randevu' },
		{ emoji: '💬', text: 'WhatsApp Hatırlatma' },
		{ emoji: '📅', text: 'Akıllı Takvim Yönetimi' },
		{ emoji: '📊', text: 'Gelişmiş Gelir-Gider Analizi' },
		{ emoji: '📱', text: '%100 Mobil Uyumlu Arayüz' },
		{ emoji: '💈', text: 'Koltuk & Tezgah Takibi' },
		{ emoji: '👥', text: 'Müşteri Geçmişi & Profilleme' },
		{ emoji: '🔔', text: 'Otomatik SMS Bildirimleri' },
		{ emoji: '🎨', text: 'Salonunuza Özel Özelleştirme' },
		{ emoji: '🔗', text: 'Instagram Entegrasyonu' }
	];

	// Döngüsel kayan şerit için iki kez listele
	const marqueeItems = [...features, ...features];

	// Önemli kelimeleri neon pembe rengine boyayan yardımcı fonksiyon
	function highlight(text: string): string {
		return text
			.replace(/(7\/24|Online|Randevu|WhatsApp|Akıllı|Takvim|Gelişmiş|Analiz|Mobil|Koltuk|Müşteri|Otomatik|Özel|Instagram)/g, '<span class="text-[#E14D85]">$1</span>');
	}
</script>

<section class="relative bg-[#1A0B14] py-20 sm:py-24 border-y border-white/[0.04] overflow-hidden">
	<!-- Üst Başlık -->
	<div class="max-w-7xl mx-auto px-4 sm:px-6 mb-12 sm:mb-16">
		<p class="text-center tracking-[0.3em] text-xs font-semibold uppercase text-zinc-500">
			KuaförVakti ile Gücünüze Güç Katın
		</p>
	</div>

	<!-- Marquee Container with edge fade masks -->
	<div class="relative">
		<!-- Sol fade maskesi -->
		<div class="absolute inset-y-0 left-0 w-24 sm:w-40 md:w-56 z-10 pointer-events-none bg-gradient-to-r from-[#1A0B14] via-[#1A0B14]/80 to-transparent"></div>
		<!-- Sağ fade maskesi -->
		<div class="absolute inset-y-0 right-0 w-24 sm:w-40 md:w-56 z-10 pointer-events-none bg-gradient-to-l from-[#1A0B14] via-[#1A0B14]/80 to-transparent"></div>

		<!-- Marquee Track -->
		<div class="flex w-max marquee-track">
			{#each marqueeItems as feature}
				<div class="flex-shrink-0 mx-3 sm:mx-4">
					<div
						class="group flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#2A1421]/50 border border-white/[0.04] backdrop-blur-sm hover:border-[#E14D85]/30 hover:bg-[#2A1421]/80 transition-all duration-500 cursor-default"
					>
						<span class="text-base sm:text-lg flex-shrink-0" aria-hidden="true">
							{feature.emoji}
						</span>
						<span class="font-heading text-sm sm:text-base font-normal text-zinc-300 group-hover:text-zinc-100 tracking-tight whitespace-nowrap transition-colors duration-300">
							{@html highlight(feature.text)}
						</span>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.marquee-track {
		animation: marquee-scroll 50s linear infinite;
		will-change: transform;
	}

	.marquee-track:hover {
		animation-play-state: paused;
	}

	@keyframes marquee-scroll {
		0% {
			transform: translateX(0);
		}
		100% {
			transform: translateX(-50%);
		}
	}
</style>
