<script lang="ts">
	import { page } from '$app/stores';

	// SVG Icon imports
	import BarChartIcon from '$lib/assets/icon/bar-chart.svg';
	import UsersIcon from '$lib/assets/icon/users.svg';
	import TagIcon from '$lib/assets/icon/tag.svg';
	import HomeIcon from '$lib/assets/icon/home.svg';
	import UserIcon from '$lib/assets/icon/user.svg';
	import CreditCardIcon from '$lib/assets/icon/credit-card.svg';
	import LogOutIcon from '$lib/assets/icon/log-out.svg';
	import ChevronLeftIcon from '$lib/assets/icon/chevron-left.svg';
	import ChevronRightIcon from '$lib/assets/icon/chevron-right.svg';

	const {
		role,
		mobileOpen = false,
		onClose
	}: { role: 'admin' | 'customer'; mobileOpen?: boolean; onClose?: () => void } = $props();

	let collapsed = $state(false);

	const adminLinks = [
		{ href: '/admin', label: 'Dashboard', icon: BarChartIcon },
		{ href: '/admin/customers', label: 'Müşteriler', icon: UsersIcon },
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

<!-- Mobile overlay backdrop — sadece mobile'da, sadece açıkken -->
{#if mobileOpen}
	<div
		class="fixed inset-0 bg-black/50 z-40 lg:hidden"
		onclick={onClose}
		role="button"
		tabindex="-1"
		aria-label="Menüyü kapat"
	></div>
{/if}

<!-- Sidebar -->
<aside
	class="min-h-screen bg-gray-900 text-white flex flex-col
		/* Mobile: sadece açıkken fixed/inset-0, kapalıyken -translate-x-full */
		{mobileOpen ? 'fixed inset-0 z-50 translate-x-0' : 'fixed -translate-x-full'}
		transform transition-transform duration-300
		/* Desktop: sticky in-flow */
		lg:sticky lg:top-0 lg:h-screen lg:z-auto lg:transform-none
		{collapsed ? 'lg:w-16' : 'lg:w-64'}"
>
	<!-- Header -->
	<div class="p-4 border-b border-gray-800 flex items-center justify-between">
		{#if !collapsed}
			<div>
				<h1 class="text-xl font-bold text-primary-400">BerberVakti | KuaförVakti</h1>
				<p class="text-xs text-gray-400 mt-1">
					{role === 'admin' ? 'Admin Panel' : 'Berber Portal'}
				</p>
			</div>
		{/if}
		<button
			type="button"
			onclick={() => (collapsed = !collapsed)}
			class="p-1 text-gray-400 hover:text-white transition-colors hidden lg:block {collapsed ? 'mx-auto' : ''}"
			aria-label={collapsed ? 'Sidebarı genişlet' : 'Sidebarı daralt'}
		>
			<img
				src={collapsed ? ChevronRightIcon : ChevronLeftIcon}
				alt=""
				class="w-5 h-5 brightness-0 invert"
			/>
		</button>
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
							: 'text-gray-300 hover:bg-gray-800 hover:text-white'} {collapsed ? 'lg:justify-center lg:px-0' : ''}"
					>
						<img
							src={link.icon}
							alt=""
							class="w-5 h-5 brightness-0 invert flex-shrink-0"
						/>
						{#if !collapsed}
							<span>{link.label}</span>
						{/if}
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
			class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors w-full {collapsed
				? 'lg:justify-center lg:px-0'
				: ''}"
		>
			<img src={LogOutIcon} alt="" class="w-5 h-5 brightness-0 invert flex-shrink-0" />
			{#if !collapsed}
				<span>Çıkış Yap</span>
			{/if}
		</button>
	</div>
</aside>
