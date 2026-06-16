// Auth Test Helpers
import { hashOtp, generateOtp, normalizePhone } from '../../src/lib/server/auth/utils/token';
import { getPrisma } from '../../prisma/singleton';

/**
 * Create a test OTP in the database
 * Returns the plain OTP code for verification
 */
export async function createTestOtp(phone: string): Promise<string> {
	const plainOtp = generateOtp();
	const hashedOtp = hashOtp(plainOtp);
	const expiresAt = new Date(Date.now() + 60 * 1000); // 60 seconds

	const prisma = getPrisma();
	await prisma.sms_otps.create({
		data: {
			phone: normalizePhone(phone),
			otp_code_hash: hashedOtp,
			expires_at: expiresAt.toISOString(),
			is_used: false,
			attempt_count: 0
		}
	});

	return plainOtp;
}

/**
 * Get the latest OTP record for a phone
 */
export async function getLatestOtp(phone: string) {
	const prisma = getPrisma();
	return prisma.sms_otps.findFirst({
		where: { phone: normalizePhone(phone) },
		orderBy: { created_at: 'desc' }
	});
}

/**
 * Create a test session for a user
 */
export async function createTestSession(userId: bigint, userType: 'admin' | 'user') {
	const { createUserSession } = await import('../../src/lib/server/auth/services/session.service');
	const prisma = getPrisma();

	// Get the user to find their phone
	const user = userType === 'admin'
		? await prisma.admins.findUnique({ where: { id: userId } })
		: await prisma.users.findUnique({ where: { id: userId } });

	if (!user) {
		throw new Error(`User not found: ${userType}:${userId}`);
	}

	const session = await createUserSession(userId, userType, 30);
	return session;
}

/**
 * Revoke all sessions for a user
 */
export async function revokeAllUserSessions(userId: bigint, userType: 'admin' | 'user') {
	const prisma = getPrisma();
	await prisma.sessions.updateMany({
		where: {
			user_id: userId,
			user_type: userType.toUpperCase() as 'ADMIN' | 'USER'
		},
		data: { is_revoked: true }
	});
}

/**
 * Clean up all OTP records
 */
export async function cleanupOtps() {
	const prisma = getPrisma();
	await prisma.sms_otps.deleteMany({});
}

/**
 * Clean up all sessions
 */
export async function cleanupSessions() {
	const prisma = getPrisma();
	await prisma.sessions.deleteMany({});
}
