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

<div class="p-4 overflow-x-hidden space-y-4">
	<div class="mb-4">
		<h1 class="text-lg font-bold text-gray-800 truncate">Hoş Geldiniz, {data.user.name}</h1>
		<p class="text-sm text-gray-500">Admin paneli istatistiklerini buradan görüntüleyin</p>
	</div>

	<!-- Stats Grid - 2 columns on mobile -->
	<div class="grid grid-cols-2 gap-3">
		<div class="bg-white rounded-xl shadow-sm p-4 border border-gray-200 overflow-hidden">
			<div class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mb-2">
				<img src={UsersIcon} alt="" class="w-4 h-4" />
			</div>
			<p class="text-lg font-bold text-gray-800 truncate">{data.stats.totalUsers}</p>
			<p class="text-xs text-gray-500">Toplam Müşteri</p>
			<p class="text-xs text-green-600 mt-1 whitespace-nowrap">{data.stats.activeUsers} aktif</p>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-4 border border-gray-200 overflow-hidden">
			<div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-2">
				<img src={PackageIcon} alt="" class="w-4 h-4" />
			</div>
			<p class="text-lg font-bold text-gray-800 truncate">{data.stats.totalSubscriptions}</p>
			<p class="text-xs text-gray-500">Toplam Abonelik</p>
			<p class="text-xs text-green-600 mt-1 whitespace-nowrap">{data.stats.activeSubscriptions} aktif</p>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-4 border border-gray-200 overflow-hidden">
			<div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
				<img src={DollarSignIcon} alt="" class="w-4 h-4" />
			</div>
			<p class="text-lg font-bold text-gray-800 truncate">{data.stats.totalPayments.toLocaleString('tr-TR')}</p>
			<p class="text-xs text-gray-500">Toplam Ödeme</p>
			<p class="text-xs text-blue-600 mt-1 whitespace-nowrap">{data.stats.onlinePayments} online</p>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-4 border border-gray-200 overflow-hidden">
			<div class="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mb-2">
				<img src={TagIcon} alt="" class="w-4 h-4" />
			</div>
			<p class="text-lg font-bold text-gray-800 truncate">{data.stats.openTickets}</p>
			<p class="text-xs text-gray-500">Açık Talepler</p>
			<p class="text-xs text-yellow-600 mt-1 whitespace-nowrap">{data.stats.highPriorityTickets} acil</p>
		</div>
	</div>

	<!-- Recent Subscriptions -->
	<div class="bg-white rounded-xl shadow-sm p-4 border border-gray-200 overflow-hidden">
		<h3 class="text-base font-semibold text-gray-800 mb-3 truncate">Son Abonelikler</h3>
		<div class="space-y-2">
			{#each data.recentSubscriptions as sub}
				<div class="flex items-center justify-between min-w-0 py-2 border-b border-gray-100 last:border-0">
					<div class="flex-1 min-w-0">
						<p class="font-medium text-gray-800 text-sm truncate">{sub.users.name}</p>
						<p class="text-xs text-gray-500 truncate">{sub.plans.name}</p>
					</div>
					<span
						class="ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap {sub.status === 'active'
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

	<!-- Recent Tickets -->
	<div class="bg-white rounded-xl shadow-sm p-4 border border-gray-200 overflow-hidden">
		<h3 class="text-base font-semibold text-gray-800 mb-3 truncate">Son Destek Talepleri</h3>
		<div class="space-y-2">
			{#each data.recentTickets as ticket}
				<div class="flex items-center justify-between min-w-0 py-2 border-b border-gray-100 last:border-0">
					<div class="flex-1 min-w-0">
						<p class="font-medium text-gray-800 text-sm truncate">{ticket.title}</p>
						<p class="text-xs text-gray-500 truncate">{ticket.users.name}</p>
					</div>
					<span
						class="ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap {ticket.status === 'open'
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
