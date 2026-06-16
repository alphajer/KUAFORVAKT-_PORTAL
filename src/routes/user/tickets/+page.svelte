<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import { enhance } from '$app/forms';

	let { data } = $props();

	let showNewTicketModal = $state(false);
	let selectedTicket = $state<typeof data.tickets[0] | null>(null);
</script>

<Navbar title="Destek Talepleri" />

<div class="p-6">
	<div class="mb-6 flex justify-between items-center">
		<div>
			<h1 class="text-2xl font-bold text-gray-800">Destek Taleplerim</h1>
			<p class="text-gray-500">Talep oluşturun ve mevcut taleplerinizi görüntüleyin</p>
		</div>
		<button
			onclick={() => (showNewTicketModal = true)}
			class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
		>
			<span>+</span> Yeni Talep
		</button>
	</div>

	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		{#if data.tickets.length > 0}
			<table class="w-full">
				<thead class="bg-gray-50">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Başlık</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tür</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Öncelik</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tarih</th>
						<th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">İşlemler</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-200">
					{#each data.tickets as ticket}
						<tr class="hover:bg-gray-50">
							<td class="px-6 py-4">
								<p class="font-medium text-gray-800">{ticket.title}</p>
								<p class="text-sm text-gray-500 truncate max-w-[300px]">{ticket.body}</p>
							</td>
							<td class="px-6 py-4">
								<span class="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
									{ticket.request_type}
								</span>
							</td>
							<td class="px-6 py-4">
								<span
									class="px-2 py-1 text-xs font-medium rounded-full {ticket.priority === 'high'
										? 'bg-red-100 text-red-700'
										: ticket.priority === 'medium'
											? 'bg-yellow-100 text-yellow-700'
											: 'bg-green-100 text-green-700'}"
								>
									{ticket.priority}
								</span>
							</td>
							<td class="px-6 py-4">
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
							</td>
							<td class="px-6 py-4 text-sm text-gray-500">
								{new Date(ticket.created_at!).toLocaleDateString('tr-TR')}
							</td>
							<td class="px-6 py-4 text-right">
								<button
									onclick={() => (selectedTicket = ticket)}
									class="text-primary-600 hover:text-primary-800 text-sm font-medium"
								>
									Detay
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		{:else}
			<div class="p-8 text-center text-gray-500">
				<span class="text-4xl mb-3 block">🎫</span>
				<p>Henüz destek talebiniz bulunmuyor.</p>
				<button
					onclick={() => (showNewTicketModal = true)}
					class="mt-3 text-primary-600 hover:text-primary-800 font-medium"
				>
					Yeni talep oluştur
				</button>
			</div>
		{/if}
	</div>
</div>

{#if showNewTicketModal}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-x-hidden">
		<div class="bg-white rounded-xl p-4 sm:p-6 w-full max-w-lg min-w-0 mx-4">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Yeni Destek Talebi</h3>
			<form method="POST" action="?/createTicket" use:enhance={() => {
				return async ({ result }) => {
					if (result.type === 'success') {
						showNewTicketModal = false;
					}
				};
			}}>
				<div class="space-y-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Başlık</label>
						<input
							type="text"
							name="title"
							required
							placeholder="Kısa bir başlık yazın"
							class="w-full min-w-0 px-3 py-2 border border-gray-300 rounded-lg"
						/>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Talep Türü</label>
						<select name="request_type" class="w-full min-w-0 px-3 py-2 border border-gray-300 rounded-lg">
							<option value="subscription">Abonelik</option>
							<option value="payment">Ödeme</option>
							<option value="technical">Teknik</option>
							<option value="other">Diğer</option>
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Öncelik</label>
						<select name="priority" class="w-full min-w-0 px-3 py-2 border border-gray-300 rounded-lg">
							<option value="low">Düşük</option>
							<option value="medium" selected>Orta</option>
							<option value="high">Yüksek</option>
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">İçerik</label>
						<textarea
							name="body"
							required
							rows="4"
							placeholder="Talebinizi detaylı olarak açıklayın"
							class="w-full min-w-0 px-3 py-2 border border-gray-300 rounded-lg"
						></textarea>
					</div>
				</div>
				<div class="flex justify-end gap-3 mt-6">
					<button type="button" onclick={() => (showNewTicketModal = false)} class="px-4 py-2 text-gray-600 hover:text-gray-800">
						İptal
					</button>
					<button type="submit" class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
						Gönder
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if selectedTicket}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-lg">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Talep Detayı</h3>
			<div class="space-y-4">
				<div>
					<label class="text-xs font-medium text-gray-500 uppercase">Başlık</label>
					<p class="text-gray-800">{selectedTicket.title}</p>
				</div>
				<div>
					<label class="text-xs font-medium text-gray-500 uppercase">İçerik</label>
					<p class="text-gray-800">{selectedTicket.body}</p>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Tür</label>
						<p class="text-gray-800">{selectedTicket.request_type}</p>
					</div>
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Öncelik</label>
						<p class="text-gray-800">{selectedTicket.priority}</p>
					</div>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Durum</label>
						<p class="text-gray-800">{selectedTicket.status}</p>
					</div>
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Tarih</label>
						<p class="text-gray-800">{new Date(selectedTicket.created_at!).toLocaleDateString('tr-TR')}</p>
					</div>
				</div>
			</div>
			<div class="flex justify-end mt-6">
				<button onclick={() => (selectedTicket = null)} class="px-4 py-2 text-gray-600 hover:text-gray-800">
					Kapat
				</button>
			</div>
		</div>
	</div>
{/if}