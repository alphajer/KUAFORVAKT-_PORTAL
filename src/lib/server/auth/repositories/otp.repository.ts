// OTP Repository - DB operations for OTP records
import { prisma } from '$lib/server/prisma';
import { hashOtp } from '$lib/server/auth/utils/token';
import { toDBString, addDurationToNow, nowUTC3 } from '$lib/server/temporal';

export interface CreateOtpParams {
	phone: string;
	otp: string;
	ttlMinutes?: number;
}

export interface OtpRecord {
	id: bigint;
	phone: string;
	otp_code_hash: string;
	expires_at: string;
	is_used: boolean;
	attempt_count: number;
	created_at: string | null;
}

/**
 * Create a new OTP record
 */
export async function createOtp({ phone, otp, ttlMinutes = 5 }: CreateOtpParams): Promise<void> {
	const otpHash = hashOtp(otp);
	const expiresAt = addDurationToNow({ minutes: ttlMinutes });

	await prisma.sms_otps.create({
		data: {
			phone,
			otp_code_hash: otpHash,
			expires_at: toDBString(expiresAt),
			is_used: false,
			attempt_count: 0,
			created_at: toDBString(nowUTC3()),
		},
	});
}

/**
 * Find the latest OTP for a phone number
 */
export async function findLatestOtpByPhone(phone: string): Promise<OtpRecord | null> {
	const result = await prisma.sms_otps.findFirst({
		where: { phone },
		orderBy: { id: 'desc' },
	});

	return result as OtpRecord | null;
}

/**
 * Mark an OTP as used
 */
export async function markOtpAsUsed(id: bigint): Promise<void> {
	await prisma.sms_otps.update({
		where: { id },
		data: { is_used: true },
	});
}

/**
 * Increment attempt count
 */
export async function incrementAttemptCount(id: bigint): Promise<void> {
	await prisma.sms_otps.update({
		where: { id },
		data: { attempt_count: { increment: 1 } },
	});
}

/**
 * Invalidate all active OTPs for a phone
 */
export async function invalidateActiveOtpsForPhone(phone: string): Promise<void> {
	await prisma.sms_otps.updateMany({
		where: {
			phone,
			is_used: false,
		},
		data: {
			is_used: true, // Mark as used so they can't be used again
		},
	});
}

/**
 * Delete expired OTPs (cleanup)
 */
export async function deleteExpiredOtps(): Promise<number> {
	const now = toDBString(nowUTC3());
	const result = await prisma.sms_otps.deleteMany({
		where: {
			expires_at: { lt: now },
			is_used: true,
		},
	});
	return result.count;
}