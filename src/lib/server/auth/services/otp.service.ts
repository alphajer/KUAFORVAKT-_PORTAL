// OTP Service - OTP generation, validation and rate limiting
import {
	createOtp,
	findLatestOtpByPhone,
	markOtpAsUsed,
	incrementAttemptCount,
	invalidateActiveOtpsForPhone,
} from '$lib/server/auth/repositories/otp.repository';
import { generateOtp, hashOtp } from '$lib/server/auth/utils/token';
import { sendSms } from '$lib/server/sms/mesajpaneli.api';
import { fromDBToZonedDateTime, nowUTC3 } from '$lib/server/temporal';
import { prisma } from '$lib/server/prisma';

const OTP_VALID_MINUTES = 5;
const MAX_ATTEMPTS = 5;
const isDev = process.env.NODE_ENV !== 'production';
const RATE_LIMIT_SECONDS = isDev ? 0 : 60;

interface SendOtpResult {
	success: boolean;
	message: string;
	expiresIn?: number;
}

interface VerifyOtpResult {
	success: boolean;
	reason?: string;
}

/**
 * Send OTP to phone number
 */
export async function sendOtpToPhone(phone: string): Promise<SendOtpResult> {
	// Check rate limit - find the latest OTP
	const latestOtp = await findLatestOtpByPhone(phone);

	if (latestOtp && !latestOtp.is_used) {
		const otpTime = fromDBToZonedDateTime(latestOtp.created_at || '');
		const now = nowUTC3();
		const diff = now.until(otpTime, { largestUnit: 'seconds' }).seconds;

		if (RATE_LIMIT_SECONDS > 0 && diff < RATE_LIMIT_SECONDS) {
			return {
				success: false,
				message: `Çok fazla istek. ${RATE_LIMIT_SECONDS - diff} saniye bekleyin.`,
			};
		}
	}

	// Invalidate any existing active OTPs for this phone
	await invalidateActiveOtpsForPhone(phone);

	// Generate new OTP
	const otp = generateOtp();
	await createOtp({ phone, otp, ttlMinutes: OTP_VALID_MINUTES });

	// Send SMS
	const message = `Giriş kodunuz: ${otp}. Bu kod ${OTP_VALID_MINUTES} dakika geçerlidir.`;
	try {
		await sendSms(phone, message);
	} catch (e) {
		return { success: false, message: 'SMS gönderilemedi, lütfen tekrar deneyin' };
	}

	return {
		success: true,
		message: 'SMS gönderildi',
		expiresIn: OTP_VALID_MINUTES * 60,
	};
}

/**
 * Verify OTP code
 */
export async function verifyOtpCode(phone: string, code: string): Promise<VerifyOtpResult> {
	// Validate code format (6 digits)
	if (!/^\d{6}$/.test(code)) {
		return { success: false, reason: 'invalid_format' };
	}

	// Find the latest OTP for this phone
	const otpRecord = await findLatestOtpByPhone(phone);

	if (!otpRecord) {
		return { success: false, reason: 'no_otp_found' };
	}

	// Check if already used
	if (otpRecord.is_used) {
		return { success: false, reason: 'otp_already_used' };
	}

	// Check expiration
	const expiresAt = fromDBToZonedDateTime(otpRecord.expires_at);
	const now = nowUTC3();
	if (Temporal.Instant.compare(expiresAt.toInstant(), now.toInstant()) < 0) {
		return { success: false, reason: 'otp_expired' };
	}

	// Check attempt count
	if (otpRecord.attempt_count >= MAX_ATTEMPTS) {
		return { success: false, reason: 'too_many_attempts' };
	}

	// Increment attempt count
	await incrementAttemptCount(otpRecord.id);

	// Verify the code
	const codeHash = hashOtp(code);
	if (codeHash !== otpRecord.otp_code_hash) {
		return { success: false, reason: 'invalid_code' };
	}

	// Mark OTP as used
	await markOtpAsUsed(otpRecord.id);

	return { success: true };
}