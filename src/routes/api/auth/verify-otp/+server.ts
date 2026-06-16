// POST /api/auth/verify-otp
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { verifyOtpAndLogin } from '$lib/server/auth/services/auth.service';
import { validatePhone, normalizePhone } from '$lib/server/auth/utils/token';

export const POST: RequestHandler = async ({ request, cookies }) => {
	try {
		const body = await request.json();
		const { phone, otp } = body;

		if (!phone || !otp) {
			return json({ success: false, error: 'Telefon ve kod zorunlu' }, { status: 400 });
		}

		// Validate and normalize phone
		if (!validatePhone(phone)) {
			return json(
				{ success: false, error: 'Geçersiz telefon formatı' },
				{ status: 400 }
			);
		}

		const normalizedPhone = normalizePhone(phone);
		const result = await verifyOtpAndLogin(normalizedPhone, otp);

		if (!result.success) {
			return json({ success: false, error: result.error }, { status: 401 });
		}

		// Set session cookie
		cookies.set('session_token', result.sessionToken, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: false, // TODO: true in production
			maxAge: result.expiresIn,
		});

		return json({
			success: true,
			user: result.user,
		});
	} catch (e: any) {
		console.error('[verify-otp]', e);
		return json({ success: false, error: 'Sunucu hatası' }, { status: 500 });
	}
};