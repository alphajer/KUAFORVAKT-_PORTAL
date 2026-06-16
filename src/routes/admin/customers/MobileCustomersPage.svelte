<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import { enhance } from '$app/forms';

	let { data } = $props();

	let selectedUser = $state<typeof data.users[0] | null>(null);
	let showNewUserModal = $state(false);
	let showSubscriptionModal = $state(false);
	let subscriptionModalMode = $state<'create' | 'view'>('create');
	let showPaymentModal = $state(false);
	let showConfirmModal = $state(false);
	let confirmAction = $state<{ type: string; id: string | number; title: string; message: string } | null>(null);

	function getUserSubscription(userId: bigint) {
		return data.subscriptions.find((s) => s.user_id === userId);
	}

	function openSubscriptionModal(user: typeof data.users[0], mode: 'create' | 'view') {
		selectedUser = user;
		subscriptionModalMode = mode;
		showSubscriptionModal = true;
	}

	function closeSubscriptionModal() {
		showSubscriptionModal = false;
		selectedUser = null;
	}

	function openPaymentModal(user: typeof data.users[0]) {
		selectedUser = user;
		showPaymentModal = true;
	}

	function closePaymentModal() {
		showPaymentModal = false;
		selectedUser = null;
	}

	function openConfirm(type: string, id: string | number, title: string, message: string) {
		confirmAction = { type, id, title, message };
		showConfirmModal = true;
	}

	function closeConfirmModal() {
		showConfirmModal = false;
		confirmAction = null;
	}

	function getConfirmActionUrl(): string {
		if (!confirmAction) return '';
		switch (confirmAction.type) {
			case 'deleteUser': return '?/deleteUser';
			case 'toggleUserActive': return '?/toggleUserActive';
			default: return '';
		}
	}

	let paymentExtendDays = $state(0);
</script>

<Navbar title="Müşteriler" />

<div class="p-4 overflow-x-hidden">
	<div class="mb-4 flex justify-between items-center min-w-0">
		<p class="text-sm text-gray-500 truncate flex-1">Müşterileri yönetin</p>
		<button
			onclick={() => (showNewUserModal = true)}
			class="px-3 py-2 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-700 flex items-center gap-1 whitespace-nowrap"
		>
			<span>+</span> Yeni
		</button>
	</div>

	<!-- Customer Cards -->
	<div class="space-y-3">
		{#each data.users as user}
			{@const sub = getUserSubscription(user.id)}
			{@const plan = sub ? data.plans.find((p) => p.id === sub.plan_id) : null}
			<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-4 min-w-0">
				<div class="flex items-center justify-between mb-2 min-w-0">
					<div class="flex-1 min-w-0">
						<p class="font-semibold text-gray-800 truncate">{user.name}</p>
						<p class="text-xs text-gray-500 truncate">{user.tel_no}</p>
					</div>
					<span class="ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap {user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
						{user.is_active ? 'Aktif' : 'Pasif'}
					</span>
				</div>

				{#if sub}
					<div class="mb-2">
						<span class="px-2 py-1 text-xs font-medium rounded-full {sub.status === 'active' ? 'bg-blue-100 text-blue-700' : sub.status === 'trial' ? 'bg-purple-100 text-purple-700' : sub.status === 'expired' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}">
							{plan?.name || 'Yok'} - {sub.billing_period === 'yearly' ? 'Yıllık' : 'Aylık'}
						</span>
					</div>
				{/if}

				<div class="flex gap-2">
					<button
						onclick={() => openSubscriptionModal(user, sub ? 'view' : 'create')}
						class="flex-1 px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 whitespace-nowrap"
					>
						{sub ? 'İncele' : 'Abonelik Ekle'}
					</button>
					{#if sub}
						<button
							onclick={() => openPaymentModal(user)}
							class="flex-1 px-3 py-2 text-xs bg-green-100 text-green-700 rounded-lg hover:bg-green-200 whitespace-nowrap"
						>
							Ödeme
						</button>
					{/if}
				</div>

				<div class="flex gap-2 mt-2">
					<button
						onclick={() => openConfirm('toggleUserActive', user.id, user.is_active ? 'Pasif Yap' : 'Aktif Yap', `"${user.name}" kullanıcısını ${user.is_active ? 'pasif' : 'aktif'} yapmak istediğinize emin misiniz?')}
						class="flex-1 px-3 py-2 text-xs {user.is_active ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'}"
					>
						{user.is_active ? 'Pasif Yap' : 'Aktif Yap'}
					</button>
					<button
						onclick={() => openConfirm('deleteUser', user.id, 'Kullanıcıyı Sil', `"${user.name}" kullanıcısını silmek istediğinize emin misiniz?')}
						class="flex-1 px-3 py-2 text-xs text-red-600 hover:text-red-800"
					>
						Sil
					</button>
				</div>
			</div>
		{/each}
	</div>
</div>

<!-- NEW USER MODAL -->
{#if showNewUserModal}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
		<div class="bg-white rounded-xl p-4 w-full max-w-sm max-h-[90vh] overflow-y-auto">
			<h3 class="text-base font-semibold text-gray-800 mb-4">Yeni Müşteri Ekle</h3>
			<form method="POST" action="?/createUser" use:enhance>
				<div class="space-y-3">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Ad *</label>
						<input type="text" name="name" required placeholder="Berber Adı" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Telefon *</label>
						<input type="tel" name="tel_no" required placeholder="05321234567" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Slug</label>
						<input type="text" name="slug_code" placeholder="berberim" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">URL</label>
						<input type="url" name="url" placeholder="https://..." class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
				</div>
				<div class="flex gap-2 mt-4">
					<button type="button" onclick={() => (showNewUserModal = false)} class="flex-1 px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
					<button type="submit" class="flex-1 px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700">Ekle</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<!-- SUBSCRIPTION MODAL -->
{#if showSubscriptionModal && selectedUser}
	{@const userSub = getUserSubscription(selectedUser.id)}
	{@const userPlan = userSub ? data.plans.find((p) => p.id === userSub.plan_id) : null}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
		<div class="bg-white rounded-xl p-4 w-full max-w-sm max-h-[90vh] overflow-y-auto">
			<h3 class="text-base font-semibold text-gray-800 mb-4 truncate">
				{subscriptionModalMode === 'create' ? 'Yeni Abonelik - ' : 'Abonelik Detay - '}{selectedUser.name}
			</h3>

			{#if subscriptionModalMode === 'view' && userSub}
				<!-- Detay görünümü -->
				<div class="space-y-2 mb-4">
					<div class="bg-gray-50 rounded-lg p-3">
						<p class="text-xs text-gray-500">Plan</p>
						<p class="font-medium">{userPlan?.name || 'Bulunamadı'}</p>
					</div>
					<div class="grid grid-cols-2 gap-2">
						<div class="bg-gray-50 rounded-lg p-3">
							<p class="text-xs text-gray-500">Dönem</p>
							<p class="font-medium">{userSub.billing_period === 'yearly' ? 'Yıllık' : 'Aylık'}</p>
						</div>
						<div class="bg-gray-50 rounded-lg p-3">
							<p class="text-xs text-gray-500">Durum</p>
							<p class="font-medium">{userSub.status}</p>
						</div>
					</div>
					<div class="bg-gray-50 rounded-lg p-3">
						<p class="text-xs text-gray-500">Bitiş</p>
						<p class="font-medium">{new Date(userSub.expires_at).toLocaleDateString('tr-TR')}</p>
					</div>
				</div>
				<button onclick={closeSubscriptionModal} class="w-full px-4 py-2 text-sm text-gray-500 hover:text-gray-700">Kapat</button>
			{:else}
				<!-- Yeni abonelik formu -->
				<form method="POST" action="?/createSubscription" use:enhance onsubmit={closeSubscriptionModal}>
					<input type="hidden" name="user_id" value={selectedUser.id} />
					<div class="space-y-3">
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Plan *</label>
							<select name="plan_id" required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
								{#each data.plans as plan}
									<option value={plan.id}>{plan.name} - {plan.price_monthly}₺</option>
								{/each}
							</select>
						</div>
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Dönem *</label>
							<select name="billing_period" required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
								<option value="monthly">Aylık</option>
								<option value="yearly">Yıllık</option>
							</select>
						</div>
					</div>
					<div class="flex gap-2 mt-4">
						<button type="button" onclick={closeSubscriptionModal} class="flex-1 px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
						<button type="submit" class="flex-1 px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700">Oluştur</button>
					</div>
				</form>
			{/if}
		</div>
	</div>
{/if}

<!-- PAYMENT MODAL -->
{#if showPaymentModal && selectedUser}
	{@const userSub = getUserSubscription(selectedUser.id)}
	<div class="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
		<div class="bg-white rounded-t-2xl p-4 w-full max-w-lg max-h-[90vh] overflow-y-auto">
			<h3 class="text-base font-semibold text-gray-800 mb-4">Ödeme Ekle - {selectedUser.name}</h3>
			<form method="POST" action="?/createPayment" use:enhance onsubmit={closePaymentModal}>
				<input type="hidden" name="user_id" value={selectedUser.id} />
				{#if userSub}
					<input type="hidden" name="subscription_id" value={userSub.id} />
				{/if}
				<div class="space-y-3">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Tür *</label>
						<select name="payment_type" required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
							<option value="online">Online (iyzico)</option>
							<option value="cash">Elden (Nakit)</option>
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Tutar</label>
						<input type="number" step="0.01" name="amount" placeholder="0.00" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Alan Kişi (Nakit)</label>
						<input type="text" name="received_by" placeholder="Admin adı" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					{#if userSub}
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Ek Süre (Gün)</label>
							<input type="number" name="extend_days" min="0" bind:value={paymentExtendDays} class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
							<p class="text-xs text-gray-500 mt-1">Nakit ödemelerde ek süre uzatma için</p>
						</div>
					{/if}
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Not</label>
						<textarea name="notes" rows="2" placeholder="Opsiyonel..." class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"></textarea>
					</div>
				</div>
				<div class="flex gap-2 mt-4">
					<button type="button" onclick={closePaymentModal} class="flex-1 px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
					<button type="submit" class="flex-1 px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700">Kaydet</button>
				</div>
			</form>
			<button onclick={closePaymentModal} class="w-full mt-2 px-4 py-2 text-sm text-gray-500 hover:text-gray-700">Kapat</button>
		</div>
	</div>
{/if}

<!-- CONFIRM MODAL -->
{#if showConfirmModal && confirmAction}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
		<div class="bg-white rounded-xl p-6 w-full max-w-sm">
			<h3 class="text-base font-semibold text-gray-800 mb-2">{confirmAction.title}</h3>
			<p class="text-sm text-gray-600 mb-4">{confirmAction.message}</p>
			<div class="flex gap-3 justify-end">
				<button onclick={closeConfirmModal} class="px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
				<form method="POST" action={getConfirmActionUrl()} use:enhance onsubmit={closeConfirmModal}>
					<input type="hidden" name="id" value={confirmAction.id} />
					{#if confirmAction.type === 'toggleUserActive'}
						{@const user = data.users.find((u) => u.id === confirmAction.id)}
						<input type="hidden" name="is_active" value={String(user?.is_active ?? false)} />
					{/if}
					<button type="submit" class="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700">Onayla</button>
				</form>
			</div>
		</div>
	</div>
{/if}