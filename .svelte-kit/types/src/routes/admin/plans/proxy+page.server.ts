// @ts-nocheck
import type { PageServerLoad, Actions } from './$types';
import { prisma } from '$lib/server/prisma';
import { fail } from '@sveltejs/kit';

export const load = async () => {
	const [plans, featureDefinitions, planFeatureMap] = await Promise.all([
		prisma.plans.findMany({
			orderBy: { id: 'asc' }
		}),
		prisma.feature_definitions.findMany({
			orderBy: { sort_order: 'asc' }
		}),
		prisma.plan_feature_map.findMany({
			include: {
				plans: { select: { name: true } },
				feature_definitions: true
			},
			orderBy: { plan_id: 'asc' }
		})
	]);

	// Convert Decimal fields to plain numbers
	const serializedPlans = plans.map((plan) => ({
		...plan,
		price_monthly: Number(plan.price_monthly),
		price_yearly: Number(plan.price_yearly)
	}));

	return {
		plans: serializedPlans,
		featureDefinitions,
		planFeatureMap
	};
};

export const actions = {
	// Plan CRUD
	createPlan: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const name = formData.get('name') as string;
		const slug = formData.get('slug') as string;
		const price_monthly = formData.get('price_monthly') as string;
		const price_yearly = formData.get('price_yearly') as string;
		const description = formData.get('description') as string;
		const feature_ids = formData.getAll('feature_ids') as string[];

		if (!name || !slug || !price_monthly || !price_yearly) {
			return fail(400, { error: 'Tüm alanlar zorunludur' });
		}

		try {
			const plan = await prisma.plans.create({
				data: {
					name,
					slug,
					price_monthly: parseFloat(price_monthly),
					price_yearly: parseFloat(price_yearly),
					description: description || null,
					is_active: true
				}
			});

			// Create plan-feature mappings
			if (feature_ids.length > 0) {
				await prisma.plan_feature_map.createMany({
					data: feature_ids.map((fid) => ({
						plan_id: plan.id,
						feature_id: parseInt(fid),
						is_enabled: true
					}))
				});
			}

			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Plan oluşturulamadı' });
		}
	},

	updatePlan: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const name = formData.get('name') as string;
		const slug = formData.get('slug') as string;
		const price_monthly = formData.get('price_monthly') as string;
		const price_yearly = formData.get('price_yearly') as string;
		const description = formData.get('description') as string;
		const feature_ids = formData.getAll('feature_ids') as string[];

		if (!id || !name || !slug || !price_monthly || !price_yearly) {
			return fail(400, { error: 'Tüm alanlar zorunludur' });
		}

		try {
			await prisma.plans.update({
				where: { id: parseInt(id) },
				data: {
					name,
					slug,
					price_monthly: parseFloat(price_monthly),
					price_yearly: parseFloat(price_yearly),
					description: description || null
				}
			});

			// Replace plan-feature mappings
			if (feature_ids.length > 0) {
				await prisma.plan_feature_map.deleteMany({ where: { plan_id: parseInt(id) } });
				await prisma.plan_feature_map.createMany({
					data: feature_ids.map((fid) => ({
						plan_id: parseInt(id),
						feature_id: parseInt(fid),
						is_enabled: true
					}))
				});
			} else {
				await prisma.plan_feature_map.deleteMany({ where: { plan_id: parseInt(id) } });
			}

			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Plan güncellenemedi' });
		}
	},

	toggleActive: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const is_active = formData.get('is_active') === 'true';

		try {
			await prisma.plans.update({
				where: { id: parseInt(id) },
				data: { is_active: !is_active }
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Plan durumu güncellenemedi' });
		}
	},

	deletePlan: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;

		try {
			await prisma.plan_feature_map.deleteMany({ where: { plan_id: parseInt(id) } });
			await prisma.plans.delete({ where: { id: parseInt(id) } });
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Plan silinemedi' });
		}
	},

	// Feature Definition CRUD
	createFeatureDefinition: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const feature_key = formData.get('feature_key') as string;
		const feature_label = formData.get('feature_label') as string;
		const feature_desc = formData.get('feature_desc') as string;

		if (!feature_key) {
			return fail(400, { error: 'Özellik anahtarı zorunludur' });
		}

		try {
			await prisma.feature_definitions.create({
				data: {
					feature_key,
					feature_label: feature_label || feature_key,
					feature_desc: feature_desc || null,
					sort_order: 0
				}
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Özellik oluşturulamadı' });
		}
	},

	updateFeatureDefinition: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const feature_label = formData.get('feature_label') as string;
		const feature_desc = formData.get('feature_desc') as string;

		if (!id) {
			return fail(400, { error: 'ID zorunludur' });
		}

		try {
			await prisma.feature_definitions.update({
				where: { id: parseInt(id) },
				data: {
					feature_label: feature_label || '',
					feature_desc: feature_desc || null
				}
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Özellik güncellenemedi' });
		}
	},

	deleteFeatureDefinition: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;

		try {
			await prisma.plan_feature_map.deleteMany({ where: { feature_id: parseInt(id) } });
			await prisma.feature_definitions.delete({ where: { id: parseInt(id) } });
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Özellik silinemedi' });
		}
	},

	// Plan-Feature Map (toggle feature for a plan)
	toggleFeatureForPlan: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const plan_id = formData.get('plan_id') as string;
		const feature_id = formData.get('feature_id') as string;
		const is_enabled = formData.get('is_enabled') === 'true';

		if (!plan_id || !feature_id) {
			return fail(400, { error: 'Plan ve özellik seçimi zorunludur' });
		}

		try {
			const existing = await prisma.plan_feature_map.findFirst({
				where: {
					plan_id: parseInt(plan_id),
					feature_id: parseInt(feature_id)
				}
			});

			if (existing) {
				await prisma.plan_feature_map.update({
					where: { id: existing.id },
					data: { is_enabled: !is_enabled }
				});
			} else {
				await prisma.plan_feature_map.create({
					data: {
						plan_id: parseInt(plan_id),
						feature_id: parseInt(feature_id),
						is_enabled: true
					}
				});
			}
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Özellik toggle edilemedi' });
		}
	}
};;null as any as PageServerLoad;;null as any as Actions;