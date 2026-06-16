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

	// Payment form state for extend_days
	let paymentExtendDays = $state(0);
</script>

<Navbar title="Müşteriler" />

<div class="p-6">
	<div class="mb-6 flex justify-between items-center">
		<p class="text-gray-500">Tüm müşterileri ve aboneliklerini yönetin</p>
		<button
			onclick={() => (showNewUserModal = true)}
			class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
		>
			<span>+</span> Yeni Müşteri Ekle
		</button>
	</div>

	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		<div class="overflow-x-auto">
			<table class="w-full min-w-[900px]">
				<thead class="bg-gray-50">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Müşteri</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Slug / URL</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Abonelik</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bitiş Tarihi</th>
						<th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">İşlemler</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-200">
					{#each data.users as user}
						{@const sub = getUserSubscription(user.id)}
						{@const plan = sub ? data.plans.find((p) => p.id === sub.plan_id) : null}
						<tr class="hover:bg-gray-50">
							<td class="px-6 py-4">
								<p class="font-medium text-gray-800">{user.name}</p>
								<p class="text-sm text-gray-500">{user.tel_no}</p>
							</td>
							<td class="px-6 py-4">
								<p class="text-sm font-mono text-gray-800">{user.slug_code || '-'}</p>
								<p class="text-xs text-gray-500 truncate max-w-[200px]">{user.url || '-'}</p>
							</td>
							<td class="px-6 py-4">
								<p class="text-sm font-medium text-gray-800">{plan?.name || 'Yok'}</p>
								<p class="text-xs text-gray-500">{sub?.billing_period || '-'}</p>
							</td>
							<td class="px-6 py-4">
								<span
									class="px-2 py-1 text-xs font-medium rounded-full {user.is_active
										? 'bg-green-100 text-green-700'
										: 'bg-red-100 text-red-700'}"
								>
									{user.is_active ? 'Aktif' : 'Pasif'}
								</span>
								{#if sub}
									<span
										class="ml-1 px-2 py-1 text-xs font-medium rounded-full {sub.status === 'active'
											? 'bg-blue-100 text-blue-700'
											: sub.status === 'trial'
												? 'bg-purple-100 text-purple-700'
												: sub.status === 'expired'
													? 'bg-red-100 text-red-700'
													: 'bg-gray-100 text-gray-700'}"
									>
										{sub.status}
									</span>
								{/if}
							</td>
							<td class="px-6 py-4 text-sm text-gray-500">
								{sub?.expires_at ? new Date(sub.expires_at).toLocaleDateString('tr-TR') : '-'}
							</td>
							<td class="px-6 py-4 text-right">
								<button
									onclick={() => openSubscriptionModal(user, sub ? 'view' : 'create')}
									class="text-primary-600 hover:text-primary-800 text-sm font-medium"
								>
									{sub ? 'İncele' : 'Abonelik Ekle'}
								</button>
								{#if sub}
									<button
										onclick={() => openPaymentModal(user)}
										class="ml-3 text-green-600 hover:text-green-800 text-sm font-medium"
									>
										Ödeme Ekle
									</button>
								{/if}
								<button
									onclick={() => openConfirm('toggleUserActive', user.id, user.is_active ? 'Pasif Yap' : 'Aktif Yap', `"${user.name}" kullanıcısını ${user.is_active ? 'pasif' : 'aktif'} yapmak istediğinize emin misiniz?')}
									class="ml-3 text-sm font-medium {user.is_active ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'}"
								>
									{user.is_active ? 'Pasif Yap' : 'Aktif Yap'}
								</button>
								<button
									onclick={() => openConfirm('deleteUser', user.id, 'Kullanıcıyı Sil', `"${user.name}" kullanıcısını silmek istediğinize emin misiniz?')}
									class="ml-3 text-red-600 hover:text-red-800 text-sm font-medium"
								>
									Sil
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>

<!-- NEW USER MODAL -->
{#if showNewUserModal}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-md">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Yeni Müşteri Ekle</h3>
			<form method="POST" action="?/createUser" use:enhance>
				<div class="space-y-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Ad *</label>
						<input type="text" name="name" required placeholder="Berber Adı" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Telefon Numarası *</label>
						<input type="tel" name="tel_no" required placeholder="05321234567" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Slug Kodu</label>
						<input type="text" name="slug_code" placeholder="berberim" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Site URL</label>
						<input type="url" name="url" placeholder="https://berberim.com" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
				</div>
				<div class="flex justify-end gap-3 mt-6">
					<button type="button" onclick={() => (showNewUserModal = false)} class="px-4 py-2 text-gray-600 hover:text-gray-800">İptal</button>
					<button type="submit" class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Ekle</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<!-- SUBSCRIPTION MODAL -->
{#if showSubscriptionModal && selectedUser}
	{@const userSub = getUserSubscription(selectedUser.id)}
	{@const userPlan = userSub ? data.plans.find((p) => p.id === userSub.plan_id) : null}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-md">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">
				{subscriptionModalMode === 'create' ? 'Yeni Abonelik - ' : 'Abonelik Detay - '}{selectedUser.name}
			</h3>

			{#if subscriptionModalMode === 'view' && userSub}
				<!-- Abonelik Detay -->
				<div class="space-y-3 mb-4">
					<div class="bg-gray-50 rounded-lg p-3">
						<p class="text-sm text-gray-500">Plan</p>
						<p class="font-medium">{userPlan?.name || 'Bulunamadı'}</p>
					</div>
					<div class="grid grid-cols-2 gap-3">
						<div class="bg-gray-50 rounded-lg p-3">
							<p class="text-sm text-gray-500">Billing Period</p>
							<p class="font-medium">{userSub.billing_period === 'yearly' ? 'Yıllık' : 'Aylık'}</p>
						</div>
						<div class="bg-gray-50 rounded-lg p-3">
							<p class="text-sm text-gray-500">Durum</p>
							<p class="font-medium">{userSub.status}</p>
						</div>
					</div>
					<div class="bg-gray-50 rounded-lg p-3">
						<p class="text-sm text-gray-500">Bitiş Tarihi</p>
						<p class="font-medium">{new Date(userSub.expires_at).toLocaleDateString('tr-TR')}</p>
					</div>
					<div class="bg-gray-50 rounded-lg p-3">
						<p class="text-sm text-gray-500">Ödenen</p>
						<p class="font-medium">{userSub.price_paid}₺</p>
					</div>
				</div>
			{:else}
				<!-- Yeni Abonelik Formu -->
				<form method="POST" action="?/createSubscription" use:enhance onsubmit={closeSubscriptionModal}>
					<input type="hidden" name="user_id" value={selectedUser.id} />
					<div class="space-y-4">
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Plan *</label>
							<select name="plan_id" required class="w-full px-3 py-2 border border-gray-300 rounded-lg">
								{#each data.plans as plan}
									<option value={plan.id}>{plan.name} - {plan.price_monthly}₺/ay</option>
								{/each}
							</select>
						</div>
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Billing Period *</label>
							<select name="billing_period" required class="w-full px-3 py-2 border border-gray-300 rounded-lg">
								<option value="monthly">Aylık</option>
								<option value="yearly">Yıllık</option>
							</select>
						</div>
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Başlangıç Tarihi</label>
							<input type="date" name="started_at" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
						</div>
					</div>
					<div class="flex justify-end gap-3 mt-6">
						<button type="button" onclick={closeSubscriptionModal} class="px-4 py-2 text-gray-600 hover:text-gray-800">İptal</button>
						<button type="submit" class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Oluştur</button>
					</div>
				</form>
			{/if}

			{#if subscriptionModalMode === 'view'}
				<button onclick={closeSubscriptionModal} class="w-full mt-4 px-4 py-2 text-gray-500 hover:text-gray-700">Kapat</button>
			{/if}
		</div>
	</div>
{/if}

<!-- PAYMENT MODAL -->
{#if showPaymentModal && selectedUser}
	{@const userSub = getUserSubscription(selectedUser.id)}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-md">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Ödeme Ekle - {selectedUser.name}</h3>
			<form method="POST" action="?/createPayment" use:enhance onsubmit={closePaymentModal}>
				<input type="hidden" name="user_id" value={selectedUser.id} />
				{#if userSub}
					<input type="hidden" name="subscription_id" value={userSub.id} />
				{/if}
				<div class="space-y-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Ödeme Türü *</label>
						<select name="payment_type" required class="w-full px-3 py-2 border border-gray-300 rounded-lg">
							<option value="online">Online (iyzico)</option>
							<option value="cash">Elden (Nakit)</option>
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Tutar</label>
						<input type="number" step="0.01" name="amount" placeholder="0.00" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Alan Kişi (Nakit için)</label>
						<input type="text" name="received_by" placeholder="Admin adı" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					{#if userSub}
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Ek Süre (Gün)</label>
							<input type="number" name="extend_days" min="0" bind:value={paymentExtendDays} class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
							<p class="text-xs text-gray-500 mt-1">Nakit ödemelerde ek süre uzatma için kullanılır</p>
						</div>
					{/if}
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Not</label>
						<textarea name="notes" rows="2" placeholder="Opsiyonel not..." class="w-full px-3 py-2 border border-gray-300 rounded-lg"></textarea>
					</div>
				</div>
				<div class="flex justify-end gap-3 mt-6">
					<button type="button" onclick={closePaymentModal} class="px-4 py-2 text-gray-600 hover:text-gray-800">İptal</button>
					<button type="submit" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Kaydet</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<!-- CONFIRM MODAL -->
{#if showConfirmModal && confirmAction}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-sm">
			<h3 class="text-lg font-semibold text-gray-800 mb-2">{confirmAction.title}</h3>
			<p class="text-gray-600 mb-4">{confirmAction.message}</p>
			<div class="flex gap-3 justify-end">
				<button onclick={closeConfirmModal} class="px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
				<form method="POST" action={getConfirmActionUrl()} use:enhance onsubmit={closeConfirmModal}>
					<input type="hidden" name="id" value={confirmAction.id} />
					{#if confirmAction.type === 'toggleUserActive'}
						{@const user = data.users.find((u) => u.id === confirmAction.id)}
						<input type="hidden" name="is_active" value={String(user?.is_active ?? false)} />
					{/if}
					<button type="submit" class="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700">Onayla</button>
				</form>
			</div>
		</div>
	</div>
{/if}