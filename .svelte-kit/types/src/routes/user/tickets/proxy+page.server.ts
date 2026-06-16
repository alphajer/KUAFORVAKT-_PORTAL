// @ts-nocheck
import type { PageServerLoad, Actions } from './$types';
import { fail } from '@sveltejs/kit';
import { prisma } from '$lib/server/prisma';

export const load = async ({ parent }: Parameters<PageServerLoad>[0]) => {
	const { user } = await parent();

	// Get real ticket data from database
	const tickets = await prisma.support_requests.findMany({
		where: { user_id: user.id },
		orderBy: { created_at: 'desc' }
	});

	return {
		tickets: tickets.map((t) => ({
			id: t.id,
			user_id: t.user_id,
			title: t.title,
			body: t.body,
			request_type: t.request_type,
			status: t.status,
			priority: t.priority,
			created_at: t.created_at,
			updated_at: t.updated_at
		}))
	};
};

export const actions = {
	createTicket: async ({ request, locals }: import('./$types').RequestEvent) => {
		if (!locals.user) {
			return fail(401, { error: 'Giriş yapmanız gerekiyor' });
		}

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const body = formData.get('body') as string;
		const request_type = formData.get('request_type') as 'subscription' | 'payment' | 'technical' | 'other';
		const priority = formData.get('priority') as 'low' | 'medium' | 'high';

		if (!title || !body) {
			return fail(400, { error: 'Başlık ve mesaj zorunludur' });
		}

		try {
			await prisma.support_requests.create({
				data: {
					user_id: locals.user.id,
					title,
					body,
					request_type: request_type || 'other',
					priority: priority || 'medium'
				}
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Talep oluşturulamadı' });
		}
	}
};;null as any as Actions;