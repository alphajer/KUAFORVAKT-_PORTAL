// @ts-nocheck
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';

export const load = async ({ parent }: Parameters<PageServerLoad>[0]) => {
	const { user } = await parent();

	// Get real payment data from database
	const payments = await prisma.payments.findMany({
		where: { user_id: user.id },
		orderBy: { created_at: 'desc' }
	});

	return {
		payments: payments.map((p) => ({
			id: p.id,
			user_id: p.user_id,
			amount: Number(p.amount),
			currency: p.currency,
			payment_type: p.payment_type,
			payment_status: p.payment_status,
			payment_method: p.payment_method,
			card_last_four: p.card_last_four,
			received_by: p.received_by,
			billing_period: p.billing_period,
			period_start: p.period_start,
			period_end: p.period_end,
			notes: p.notes,
			created_at: p.created_at
		}))
	};
};