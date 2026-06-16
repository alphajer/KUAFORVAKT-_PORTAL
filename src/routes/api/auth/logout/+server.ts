// POST /api/auth/logout
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { logout } from '$lib/server/auth/services/auth.service';

export const POST: RequestHandler = async ({ cookies }) => {
	try {
		const token = cookies.get('session_token');

		if (token) {
			await logout(token);
		}

		// Clear cookie
		cookies.delete('session_token', { path: '/' });

		return json({ success: true });
	} catch (e: any) {
		console.error('[logout]', e);
		return json({ success: false, error: 'Sunucu hatası' }, { status: 500 });
	}
};