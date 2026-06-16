// GET /api/auth/me
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { validateSession } from '$lib/server/auth/services/auth.service';

export const GET: RequestHandler = async ({ cookies }) => {
	try {
		const token = cookies.get('session_token');

		if (!token) {
			return json({ success: false, authenticated: false });
		}

		const result = await validateSession(token);

		if (!result.valid) {
			return json({ success: false, authenticated: false });
		}

		return json({
			success: true,
			authenticated: true,
			user: result.user,
		});
	} catch (e: any) {
		console.error('[me]', e);
		return json({ success: false, error: 'Sunucu hatası' }, { status: 500 });
	}
};