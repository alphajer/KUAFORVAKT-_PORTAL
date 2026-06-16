// Auth Service - Main authentication coordination
import { sendOtpToPhone, verifyOtpCode } from '$lib/server/auth/services/otp.service';
import { createUserSession, validateSessionToken, logoutSession } from '$lib/server/auth/services/session.service';
import { prisma } from '$lib/server/prisma';
import type { User, Admin } from '@prisma/client';

interface AuthResult {
	success: boolean;
	user?: {
		id: string;
		name: string;
		role: 'admin' | 'user';
		tel_no?: string | null;
	};
	sessionToken?: string;
	expiresIn?: number;
	error?: string;
}

/**
 * Send OTP to a phone number
 */
export async function sendOtp(phone: string): Promise<AuthResult> {
	try {
		const result = await sendOtpToPhone(phone);
		return {
			success: result.success,
			error: result.success ? undefined : result.message,
		};
	} catch (e: any) {
		return {
			success: false,
			error: e?.message || 'SMS gönderilemedi',
		};
	}
}

/**
 * Verify OTP and create session
 */
export async function verifyOtpAndLogin(
	phone: string,
	otp: string
): Promise<AuthResult> {
	// Verify OTP
	const verifyResult = await verifyOtpCode(phone, otp);
	if (!verifyResult.success) {
		const errorMessages: Record<string, string> = {
			no_otp_found: 'Geçerli bir kod bulunamadı. Lütfen yeni kod talep edin.',
			otp_expired: 'Kod süresi dolmuş. Lütfen yeni kod talep edin.',
			otp_already_used: 'Bu kod daha önce kullanılmış.',
			invalid_code: 'Geçersiz kod',
			invalid_format: 'Kod 6 rakamdan oluşmalıdır',
			too_many_attempts: 'Çok fazla deneme. Lütfen yeni kod talep edin.',
		};
		return {
			success: false,
			error: errorMessages[verifyResult.reason || ''] || 'Doğrulama başarısız',
		};
	}

	// Find user by phone - check both admins and users
	const admin = await prisma.admins.findFirst({
		where: { tel_no: phone },
	});

	let userType: 'admin' | 'user';
	let user: any;

	if (admin) {
		userType = 'admin';
		user = admin;
	} else {
		user = await prisma.users.findFirst({
			where: { tel_no: phone },
		});
		userType = 'user';
	}

	if (!user) {
		return {
			success: false,
			error: 'Bu telefon numarası ile kayıtlı kullanıcı bulunamadı',
		};
	}

	// Create session
	const session = await createUserSession(user.id, userType);

	return {
		success: true,
		user: {
			id: String(user.id),
			name: user.name,
			role: userType,
			tel_no: user.tel_no || undefined,
		},
		sessionToken: session.token,
		expiresIn: session.expiresIn,
	};
}

/**
 * Validate current session
 */
export async function validateSession(
	token: string
): Promise<{ valid: boolean; user?: any; session?: any }> {
	const result = await validateSessionToken(token);

	if (!result.valid || !result.session) {
		return { valid: false };
	}

	// Get user info
	let user: any = null;
	if (result.session.userType === 'user') {
		user = await prisma.users.findUnique({
			where: { id: result.session.userId },
			select: { id: true, name: true, tel_no: true },
		});
	} else if (result.session.userType === 'admin') {
		user = await prisma.admins.findUnique({
			where: { id: result.session.userId },
			select: { id: true, name: true },
		});
	}

	if (!user) {
		return { valid: false };
	}

	return {
		valid: true,
		user: {
			id: String(user.id),
			name: user.name,
			role: result.session.userType,
			tel_no: user.tel_no || undefined,
		},
		session: result.session,
	};
}

/**
 * Logout
 */
export async function logout(token: string): Promise<boolean> {
	return logoutSession(token);
}

/**
 * Login as admin (for testing/development)
 */
export async function loginAsAdmin(adminId: bigint): Promise<AuthResult> {
	const admin = await prisma.admins.findUnique({
		where: { id: adminId },
	});

	if (!admin) {
		return {
			success: false,
			error: 'Admin not found',
		};
	}

	const session = await createUserSession(admin.id, 'admin');

	return {
		success: true,
		user: {
			id: String(admin.id),
			name: admin.name,
			role: 'admin',
		},
		sessionToken: session.token,
		expiresIn: session.expiresIn,
	};
}