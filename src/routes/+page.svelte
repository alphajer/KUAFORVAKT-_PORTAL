<script lang="ts">
	import Navbar from '$lib/components/landing/Navbar.svelte';
	import Hero from '$lib/components/landing/Hero.svelte';
	import Features from '$lib/components/landing/Features.svelte';
	import FeatureMarquee from '$lib/components/landing/FeatureMarquee.svelte';
	import Pricing from '$lib/components/landing/Pricing.svelte';
	import Contact from '$lib/components/landing/Contact.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';
	import { fadeIn } from '$lib/actions/fadeIn';
</script>

<svelte:head>
	<title>BerberVakti | Modern Berber ve Salon Randevu Yönetim Sistemi</title>
	<meta name="description" content="İşletmenizi dijital çağın zirvesine taşıyın. Akıllı takvim, otomatik WhatsApp hatırlatmaları ve gelişmiş raporlama ile berber salonunuzu kolayca yönetin." />
	<meta name="keywords" content="berber randevu, kuaför yönetim, salon yazılımı, online randevu, berbervakti" />
	<meta name="author" content="BerberVakti" />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href="https://berbervakti.com/" />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://berbervakti.com/" />
	<meta property="og:title" content="BerberVakti | Modern Berber ve Salon Randevu Yönetim Sistemi" />
	<meta property="og:description" content="İşletmenizi dijital çağın zirvesine taşıyın. Akıllı takvim, otomatik WhatsApp hatırlatmaları ve gelişmiş raporlama ile berber salonunuzu kolayca yönetin." />
	<meta property="og:image" content="https://berbervakti.com/og-image.png" />
	<meta property="og:locale" content="tr_TR" />
	<meta property="og:site_name" content="BerberVakti" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content="https://berbervakti.com/" />
	<meta name="twitter:title" content="BerberVakti | Modern Berber ve Salon Randevu Yönetim Sistemi" />
	<meta name="twitter:description" content="İşletmenizi dijital çağın zirvesine taşıyın. Akıllı takvim, otomatik WhatsApp hatırlatmaları ve gelişmiş raporlama ile berber salonunuzu kolayca yönetin." />
	<meta name="twitter:image" content="https://berbervakti.com/twitter-card.png" />
	<meta name="twitter:creator" content="@berbervakti" />

	<!-- Theme -->
	<meta name="theme-color" content="#09090B" />
	<meta name="msapplication-TileColor" content="#09090B" />
</svelte:head>

<!-- Root wrapper: kritik overflow koruması -->
<div class="relative w-full overflow-x-hidden bg-[#09090B] min-h-screen">
	<Navbar />

	<main>
		<!-- Hero (sıralı fade-in) -->
		<section use:fadeIn={{ delay: 0, duration: 800 }}>
			<Hero />
		</section>

		<!-- FeatureMarquee (hızlı fade) -->
		<section use:fadeIn={{ delay: 100, duration: 700 }}>
			<FeatureMarquee />
		</section>

		<!-- Features (staggered) -->
		<section use:fadeIn={{ delay: 150, duration: 800 }}>
			<Features />
		</section>

		<!-- Pricing (staggered) -->
		<section use:fadeIn={{ delay: 200, duration: 800 }}>
			<Pricing />
		</section>

		<!-- Contact (hızlı) -->
		<section use:fadeIn={{ delay: 150, duration: 700 }}>
			<Contact />
		</section>
	</main>

	<Footer />
</div>
