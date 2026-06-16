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
	import ChevronLeftIcon from '$lib/assets/icon/chevron-left.svg';
	import ChevronRightIcon from '$lib/assets/icon/chevron-right.svg';

	const { role }: { role: 'admin' | 'customer' } = $props();

	let collapsed = $state(false);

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

<!-- Desktop Sidebar — sadece lg+ görünür, sticky, collapse'lu -->
<aside
	class="hidden lg:flex flex-col bg-gray-900 text-white sticky top-0 h-screen transition-all duration-300 ease-in-out {collapsed
		? 'w-20'
		: 'w-64'}"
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
			class="p-1 text-gray-400 hover:text-white transition-colors {collapsed ? 'mx-auto' : ''}"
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
						class="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {isActive
							? 'bg-primary-600 text-white'
							: 'text-gray-300 hover:bg-gray-800 hover:text-white'} {collapsed
							? 'justify-center px-2'
							: ''}"
					>
						<img
							src={link.icon}
							alt=""
							class="w-6 h-6 brightness-0 invert flex-shrink-0"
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
				? 'justify-center px-2'
				: ''}"
		>
			<img src={LogOutIcon} alt="" class="w-6 h-6 brightness-0 invert flex-shrink-0" />
			{#if !collapsed}
				<span>Çıkış Yap</span>
			{/if}
		</button>
	</div>
</aside>
