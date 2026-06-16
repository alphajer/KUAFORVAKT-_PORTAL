<script lang="ts">
	function scrollToFeatures(e: MouseEvent) {
		e.preventDefault();
		const target = document.getElementById('features');
		if (target) {
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}
</script>

<section
	id="hero"
	class="relative min-h-screen flex items-center justify-center overflow-x-hidden bg-[#1A0B14]"
>
	<!-- Background Image Layer -->
	<div class="absolute inset-0 pointer-events-none">
		<img
			src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&q=80"
			alt=""
			class="w-full h-full object-cover opacity-[0.08] mix-blend-overlay"
		/>
		<!-- Smooth fade gradient into site background (derin mürdüm) -->
		<div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-[#1A0B14]"></div>
	</div>

	<!-- Radial Neon Pink Glows (depth & light play) -->
	<div class="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#E14D85]/10 rounded-full blur-[120px] pointer-events-none"></div>
	<div class="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#E14D85]/[0.06] rounded-full blur-[140px] pointer-events-none"></div>

	<!-- Content Layer -->
	<div class="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
		<!-- Top Badge -->
		<div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E14D85]/10 via-[#E14D85]/5 to-[#E14D85]/10 border border-[#E14D85]/30 mb-10 shadow-[0_0_20px_rgba(225,77,133,0.12)]">
			<span class="relative flex w-2 h-2">
				<span class="absolute inline-flex w-full h-full rounded-full bg-[#E14D85] opacity-50 animate-ping"></span>
				<span class="relative inline-flex w-2 h-2 rounded-full bg-[#E14D85]"></span>
			</span>
			<span class="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#E14D85] uppercase">
				Online Randevu Sistemi
			</span>
		</div>

		<!-- Main Heading -->
		<h1 class="font-heading tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] mb-8 text-zinc-50">
			Kuaför Vakti:
			<br class="hidden sm:block" />
			<span class="bg-gradient-to-r from-[#E14D85] via-[#F05A94] to-[#E14D85] bg-clip-text text-transparent">
				Salonunuz Yanınızda
			</span>
		</h1>

		<!-- Description -->
		<p class="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-12 px-2 text-purple-200/60">
			Randevunuzu tek tıkla alın. Sıra beklemeyin, zamanınızı verimli kullanın. Salonunuzu dijital çağın zirvesine taşıyın.
		</p>

		<!-- CTA Buttons -->
		<div class="flex flex-col sm:flex-row items-center justify-center gap-4">
			<!-- Primary CTA -->
			<a
				href="/demo"
				class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#E14D85] text-white font-semibold text-base shadow-[0_4px_20px_rgba(225,77,133,0.25)] hover:bg-[#F05A94] hover:shadow-[0_4px_25px_rgba(225,77,133,0.4)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 text-center"
			>
				Demo İste
			</a>

			<!-- Secondary CTA -->
			<a
				href="#features"
				onclick={scrollToFeatures}
				class="w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-medium border border-zinc-700 text-zinc-300 hover:border-[#E14D85] hover:text-white hover:bg-[#E14D85]/10 transition-all duration-300 text-center"
			>
				Özellikleri Keşfet
			</a>
		</div>
	</div>
</section>
