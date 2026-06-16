<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import { enhance } from '$app/forms';

	let { data } = $props();

	// Plan modal state
	let showPlanModal = $state(false);
	let planModalMode = $state<'create' | 'edit'>('create');
	let editingPlan = $state({ id: null as number | null, name: '', slug: '', price_monthly: '', price_yearly: '', description: '' });
	let selectedFeatureIds = $state<number[]>([]);

	// Feature modal state
	let showFeatureModal = $state(false);
	let featureModalMode = $state<'create' | 'edit'>('create');
	let editingFeature = $state({ id: null as number | null, feature_key: '', feature_label: '', feature_desc: '' });

	// Confirm modal state
	let confirmModal = $state<{
		type: 'deletePlan' | 'deleteFeature' | 'toggleActive' | null;
		id: number | null;
		title: string;
		message: string;
	}>({ type: null, id: null, title: '', message: '' });

	function openCreatePlan() {
		planModalMode = 'create';
		editingPlan = { id: null, name: '', slug: '', price_monthly: '', price_yearly: '', description: '' };
		selectedFeatureIds = [];
		showPlanModal = true;
	}

	function openEditPlan(plan: typeof data.plans[0]) {
		planModalMode = 'edit';
		editingPlan = {
			id: plan.id,
			name: plan.name,
			slug: plan.slug,
			price_monthly: String(plan.price_monthly),
			price_yearly: String(plan.price_yearly),
			description: plan.description || ''
		};
		selectedFeatureIds = data.planFeatureMap
			.filter((m) => m.plan_id === plan.id && m.is_enabled)
			.map((m) => m.feature_id);
		showPlanModal = true;
	}

	function closePlanModal() {
		showPlanModal = false;
		editingPlan = { id: null, name: '', slug: '', price_monthly: '', price_yearly: '', description: '' };
		selectedFeatureIds = [];
	}

	function toggleFeatureId(id: number) {
		if (selectedFeatureIds.includes(id)) {
			selectedFeatureIds = selectedFeatureIds.filter((fid) => fid !== id);
		} else {
			selectedFeatureIds = [...selectedFeatureIds, id];
		}
	}

	function openCreateFeature() {
		featureModalMode = 'create';
		editingFeature = { id: null, feature_key: '', feature_label: '', feature_desc: '' };
		showFeatureModal = true;
	}

	function openEditFeature(feature: typeof data.featureDefinitions[0]) {
		featureModalMode = 'edit';
		editingFeature = {
			id: feature.id,
			feature_key: feature.feature_key,
			feature_label: feature.feature_label || '',
			feature_desc: feature.feature_desc || ''
		};
		showFeatureModal = true;
	}

	function closeFeatureModal() {
		showFeatureModal = false;
		editingFeature = { id: null, feature_key: '', feature_label: '', feature_desc: '' };
	}

	function isFeatureEnabled(planId: number, featureId: number): boolean {
		return data.planFeatureMap.some(
			(m) => m.plan_id === planId && m.feature_id === featureId && m.is_enabled
		);
	}

	// Confirm modal functions
	function openDeletePlanConfirm(plan: typeof data.plans[0]) {
		confirmModal = {
			type: 'deletePlan',
			id: plan.id,
			title: 'Planı Sil',
			message: `"${plan.name}" planını silmek istediğinize emin misiniz?`
		};
	}

	function openDeleteFeatureConfirm(feature: typeof data.featureDefinitions[0]) {
		confirmModal = {
			type: 'deleteFeature',
			id: feature.id,
			title: 'Özelliği Sil',
			message: `"${feature.feature_label || feature.feature_key}" özelliğini silmek istediğinize emin misiniz?`
		};
	}

	function openToggleActiveConfirm(plan: typeof data.plans[0]) {
		confirmModal = {
			type: 'toggleActive',
			id: plan.id,
			title: plan.is_active ? 'Pasif Yap' : 'Aktif Yap',
			message: `"${plan.name}" planını ${plan.is_active ? 'pasif' : 'aktif'} yapmak istediğinize emin misiniz?`
		};
	}

	function closeConfirmModal() {
		confirmModal = { type: null, id: null, title: '', message: '' };
	}

	function getConfirmAction(): string {
		switch (confirmModal.type) {
			case 'deletePlan':
				return '?/deletePlan';
			case 'deleteFeature':
				return '?/deleteFeatureDefinition';
			case 'toggleActive':
				return '?/toggleActive';
			default:
				return '';
		}
	}
</script>

<Navbar title="Paket Yönetimi" />

<div class="p-4 space-y-6 overflow-x-hidden">
	<!-- PLANS SECTION -->
	<div>
		<div class="mb-3 flex justify-between items-center">
			<h2 class="text-base font-semibold text-gray-800">Planlar</h2>
			<button onclick={openCreatePlan} class="px-3 py-1.5 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-700 flex items-center gap-1 whitespace-nowrap">
				<span>+</span> Yeni
			</button>
		</div>

		<div class="space-y-2">
			{#each data.plans as plan}
				<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-3 min-w-0">
					<div class="flex items-start justify-between mb-2 min-w-0">
						<div class="flex-1 min-w-0">
							<p class="font-semibold text-gray-800 truncate">{plan.name}</p>
							<p class="text-xs text-gray-500 font-mono">{plan.slug}</p>
						</div>
						<button onclick={() => openToggleActiveConfirm(plan)} class="ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap {plan.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
							{plan.is_active ? 'Aktif' : 'Pasif'}
						</button>
					</div>
					<div class="grid grid-cols-2 gap-2 mb-2">
						<div class="bg-gray-50 rounded-lg p-2">
							<p class="text-xs text-gray-500">Aylık</p>
							<p class="text-sm font-bold text-gray-800">{Number(plan.price_monthly).toLocaleString('tr-TR')}₺</p>
						</div>
						<div class="bg-gray-50 rounded-lg p-2">
							<p class="text-xs text-gray-500">Yıllık</p>
							<p class="text-sm font-bold text-gray-800">{Number(plan.price_yearly).toLocaleString('tr-TR')}₺</p>
						</div>
					</div>
					<div class="flex flex-wrap gap-1 mb-2">
						{#each data.featureDefinitions as feature}
							{@const enabled = isFeatureEnabled(plan.id, feature.id)}
							<span class="px-2 py-0.5 text-xs rounded-full {enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}">
								{feature.feature_label || feature.feature_key}
							</span>
						{/each}
					</div>
					<div class="flex items-center gap-2">
						<button onclick={() => openEditPlan(plan)} class="flex-1 px-3 py-1.5 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 whitespace-nowrap">
							Düzenle
						</button>
						<button onclick={() => openDeletePlanConfirm(plan)} class="px-3 py-1.5 text-xs text-red-600 hover:text-red-800 whitespace-nowrap">
							Sil
						</button>
					</div>
				</div>
			{/each}
			{#if data.plans.length === 0}
				<div class="text-center py-6 text-gray-500 text-sm">Henüz plan bulunmuyor.</div>
			{/if}
		</div>
	</div>

	<!-- FEATURE DEFINITIONS SECTION -->
	<div>
		<div class="mb-3 flex justify-between items-center">
			<h2 class="text-base font-semibold text-gray-800">Özellik Tanımları</h2>
			<button onclick={openCreateFeature} class="px-3 py-1.5 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-700 flex items-center gap-1 whitespace-nowrap">
				<span>+</span> Yeni
			</button>
		</div>

		<div class="space-y-2">
			{#each data.featureDefinitions as feature}
				<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-3 min-w-0">
					<div class="flex items-start justify-between mb-2">
						<span class="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700 whitespace-nowrap">
							{feature.feature_key}
						</span>
					</div>
					<div class="grid grid-cols-2 gap-2 mb-2 text-xs">
						<div class="min-w-0">
							<p class="text-gray-500 truncate">Etiket</p>
							<p class="text-gray-700 truncate">{feature.feature_label || '-'}</p>
						</div>
						<div class="min-w-0">
							<p class="text-gray-500 truncate">Açıklama</p>
							<p class="text-gray-700 truncate">{feature.feature_desc || '-'}</p>
						</div>
					</div>
					<div class="flex items-center gap-2">
						<button onclick={() => openEditFeature(feature)} class="flex-1 px-3 py-1.5 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 whitespace-nowrap">
							Düzenle
						</button>
						<button onclick={() => openDeleteFeatureConfirm(feature)} class="px-3 py-1.5 text-xs text-red-600 hover:text-red-800 whitespace-nowrap">
							Sil
						</button>
					</div>
				</div>
			{/each}
			{#if data.featureDefinitions.length === 0}
				<div class="text-center py-6 text-gray-500 text-sm">Henüz özellik tanımı bulunmuyor.</div>
			{/if}
		</div>
	</div>
</div>

<!-- PLAN MODAL (Bottom Sheet) -->
{#if showPlanModal}
	<div class="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
		<div class="bg-white rounded-t-2xl p-4 w-full max-w-lg max-h-[90vh] overflow-y-auto">
			<h3 class="text-base font-semibold text-gray-800 mb-4">
				{planModalMode === 'create' ? 'Yeni Plan Ekle' : 'Planı Düzenle'}
			</h3>
			<form method="POST" action={planModalMode === 'create' ? '?/createPlan' : '?/updatePlan'} use:enhance onsubmit={closePlanModal}>
				{#if planModalMode === 'edit' && editingPlan.id}
					<input type="hidden" name="id" value={editingPlan.id} />
				{/if}
				<div class="space-y-3">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Plan Adı *</label>
						<input type="text" name="name" bind:value={editingPlan.name} required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
						<input type="text" name="slug" bind:value={editingPlan.slug} required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					<div class="grid grid-cols-2 gap-3">
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Aylık *</label>
							<input type="number" step="0.01" name="price_monthly" bind:value={editingPlan.price_monthly} required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
						</div>
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Yıllık *</label>
							<input type="number" step="0.01" name="price_yearly" bind:value={editingPlan.price_yearly} required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
						</div>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
						<textarea name="description" bind:value={editingPlan.description} rows="2" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"></textarea>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-2">Özellikler</label>
						<div class="flex flex-wrap gap-2">
							{#each data.featureDefinitions as feature}
								{@const checked = selectedFeatureIds.includes(feature.id)}
								<button type="button" onclick={() => toggleFeatureId(feature.id)} class="px-3 py-1.5 text-xs rounded-full border transition-colors {checked ? 'bg-green-500 text-white border-green-500' : 'bg-gray-100 text-gray-700 border-gray-300'}">
									{feature.feature_label || feature.feature_key}
								</button>
							{/each}
						</div>
						{#each selectedFeatureIds as fid}
							<input type="hidden" name="feature_ids" value={fid} />
						{/each}
					</div>
				</div>
				<div class="flex gap-2 mt-4">
					<button type="button" onclick={closePlanModal} class="flex-1 px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
					<button type="submit" class="flex-1 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700">
						{planModalMode === 'create' ? 'Oluştur' : 'Güncelle'}
					</button>
				</div>
			</form>
			<button onclick={closePlanModal} class="w-full mt-2 px-4 py-2 text-sm text-gray-500 hover:text-gray-700">Kapat</button>
		</div>
	</div>
{/if}

<!-- FEATURE DEFINITION MODAL (Bottom Sheet) -->
{#if showFeatureModal}
	<div class="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
		<div class="bg-white rounded-t-2xl p-4 w-full max-w-lg max-h-[90vh] overflow-y-auto">
			<h3 class="text-base font-semibold text-gray-800 mb-4">
				{featureModalMode === 'create' ? 'Yeni Özellik' : 'Özelliği Düzenle'}
			</h3>
			<form method="POST" action={featureModalMode === 'create' ? '?/createFeatureDefinition' : '?/updateFeatureDefinition'} use:enhance onsubmit={closeFeatureModal}>
				{#if featureModalMode === 'edit' && editingFeature.id}
					<input type="hidden" name="id" value={editingFeature.id} />
				{/if}
				<div class="space-y-3">
					{#if featureModalMode === 'create'}
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Anahtar *</label>
							<input type="text" name="feature_key" bind:value={editingFeature.feature_key} required placeholder="örn: salon_sayisi" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
						</div>
					{/if}
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Etiket</label>
						<input type="text" name="feature_label" bind:value={editingFeature.feature_label} placeholder="örn: Salon Sayısı" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
						<input type="text" name="feature_desc" bind:value={editingFeature.feature_desc} placeholder="Açıklama" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
					</div>
				</div>
				<div class="flex gap-2 mt-4">
					<button type="button" onclick={closeFeatureModal} class="flex-1 px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
					<button type="submit" class="flex-1 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700">
						{featureModalMode === 'create' ? 'Ekle' : 'Güncelle'}
					</button>
				</div>
			</form>
			<button onclick={closeFeatureModal} class="w-full mt-2 px-4 py-2 text-sm text-gray-500 hover:text-gray-700">Kapat</button>
		</div>
	</div>
{/if}

<!-- CONFIRM MODAL -->
{#if confirmModal.type}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-sm mx-4">
			<h3 class="text-lg font-semibold text-gray-800 mb-2">{confirmModal.title}</h3>
			<p class="text-gray-600 mb-4">{confirmModal.message}</p>
			<div class="flex gap-3 justify-end">
				<button type="button" onclick={closeConfirmModal} class="px-4 py-2 text-sm text-gray-600 hover:text-gray-800">İptal</button>
				<form method="POST" action={getConfirmAction()} use:enhance onsubmit={closeConfirmModal}>
					{#if confirmModal.type === 'toggleActive'}
						{@const plan = data.plans.find(p => p.id === confirmModal.id)}
						<input type="hidden" name="id" value={confirmModal.id ?? 0} />
						<input type="hidden" name="is_active" value={plan ? String(plan.is_active) : 'true'} />
					{:else}
						<input type="hidden" name="id" value={confirmModal.id ?? 0} />
					{/if}
					<button type="submit" class="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700">Onayla</button>
				</form>
			</div>
		</div>
	</div>
{/if}