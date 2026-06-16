<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';

	// SVG Icon imports
	import AlertTriangleIcon from '$lib/assets/icon/alert-triangle.svg';

	let { data } = $props();

	const daysRemaining = $derived(() => {
		if (!data.subscription) return 0;
		const now = new Date();
		const expires = new Date(data.subscription.expires_at!);
		const diff = expires.getTime() - now.getTime();
		return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
	});
</script>

<Navbar title="Ana Sayfa" />

<div class="p-6">
	<div class="mb-6">
		<h1 class="text-2xl font-bold text-gray-800">Hoş Geldiniz, {data.user.name}</h1>
		<p class="text-gray-500">BerberVakti | KuaförVakti portalinize hoş geldiniz</p>
	</div>

	{#if data.subscription}
		{@const plan = data.plan}
		<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
			<div class="flex items-center justify-between mb-4">
				<div>
					<h2 class="text-lg font-semibold text-gray-800">{plan?.name} Paketi</h2>
					<p class="text-sm text-gray-500">
						{data.subscription.billing_period === 'yearly' ? 'Yıllık' : 'Aylık'} Abonelik
					</p>
				</div>
				<span
					class="px-3 py-1 text-sm font-medium rounded-full {data.subscription.status === 'active'
						? 'bg-green-100 text-green-700'
						: data.subscription.status === 'trial'
							? 'bg-blue-100 text-blue-700'
							: 'bg-red-100 text-red-700'}"
				>
					{data.subscription.status === 'active' ? 'Aktif' : data.subscription.status === 'trial' ? 'Deneme' : 'Süresi Dolmuş'}
				</span>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<div class="text-center p-4 bg-gray-50 rounded-lg">
					<p class="text-sm text-gray-500 mb-1">Kalan Gün</p>
					<p class="text-3xl font-bold text-primary-600">{daysRemaining()}</p>
					<p class="text-xs text-gray-400">gün</p>
				</div>
				<div class="text-center p-4 bg-gray-50 rounded-lg">
					<p class="text-sm text-gray-500 mb-1">Ödenen Tutar</p>
					<p class="text-3xl font-bold text-gray-800">{Number(data.subscription.price_paid).toLocaleString('tr-TR')}</p>
					<p class="text-xs text-gray-400">₺</p>
				</div>
				<div class="text-center p-4 bg-gray-50 rounded-lg">
					<p class="text-sm text-gray-500 mb-1">Bitiş Tarihi</p>
					<p class="text-xl font-bold text-gray-800">
						{new Date(data.subscription.expires_at!).toLocaleDateString('tr-TR')}
					</p>
				</div>
			</div>
		</div>

		{#if data.planFeatures.length > 0}
			<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
				<h3 class="text-lg font-semibold text-gray-800 mb-4">Paket Özellikleri</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
					{#each data.planFeatures as feature}
						<div class="flex items-center gap-3">
							<span class="text-green-500">✓</span>
							<span class="text-gray-700">{feature.feature_label}</span>
							{#if feature.feature_desc}
								<span class="text-gray-500">({feature.feature_desc})</span>
							{/if}
						</div>
					{/each}
				</div>
			</div>
		{/if}
	{:else}
		<div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
			<div class="flex items-center gap-3">
				<img src={AlertTriangleIcon} alt="" class="w-6 h-6" />
				<div>
					<h2 class="font-semibold text-yellow-800">Aktif Aboneliğiniz Yok</h2>
					<p class="text-sm text-yellow-700 mt-1">
						Abonelik paketinizi görüntülemek veya yeni bir paket satın almak için admin ile iletişime geçin.
					</p>
				</div>
			</div>
		</div>
	{/if}
</div>