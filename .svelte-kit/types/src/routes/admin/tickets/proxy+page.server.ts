// @ts-nocheck
import type { PageServerLoad, Actions } from './$types';
import { fail } from '@sveltejs/kit';
import { prisma } from '$lib/server/prisma';

export const load = async () => {
	const tickets = await prisma.support_requests.findMany({
		include: {
			users: { select: { name: true, tel_no: true } }
		},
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
			updated_at: t.updated_at,
			user_name: t.users?.name || 'Bilinmeyen'
		}))
	};
};

export const actions = {
	updateStatus: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const status = formData.get('status') as string;

		if (!id || !status) {
			return fail(400, { error: 'ID ve durum zorunludur' });
		}

		try {
			await prisma.support_requests.update({
				where: { id: parseInt(id) },
				data: { status: status as any }
			});
			return { success: true };
		} catch (e) {
			return fail(500, { error: 'Durum güncellenemedi' });
		}
	}
};;null as any as PageServerLoad;;null as any as Actions;