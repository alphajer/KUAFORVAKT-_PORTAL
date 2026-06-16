<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import { enhance } from '$app/forms';

	let { data } = $props();

	let selectedTicket = $state<typeof data.tickets[0] | null>(null);
	let filterStatus = $state('all');
	let filterPriority = $state('all');

	const filteredTickets = $derived(
		data.tickets.filter((ticket) => {
			if (filterStatus !== 'all' && ticket.status !== filterStatus) return false;
			if (filterPriority !== 'all' && ticket.priority !== filterPriority) return false;
			return true;
		})
	);
</script>

<Navbar title="Destek Talepleri" />

<div class="p-6">
	<div class="mb-6 flex gap-4">
		<select bind:value={filterStatus} class="px-4 py-2 border border-gray-300 rounded-lg text-sm">
			<option value="all">Tüm Durumlar</option>
			<option value="open">Açık</option>
			<option value="in_progress">İşlemde</option>
			<option value="resolved">Çözüldü</option>
			<option value="closed">Kapalı</option>
		</select>
		<select bind:value={filterPriority} class="px-4 py-2 border border-gray-300 rounded-lg text-sm">
			<option value="all">Tüm Öncelikler</option>
			<option value="high">Yüksek</option>
			<option value="medium">Orta</option>
			<option value="low">Düşük</option>
		</select>
	</div>

	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		<div class="overflow-x-auto">
		<table class="w-full min-w-[1000px]">
			<thead class="bg-gray-50">
				<tr>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Talep</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Müşteri</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tür</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Öncelik</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tarih</th>
					<th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">İşlemler</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-gray-200">
				{#each filteredTickets as ticket}
					<tr class="hover:bg-gray-50">
						<td class="px-6 py-4">
							<p class="font-medium text-gray-800">{ticket.title}</p>
							<p class="text-sm text-gray-500 truncate max-w-[300px]">{ticket.body}</p>
						</td>
						<td class="px-6 py-4">
							<p class="font-medium text-gray-800">{ticket.users.name}</p>
							<p class="text-xs text-gray-500">{ticket.users.tel_no}</p>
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
				{#if filteredTickets.length === 0}
					<tr>
						<td colspan="7" class="px-6 py-8 text-center text-gray-500">
							Bu filtrelere uygun talep bulunamadı.
						</td>
					</tr>
				{/if}
			</tbody>
		</table>
		</div>
	</div>
</div>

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
						<label class="text-xs font-medium text-gray-500 uppercase">Müşteri</label>
						<p class="text-gray-800">{selectedTicket.users.name}</p>
					</div>
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Tür</label>
						<p class="text-gray-800">{selectedTicket.request_type}</p>
					</div>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Öncelik</label>
						<p class="text-gray-800">{selectedTicket.priority}</p>
					</div>
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Tarih</label>
						<p class="text-gray-800">{new Date(selectedTicket.created_at!).toLocaleDateString('tr-TR')}</p>
					</div>
				</div>
			</div>

			<div class="mt-6 border-t pt-4">
				<h4 class="text-sm font-medium text-gray-700 mb-3">Durumu Güncelle</h4>
				<form method="POST" action="?/updateStatus" use:enhance>
					<input type="hidden" name="ticket_id" value={selectedTicket.id} />
					<div class="flex gap-3">
						<select name="status" class="flex-1 px-3 py-2 border border-gray-300 rounded-lg">
							<option value="open" selected={selectedTicket.status === 'open'}>Açık</option>
							<option value="in_progress" selected={selectedTicket.status === 'in_progress'}>İşlemde</option>
							<option value="resolved" selected={selectedTicket.status === 'resolved'}>Çözüldü</option>
							<option value="closed" selected={selectedTicket.status === 'closed'}>Kapalı</option>
						</select>
						<button type="submit" class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
							Güncelle
						</button>
					</div>
				</form>
			</div>

			<div class="flex justify-end mt-6">
				<button onclick={() => (selectedTicket = null)} class="px-4 py-2 text-gray-600 hover:text-gray-800">
					Kapat
				</button>
			</div>
		</div>
	</div>
{/if}
