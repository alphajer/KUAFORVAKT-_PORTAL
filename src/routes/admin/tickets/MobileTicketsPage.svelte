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

<div class="p-4 overflow-x-hidden">
	<!-- Filters -->
	<div class="mb-4 flex gap-2">
		<select bind:value={filterStatus} class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm min-w-0">
			<option value="all">Tüm Durumlar</option>
			<option value="open">Açık</option>
			<option value="in_progress">İşlemde</option>
			<option value="resolved">Çözüldü</option>
			<option value="closed">Kapalı</option>
		</select>
		<select bind:value={filterPriority} class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm min-w-0">
			<option value="all">Tüm Öncelikler</option>
			<option value="high">Yüksek</option>
			<option value="medium">Orta</option>
			<option value="low">Düşük</option>
		</select>
	</div>

	<!-- Ticket Cards -->
	<div class="space-y-3">
		{#each filteredTickets as ticket}
			<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
				<div class="flex items-start justify-between mb-2 min-w-0">
					<div class="flex-1 min-w-0">
						<p class="font-semibold text-gray-800 text-sm truncate">{ticket.title}</p>
						<p class="text-xs text-gray-500 mt-1 line-clamp-2">{ticket.body}</p>
					</div>
					<span
						class="ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap {ticket.priority === 'high'
							? 'bg-red-100 text-red-700'
							: ticket.priority === 'medium'
								? 'bg-yellow-100 text-yellow-700'
								: 'bg-green-100 text-green-700'}"
					>
						{ticket.priority}
					</span>
				</div>

				<div class="flex items-center justify-between mb-2 min-w-0">
					<span class="text-xs text-gray-500 truncate">{ticket.users.name}</span>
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

				<div class="flex items-center justify-between text-xs text-gray-400 mb-2 min-w-0">
					<span class="truncate">{ticket.request_type}</span>
					<span class="whitespace-nowrap">{new Date(ticket.created_at!).toLocaleDateString('tr-TR')}</span>
				</div>

				<button
					onclick={() => (selectedTicket = ticket)}
					class="w-full px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 whitespace-nowrap"
				>
					Detay
				</button>
			</div>
		{/each}

		{#if filteredTickets.length === 0}
			<div class="text-center py-8 text-gray-500 text-sm">
				Bu filtrelere uygun talep bulunamadı.
			</div>
		{/if}
	</div>
</div>

{#if selectedTicket}
	<div class="fixed inset-0 bg-black/50 flex items-end justify-center z-50 overflow-y-auto">
		<div class="bg-white rounded-t-2xl p-4 w-full max-w-lg max-h-[90vh] overflow-y-auto">
			<h3 class="text-base font-semibold text-gray-800 mb-4 truncate">Talep Detayı</h3>

			<div class="space-y-3 mb-4">
				<div>
					<label class="text-xs font-medium text-gray-500 uppercase">Başlık</label>
					<p class="text-sm text-gray-800 truncate">{selectedTicket.title}</p>
				</div>
				<div>
					<label class="text-xs font-medium text-gray-500 uppercase">İçerik</label>
					<p class="text-sm text-gray-800">{selectedTicket.body}</p>
				</div>
				<div class="grid grid-cols-2 gap-3">
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Müşteri</label>
						<p class="text-sm text-gray-800 truncate">{selectedTicket.users.name}</p>
					</div>
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Tür</label>
						<p class="text-sm text-gray-800 truncate">{selectedTicket.request_type}</p>
					</div>
				</div>
				<div class="grid grid-cols-2 gap-3">
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Öncelik</label>
						<p class="text-sm text-gray-800 truncate">{selectedTicket.priority}</p>
					</div>
					<div>
						<label class="text-xs font-medium text-gray-500 uppercase">Tarih</label>
						<p class="text-sm text-gray-800">{new Date(selectedTicket.created_at!).toLocaleDateString('tr-TR')}</p>
					</div>
				</div>
			</div>

			<div class="border-t pt-3 mb-3">
				<h4 class="text-sm font-medium text-gray-700 mb-2">Durumu Güncelle</h4>
				<form method="POST" action="?/updateStatus" use:enhance>
					<input type="hidden" name="ticket_id" value={selectedTicket.id} />
					<div class="flex gap-2">
						<select name="status" class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm min-w-0">
							<option value="open" selected={selectedTicket.status === 'open'}>Açık</option>
							<option value="in_progress" selected={selectedTicket.status === 'in_progress'}>İşlemde</option>
							<option value="resolved" selected={selectedTicket.status === 'resolved'}>Çözüldü</option>
							<option value="closed" selected={selectedTicket.status === 'closed'}>Kapalı</option>
						</select>
						<button type="submit" class="px-4 py-2 bg-primary-600 text-white text-sm rounded-lg whitespace-nowrap">
							Güncelle
						</button>
					</div>
				</form>
			</div>

			<button
				onclick={() => (selectedTicket = null)}
				class="w-full px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
			>
				Kapat
			</button>
		</div>
	</div>
{/if}
