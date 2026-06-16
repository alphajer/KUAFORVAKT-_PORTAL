// PHASE 1.3: Auth API Endpoint Tests (Direct Service Calls)
// Tests the auth service functions directly without HTTP
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { seedTestUser, seedTestAdmin, cleanupAllTestData } from '../helpers/db';
import { createTestOtp } from '../helpers/auth';
import { sendOtp, verifyOtpAndLogin, validateSession, logout } from '../../src/lib/server/auth/services/auth.service';
import { createUserSession } from '../../src/lib/server/auth/services/session.service';

describe('1.3 Auth API Endpoint Tests (Direct)', () => {
	beforeEach(async () => {
		await cleanupAllTestData();
	});

	afterEach(async () => {
		// Cleanup after each test
	});

	describe('sendOtp Service', () => {
		it('sendOtp() returns success for registered user phone', async () => {
			await seedTestUser({ tel_no: '5321234567' });
			const result = await sendOtp('5321234567');
			expect(result.success).toBe(true);
		});

		it('sendOtp() returns error for unregistered phone', async () => {
			const result = await sendOtp('5329999999');
			expect(result.success).toBe(false);
			expect(result.error).toContain('kayıtlı değil');
		});
	});

	describe('verifyOtpAndLogin Service', () => {
		it('verifyOtpAndLogin() returns session for valid OTP', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			const otp = await createTestOtp('5321234567');
			const result = await verifyOtpAndLogin('5321234567', otp);
			expect(result.success).toBe(true);
			expect(result.sessionToken).toBeDefined();
			expect(result.user).toBeDefined();
			expect(result.user!.role).toBe('user');
		});

		it('verifyOtpAndLogin() returns error for invalid OTP', async () => {
			await seedTestUser({ tel_no: '5321234567' });
			await createTestOtp('5321234567');
			const result = await verifyOtpAndLogin('5321234567', '000000');
			expect(result.success).toBe(false);
		});

		it('verifyOtpAndLogin() returns error for expired OTP', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			// Create OTP with past expires_at
			const { hashOtp } = await import('../../src/lib/server/auth/utils/token');
			const { getPrisma } = await import('../../prisma/singleton');
			const prisma = getPrisma();
			const pastDate = new Date(Date.now() - 60 * 1000).toISOString();
			await prisma.sms_otps.create({
				data: {
					phone: '5321234567',
					otp_code_hash: hashOtp('123456'),
					expires_at: pastDate,
					is_used: false,
					attempt_count: 0
				}
			});
			const result = await verifyOtpAndLogin('5321234567', '123456');
			expect(result.success).toBe(false);
			expect(result.error).toContain('Süresi dolmuş');
		});
	});

	describe('validateSession Service', () => {
		it('validateSession() returns valid for active session', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			const { token } = await createUserSession(user.id, 'user');
			const result = await validateSession(token);
			expect(result.valid).toBe(true);
			expect(result.user).toBeDefined();
		});

		it('validateSession() returns invalid for fake token', async () => {
			const result = await validateSession('fake-token');
			expect(result.valid).toBe(false);
		});

		it('validateSession() returns invalid for empty token', async () => {
			const result = await validateSession('');
			expect(result.valid).toBe(false);
		});
	});

	describe('logout Service', () => {
		it('logout() revokes session and returns true', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			const { token } = await createUserSession(user.id, 'user');
			const result = await logout(token);
			expect(result).toBe(true);
			// Session should now be invalid
			const validation = await validateSession(token);
			expect(validation.valid).toBe(false);
		});

		it('logout() returns false for non-existent token', async () => {
			const result = await logout('non-existent-token');
			expect(result).toBe(false);
		});
	});

	describe('Full Auth Flow', () => {
		it('complete flow: sendOTP → verifyOTP → getSession → logout', async () => {
			// 1. Create user
			const user = await seedTestUser({ tel_no: '5321234567' });

			// 2. Send OTP
			const otpResult = await sendOtp('5321234567');
			expect(otpResult.success).toBe(true);

			// 3. Get OTP from DB
			const otp = await createTestOtp('5321234567');

			// 4. Verify OTP and login
			const loginResult = await verifyOtpAndLogin('5321234567', otp);
			expect(loginResult.success).toBe(true);
			expect(loginResult.sessionToken).toBeDefined();

			// 5. Validate session
			const sessionResult = await validateSession(loginResult.sessionToken!);
			expect(sessionResult.valid).toBe(true);
			expect(sessionResult.user!.id).toBe(String(user.id));

			// 6. Logout
			const logoutResult = await logout(loginResult.sessionToken!);
			expect(logoutResult).toBe(true);

			// 7. Session should now be invalid
			const finalValidation = await validateSession(loginResult.sessionToken!);
			expect(finalValidation.valid).toBe(false);
		});

		it('admin login flow works correctly', async () => {
			// 1. Create admin
			const admin = await seedTestAdmin({ tel_no: '5321234567' });

			// 2. Send OTP
			const otpResult = await sendOtp('5321234567');
			expect(otpResult.success).toBe(true);

			// 3. Get OTP from DB
			const otp = await createTestOtp('5321234567');

			// 4. Verify OTP and login
			const loginResult = await verifyOtpAndLogin('5321234567', otp);
			expect(loginResult.success).toBe(true);
			expect(loginResult.user!.role).toBe('admin');
		});
	});
});
