// @ts-nocheck
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';

export const load = async ({ parent }: Parameters<PageServerLoad>[0]) => {
	const { user } = await parent();

	// Get real user data from database
	const dbUser = await prisma.users.findUnique({
		where: { id: user.id }
	});

	if (!dbUser) {
		return { user: null };
	}

	return {
		user: {
			id: dbUser.id,
			name: dbUser.name,
			tel_no: dbUser.tel_no,
			slug_code: dbUser.slug_code,
			url: dbUser.url,
			is_active: dbUser.is_active,
			created_at: dbUser.created_at,
			updated_at: dbUser.updated_at
		}
	};
};