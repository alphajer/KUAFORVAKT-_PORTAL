// @ts-nocheck
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';

export const load = async () => {
	const [
		totalUsers,
		activeUsers,
		activeSubscriptions,
		openTickets,
		highPriorityTickets,
		recentSubscriptions,
		recentTickets
	] = await Promise.all([
		prisma.users.count(),
		prisma.users.count({ where: { is_active: true } }),
		prisma.subscriptions.count({ where: { status: 'active' } }),
		prisma.support_requests.count({ where: { status: 'open' } }),
		prisma.support_requests.count({ where: { status: 'open', priority: 'high' } }),
		prisma.subscriptions.findMany({
			take: 5,
			orderBy: { created_at: 'desc' },
			include: {
				users: { select: { id: true, name: true, tel_no: true } },
				plans: { select: { id: true, name: true, slug: true } }
			}
		}),
		prisma.support_requests.findMany({
			take: 5,
			orderBy: { created_at: 'desc' },
			include: {
				users: { select: { id: true, name: true } }
			}
		})
	]);

	// Calculate this month's payment total
	const startOfMonth = new Date();
	startOfMonth.setDate(1);
	startOfMonth.setHours(0, 0, 0, 0);

	const thisMonthPayments = await prisma.payments.aggregate({
		_sum: { amount: true },
		where: {
			payment_status: 'completed',
			created_at: { gte: startOfMonth.toISOString() }
		}
	});

	return {
		stats: {
			totalUsers,
			activeUsers,
			activeSubscriptions,
			openTickets,
			highPriorityTickets,
			thisMonthPayments: thisMonthPayments._sum.amount ? Number(thisMonthPayments._sum.amount) : 0
		},
		recentSubscriptions: recentSubscriptions.map((sub) => ({
			id: sub.id,
			user_id: sub.user_id,
			plan_id: sub.plan_id,
			status: sub.status,
			billing_period: sub.billing_period,
			price_paid: Number(sub.price_paid),
			started_at: sub.started_at,
			expires_at: sub.expires_at,
			created_at: sub.created_at,
			user_name: sub.users?.name || 'Bilinmeyen',
			plan_name: sub.plans?.name || 'Bilinmeyen'
		})),
		recentTickets: recentTickets.map((ticket) => ({
			id: ticket.id,
			user_id: ticket.user_id,
			title: ticket.title,
			body: ticket.body,
			request_type: ticket.request_type,
			status: ticket.status,
			priority: ticket.priority,
			created_at: ticket.created_at,
			user_name: ticket.users?.name || 'Bilinmeyen'
		}))
	};
};
;null as any as PageServerLoad;