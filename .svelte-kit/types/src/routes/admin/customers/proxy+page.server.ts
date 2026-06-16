// @ts-nocheck
import type { PageServerLoad, Actions } from './$types';
import { fail } from '@sveltejs/kit';
import { prisma } from '$lib/server/prisma';

export const load = async () => {
	const [users, subscriptions, plans] = await Promise.all([
		prisma.users.findMany({
			orderBy: { created_at: 'desc' }
		}),
		prisma.subscriptions.findMany({
			orderBy: { created_at: 'desc' }
		}),
		prisma.plans.findMany({
			where: { is_active: true },
			orderBy: { id: 'asc' }
		})
	]);

	return {
		users: users.map((u) => ({
			id: u.id,
			name: u.name,
			tel_no: u.tel_no,
			slug_code: u.slug_code,
			url: u.url,
			is_active: u.is_active,
			created_at: u.created_at,
			updated_at: u.updated_at
		})),
		subscriptions: subscriptions.map((s) => ({
			id: s.id,
			user_id: s.user_id,
			plan_id: s.plan_id,
			status: s.status,
			billing_period: s.billing_period,
			price_paid: Number(s.price_paid),
			started_at: s.started_at,
			expires_at: s.expires_at,
			created_at: s.created_at
		})),
		plans: plans.map((p) => ({
			id: p.id,
			name: p.name,
			slug: p.slug,
			price_monthly: Number(p.price_monthly),
			price_yearly: Number(p.price_yearly),
			is_active: p.is_active
		}))
	};
};

export const actions = {
	createUser: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const name = formData.get('name') as string;
		const tel_no = formData.get('tel_no') as string;
		const slug_code = formData.get('slug_code') as string;
		const url = formData.get('url') as string;

		if (!name || !tel_no) {
			return fail(400, { error: 'Ad ve telefon zorunludur' });
		}

		try {
			await prisma.users.create({
				data: {
					name,
					tel_no,
					slug_code: slug_code || null,
					url: url || null,
					is_active: true
				}
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Kullanıcı oluşturulamadı' });
		}
	},

	updateUser: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const name = formData.get('name') as string;
		const tel_no = formData.get('tel_no') as string;
		const slug_code = formData.get('slug_code') as string;
		const url = formData.get('url') as string;
		const is_active = formData.get('is_active') === 'true';

		if (!id || !name || !tel_no) {
			return fail(400, { error: 'ID, ad ve telefon zorunludur' });
		}

		try {
			await prisma.users.update({
				where: { id: BigInt(id) },
				data: {
					name,
					tel_no,
					slug_code: slug_code || null,
					url: url || null,
					is_active
				}
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Kullanıcı güncellenemedi' });
		}
	},

	deleteUser: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;

		if (!id) {
			return fail(400, { error: 'ID zorunludur' });
		}

		try {
			await prisma.subscriptions.deleteMany({ where: { user_id: BigInt(id) } });
			await prisma.users.delete({ where: { id: BigInt(id) } });
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Kullanıcı silinemedi' });
		}
	},

	createSubscription: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const user_id = formData.get('user_id') as string;
		const plan_id = formData.get('plan_id') as string;
		const billing_period = formData.get('billing_period') as string;
		const started_at = formData.get('started_at') as string;

		if (!user_id || !plan_id || !billing_period) {
			return fail(400, { error: 'Tüm alanlar zorunludur' });
		}

		try {
			// Calculate expires_at based on billing period
			const start = started_at ? new Date(started_at) : new Date();
			const expires = new Date(start);
			if (billing_period === 'yearly') {
				expires.setFullYear(expires.getFullYear() + 1);
			} else {
				expires.setMonth(expires.getMonth() + 1);
			}

			await prisma.subscriptions.create({
				data: {
					user_id: BigInt(user_id),
					plan_id: parseInt(plan_id),
					status: 'active',
					billing_period: billing_period as 'monthly' | 'yearly',
					price_paid: 0,
					started_at: start.toISOString(),
					expires_at: expires.toISOString()
				}
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Abonelik oluşturulamadı' });
		}
	},

	createPayment: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const user_id = formData.get('user_id') as string;
		const subscription_id = formData.get('subscription_id') as string;
		const payment_type = formData.get('payment_type') as string;
		const amount = formData.get('amount') as string;
		const received_by = formData.get('received_by') as string;
		const notes = formData.get('notes') as string;
		const extend_days = parseInt(formData.get('extend_days') as string) || 0;

		if (!user_id || !payment_type) {
			return fail(400, { error: 'Kullanıcı ve ödeme türü zorunludur' });
		}

		try {
			// Create payment record
			await prisma.payments.create({
				data: {
					user_id: BigInt(user_id),
					subscription_id: subscription_id ? BigInt(subscription_id) : BigInt(0),
					amount: parseFloat(amount) || 0,
					payment_type: payment_type as 'online' | 'cash',
					payment_status: 'completed',
					payment_method: payment_type === 'online' ? 'iyzico' : 'cash',
					received_by: received_by || null,
					notes: notes || null,
					billing_period: billing_period || null,
					period_start: new Date().toISOString(),
					period_end: new Date().toISOString()
				}
			});

			// If cash payment and extend_days > 0, extend subscription
			if (payment_type === 'cash' && extend_days > 0 && subscription_id) {
				const sub = await prisma.subscriptions.findUnique({
					where: { id: BigInt(subscription_id) }
				});
				if (sub) {
					const currentExpires = new Date(sub.expires_at);
					currentExpires.setDate(currentExpires.getDate() + extend_days);
					await prisma.subscriptions.update({
						where: { id: BigInt(subscription_id) },
						data: { expires_at: currentExpires.toISOString() }
					});
				}
			}

			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Ödeme kaydedilemedi' });
		}
	},

	toggleUserActive: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const is_active = formData.get('is_active') === 'true';

		if (!id) {
			return fail(400, { error: 'ID zorunludur' });
		}

		try {
			await prisma.users.update({
				where: { id: BigInt(id) },
				data: { is_active: !is_active }
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Durum güncellenemedi' });
		}
	}
};;null as any as PageServerLoad;;null as any as Actions;