// Token utilities for authentication
import crypto from 'crypto';

/**
 * Generate a random session token (32 bytes = 64 hex chars)
 */
export function generateSessionToken(): string {
	return crypto.randomBytes(32).toString('hex');
}

/**
 * Hash a session token with SHA256
 */
export function hashToken(token: string): string {
	return crypto.createHash('sha256').update(token).digest('hex');
}

/**
 * Hash an OTP code with SHA256
 */
export function hashOtp(otp: string): string {
	return crypto.createHash('sha256').update(otp).digest('hex');
}

/**
 * Generate a 6-digit OTP code
 */
export function generateOtp(): string {
	return String(Math.floor(100000 + Math.random() * 900000));
}

/**
 * Validate phone number format (Turkish mobile)
 */
export function validatePhone(phone: string): boolean {
	// Remove any spaces or dashes
	const cleaned = phone.replace(/[\s-]/g, '');
	// Turkish mobile: 05xxxxxxxxx (11 digits starting with 5)
	return /^5\d{9}$/.test(cleaned);
}

/**
 * Normalize phone to 5xxxxxxxxx format (remove leading 0)
 */
export function normalizePhone(phone: string): string {
	const cleaned = phone.replace(/[\s-]/g, '');
	if (cleaned.startsWith('0')) {
		return cleaned.slice(1);
	}
	return cleaned;
}