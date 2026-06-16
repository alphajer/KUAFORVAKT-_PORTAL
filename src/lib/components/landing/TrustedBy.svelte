<script lang="ts">
	const brands = [
		'Salon Elite',
		'Makas Kuaför',
		'Gold Barbershop',
		'Efsane Stiller',
		'Lüks Makas',
		'Klas Adam',
		'Premium Cut',
		'Asil Berber'
	];

	const marqueeItems = [...brands, ...brands];
</script>

<section class="relative bg-[#1A0B14] py-20 sm:py-24 border-y border-white/[0.04] overflow-hidden">
	<!-- Section Header -->
	<div class="max-w-7xl mx-auto px-4 sm:px-6 mb-12 sm:mb-16">
		<div class="text-center">
			<p class="font-heading tracking-tight text-2xl md:text-3xl font-normal text-zinc-400">
				Türkiye'nin <span class="text-zinc-200">En Seçkin Salonları</span> KuaförVakti Kullanıyor
			</p>
		</div>
	</div>

	<!-- Marquee Container with edge fade masks -->
	<div class="relative">
		<!-- Edge fade overlays -->
		<div class="absolute inset-y-0 left-0 w-24 sm:w-40 md:w-56 z-10 pointer-events-none bg-gradient-to-r from-[#1A0B14] via-[#1A0B14]/80 to-transparent"></div>
		<div class="absolute inset-y-0 right-0 w-24 sm:w-40 md:w-56 z-10 pointer-events-none bg-gradient-to-l from-[#1A0B14] via-[#1A0B14]/80 to-transparent"></div>

		<!-- Marquee Track -->
		<div class="flex w-max marquee-track">
			{#each marqueeItems as brand}
				<div class="flex-shrink-0 mx-4 sm:mx-6 md:mx-8 flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 group">
					<!-- Monogram logo -->
					<div class="relative w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center flex-shrink-0 group-hover:border-[#E14D85]/30 transition-colors duration-500">
						<span class="font-heading text-base sm:text-lg font-semibold text-zinc-500 group-hover:text-[#E14D85] transition-colors duration-500">
							{brand.charAt(0)}
						</span>
					</div>
					<!-- Brand name -->
					<span class="font-heading text-base sm:text-lg md:text-xl font-normal text-zinc-500 group-hover:text-zinc-200 transition-colors duration-500 whitespace-nowrap tracking-tight">
						{brand}
					</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.marquee-track {
		animation: marquee-scroll 45s linear infinite;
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
