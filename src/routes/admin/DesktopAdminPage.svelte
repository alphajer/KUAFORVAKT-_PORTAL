<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';

	// SVG Icon imports
	import UsersIcon from '$lib/assets/icon/users.svg';
	import PackageIcon from '$lib/assets/icon/package.svg';
	import DollarSignIcon from '$lib/assets/icon/dollar-sign.svg';
	import TagIcon from '$lib/assets/icon/tag.svg';

	let { data } = $props();
</script>

<Navbar title="Dashboard" />

<div class="p-6">
	<div class="mb-6">
		<h1 class="text-2xl font-bold text-gray-800">Hoş Geldiniz, {data.user.name}</h1>
		<p class="text-gray-500">Admin paneli istatistiklerini buradan görüntüleyin</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-500">Toplam Müşteri</p>
					<p class="text-3xl font-bold text-gray-800 mt-1">{data.stats.totalUsers}</p>
				</div>
				<div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
					<img src={UsersIcon} alt="" class="w-6 h-6" />
				</div>
			</div>
			<p class="text-sm text-green-600 mt-3">
				<span class="font-medium">{data.stats.activeUsers}</span> aktif
			</p>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-500">Toplam Abonelik</p>
					<p class="text-3xl font-bold text-gray-800 mt-1">{data.stats.totalSubscriptions}</p>
				</div>
				<div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
					<img src={PackageIcon} alt="" class="w-6 h-6" />
				</div>
			</div>
			<p class="text-sm text-green-600 mt-3">
				<span class="font-medium">{data.stats.activeSubscriptions}</span> aktif
			</p>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-500">Toplam Ödeme</p>
					<p class="text-3xl font-bold text-gray-800 mt-1">{data.stats.totalPayments.toLocaleString('tr-TR')}</p>
					<p class="text-xs text-gray-400">TL</p>
				</div>
				<div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
					<img src={DollarSignIcon} alt="" class="w-6 h-6" />
				</div>
			</div>
			<p class="text-sm text-blue-600 mt-3">
				<span class="font-medium">{data.stats.onlinePayments}</span> online
			</p>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-500">Açık Talepler</p>
					<p class="text-3xl font-bold text-gray-800 mt-1">{data.stats.openTickets}</p>
				</div>
				<div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
					<img src={TagIcon} alt="" class="w-6 h-6" />
				</div>
			</div>
			<p class="text-sm text-yellow-600 mt-3">
				<span class="font-medium">{data.stats.highPriorityTickets}</span> acil
			</p>
		</div>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Son Abonelikler</h3>
			<div class="space-y-3">
				{#each data.recentSubscriptions as sub}
					<div class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
						<div>
							<p class="font-medium text-gray-800">{sub.users.name}</p>
							<p class="text-sm text-gray-500">{sub.plans.name}</p>
						</div>
						<span
							class="px-2 py-1 text-xs font-medium rounded-full {sub.status === 'active'
								? 'bg-green-100 text-green-700'
								: sub.status === 'trial'
									? 'bg-blue-100 text-blue-700'
									: sub.status === 'expired'
										? 'bg-red-100 text-red-700'
										: 'bg-gray-100 text-gray-700'}"
						>
							{sub.status}
						</span>
					</div>
				{/each}
			</div>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Son Destek Talepleri</h3>
			<div class="space-y-3">
				{#each data.recentTickets as ticket}
					<div class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
						<div>
							<p class="font-medium text-gray-800">{ticket.title}</p>
							<p class="text-sm text-gray-500">{ticket.users.name}</p>
						</div>
						<span
							class="px-2 py-1 text-xs font-medium rounded-full {ticket.status === 'open'
								? 'bg-yellow-100 text-yellow-700'
								: ticket.status === 'in_progress'
									? 'bg-blue-100 text-blue-700'
									: ticket.status === 'resolved'
										? 'bg-green-100 text-green-700'
										: 'bg-gray-100 text-gray-700'}"
						>
							{ticket.status}
						</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
