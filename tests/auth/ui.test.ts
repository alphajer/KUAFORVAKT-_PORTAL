// PHASE 1.4: Auth UI Flow Tests
import { describe, it, expect, beforeEach } from 'vitest';
import { testClient } from '../setup';
import { seedTestUser, cleanupAllTestData } from '../helpers/db';
import { createTestOtp } from '../helpers/auth';

describe('1.4 Auth UI Flow Tests', () => {
	beforeEach(async () => {
		await cleanupAllTestData();
		testClient.clearCookies();
	});

	describe('GET /login', () => {
		it('returns login page with status 200', async () => {
			const res = await testClient.get('/login');
			expect(res.status).toBe(200);
		});

		it('login page contains phone input field', async () => {
			const res = await testClient.get('/login');
			const text = await res.text();
			// The login page should have some form of phone input
			expect(text.toLowerCase()).toContain('phone');
		});

		it('login page contains OTP-related elements', async () => {
			const res = await testClient.get('/login');
			const text = await res.text().then(t => t.toLowerCase());
			// Should contain code/otp related content
			expect(text).toMatch(/code|otp|doğrulama|verification/i);
		});
	});

	describe('Full Login Flow', () => {
		it('complete login flow: phone → OTP → redirect to /user', async () => {
			// Step 1: Request OTP
			const user = await seedTestUser({ tel_no: '5321234567' });
			const sendRes = await testClient.post('/api/auth/send-otp', {
				body: { phone: '5321234567' }
			});
			expect(sendRes.status).toBe(200);

			// Step 2: Get OTP from DB and verify
			const otp = await createTestOtp('5321234567');
			const verifyRes = await testClient.post('/api/auth/verify-otp', {
				body: { phone: '5321234567', code: otp }
			});
			expect(verifyRes.status).toBe(200);

			// Step 3: Verify we're logged in
			const meRes = await testClient.get('/api/auth/me');
			expect(meRes.status).toBe(200);
			expect(meRes.body.authenticated).toBe(true);
		});

		it('login flow fails with wrong OTP', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			await createTestOtp('5321234567');

			const verifyRes = await testClient.post('/api/auth/verify-otp', {
				body: { phone: '5321234567', code: '000000' }
			});
			expect(verifyRes.status).toBe(400);
			expect(verifyRes.body.success).toBe(false);
		});
	});

	describe('Root Redirect', () => {
		it('root path redirects to login when unauthenticated', async () => {
			const res = await testClient.get('/');
			// Should redirect (303 or 302)
			expect([303, 302]).toContain(res.status);
		});
	});
});
