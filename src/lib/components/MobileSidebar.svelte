<script lang="ts">
	import { page } from '$app/stores';

	// SVG Icon imports
	import BarChartIcon from '$lib/assets/icon/bar-chart.svg';
	import UsersIcon from '$lib/assets/icon/users.svg';
	import TagIcon from '$lib/assets/icon/tag.svg';
	import PackageIcon from '$lib/assets/icon/package.svg';
	import HomeIcon from '$lib/assets/icon/home.svg';
	import UserIcon from '$lib/assets/icon/user.svg';
	import CreditCardIcon from '$lib/assets/icon/credit-card.svg';
	import LogOutIcon from '$lib/assets/icon/log-out.svg';

	const {
		role,
		mobileOpen = false,
		onClose
	}: { role: 'admin' | 'customer'; mobileOpen?: boolean; onClose?: () => void } = $props();

	const adminLinks = [
		{ href: '/admin', label: 'Dashboard', icon: BarChartIcon },
		{ href: '/admin/customers', label: 'Müşteriler', icon: UsersIcon },
		{ href: '/admin/plans', label: 'Paket Yönetimi', icon: PackageIcon },
		{ href: '/admin/tickets', label: 'Destek Talepleri', icon: TagIcon }
	];

	const userLinks = [
		{ href: '/user', label: 'Ana Sayfa', icon: HomeIcon },
		{ href: '/user/profile', label: 'Profil', icon: UserIcon },
		{ href: '/user/payment', label: 'Ödemeler', icon: CreditCardIcon },
		{ href: '/user/tickets', label: 'Destek Talepleri', icon: TagIcon }
	];

	const links = role === 'admin' ? adminLinks : userLinks;

	async function handleLogout() {
		await fetch('/api/auth/logout', { method: 'POST' });
		window.location.href = '/login';
	}
</script>

<!-- Mobile overlay backdrop -->
{#if mobileOpen}
	<div
		class="fixed inset-0 bg-black/50 z-40"
		onclick={onClose}
		role="button"
		tabindex="-1"
		aria-label="Menüyü kapat"
	></div>
{/if}

<!-- Mobile Sidebar — sadece lg altında görünür, drawer -->
<aside
	class="lg:hidden fixed inset-y-0 left-0 z-50 w-72 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 {mobileOpen
		? 'translate-x-0'
		: '-translate-x-full'}"
>
	<!-- Header -->
	<div class="p-6 border-b border-gray-800">
		<div class="flex items-center justify-between">
			<div>
				<h1 class="text-xl font-bold text-primary-400">BerberVakti | KuaförVakti</h1>
				<p class="text-xs text-gray-400 mt-1">
					{role === 'admin' ? 'Admin Panel' : 'Berber Portal'}
				</p>
			</div>
			<button
				type="button"
				onclick={onClose}
				class="p-2 text-gray-400 hover:text-white"
				aria-label="Menüyü kapat"
			>
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>
	</div>

	<!-- Nav links -->
	<nav class="flex-1 p-4">
		<ul class="space-y-2">
			{#each links as link}
				{@const isActive =
					$page.url.pathname === link.href ||
					(link.href !== '/admin' &&
						link.href !== '/user' &&
						$page.url.pathname.startsWith(link.href))}
				<li>
					<a
						href={link.href}
						onclick={onClose}
						class="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {isActive
							? 'bg-primary-600 text-white'
							: 'text-gray-300 hover:bg-gray-800 hover:text-white'}"
					>
						<img src={link.icon} alt="" class="w-5 h-5 brightness-0 invert flex-shrink-0" />
						<span>{link.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<!-- Logout -->
	<div class="p-4 border-t border-gray-800">
		<button
			type="button"
			onclick={handleLogout}
			class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors w-full"
		>
			<img src={LogOutIcon} alt="" class="w-5 h-5 brightness-0 invert flex-shrink-0" />
			<span>Çıkış Yap</span>
		</button>
	</div>
</aside>
