// POST /api/auth/admin-send-otp - Admin OTP
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { sendOtp } from '$lib/server/auth/services/auth.service';
import { validatePhone, normalizePhone } from '$lib/server/auth/utils/token';
import { prisma } from '$lib/server/prisma';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();
		const { phone } = body;

		if (!phone) {
			return json({ success: false, error: 'Telefon numarası zorunlu' }, { status: 400 });
		}

		if (!validatePhone(phone)) {
			return json(
				{ success: false, error: 'Geçersiz telefon formatı. Örnek: 53xxxxxxxxx' },
				{ status: 400 }
			);
		}

		const normalizedPhone = normalizePhone(phone);

		// Sadece admins tablosuna bak
		const admin = await prisma.admins.findFirst({ where: { tel_no: normalizedPhone } });
		if (!admin) {
			return json(
				{ success: false, error: 'Bu telefon numarası sistem yöneticisi olarak kayıtlı değil' },
				{ status: 404 }
			);
		}

		const result = await sendOtp(normalizedPhone);

		if (!result.success) {
			return json({ success: false, error: result.error }, { status: 429 });
		}

		return json({
			success: true,
			message: 'SMS gönderildi',
			expiresIn: result.expiresIn,
		});
	} catch (e: any) {
		console.error('[admin-send-otp]', e);
		return json({ success: false, error: 'Sunucu hatası' }, { status: 500 });
	}
};
