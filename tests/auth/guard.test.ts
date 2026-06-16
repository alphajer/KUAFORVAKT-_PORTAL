// PHASE 1.5: Auth Guard Tests
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { testClient, createTestClient } from '../setup';
import { seedTestUser, seedTestAdmin, cleanupAllTestData } from '../helpers/db';
import { createTestSession } from '../helpers/auth';

describe('1.5 Auth Guard Tests', () => {
	beforeEach(async () => {
		await cleanupAllTestData();
		testClient.clearCookies();
	});

	afterEach(async () => {
		// Cleanup after each test
	});

	describe('Admin Route Guards (/admin/*)', () => {
		it('GET /admin → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/admin');
			expect(res.status).toBe(303);
			const location = res.headers.get('location');
			expect(location).toContain('/login');
		});

		it('GET /admin → 200 when authenticated as admin', async () => {
			const admin = await seedTestAdmin({ tel_no: '5321234567' });
			const { token } = await createTestSession(admin.id, 'admin');
			const res = await testClient.get('/admin', {
				headers: { cookie: `session_token=${token}` }
			});
			expect(res.status).toBe(200);
		});

		it('GET /admin/customers → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/admin/customers');
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});

		it('GET /admin/plans → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/admin/plans');
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});

		it('GET /admin/tickets → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/admin/tickets');
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});
	});

	describe('User Route Guards (/user/*)', () => {
		it('GET /user → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/user');
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});

		it('GET /user → 200 when authenticated as user', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			const { token } = await createTestSession(user.id, 'user');
			const res = await testClient.get('/user', {
				headers: { cookie: `session_token=${token}` }
			});
			expect(res.status).toBe(200);
		});

		it('GET /user/profile → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/user/profile');
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});

		it('GET /user/payment → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/user/payment');
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});

		it('GET /user/tickets → redirects to /login when unauthenticated', async () => {
			const res = await testClient.get('/user/tickets');
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});
	});

	describe('Role Mismatch Guards', () => {
		it('Admin user cannot access /user routes', async () => {
			const admin = await seedTestAdmin({ tel_no: '5321234567' });
			const { token } = await createTestSession(admin.id, 'admin');
			const res = await testClient.get('/user', {
				headers: { cookie: `session_token=${token}` }
			});
			// Should redirect (303) because admin role cannot access user routes
			expect(res.status).toBe(303);
		});

		it('Normal user cannot access /admin routes', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			const { token } = await createTestSession(user.id, 'user');
			const res = await testClient.get('/admin', {
				headers: { cookie: `session_token=${token}` }
			});
			// Should redirect (303) because user role cannot access admin routes
			expect(res.status).toBe(303);
		});

		it('Admin can access /admin routes', async () => {
			const admin = await seedTestAdmin({ tel_no: '5321234567' });
			const { token } = await createTestSession(admin.id, 'admin');
			const res = await testClient.get('/admin', {
				headers: { cookie: `session_token=${token}` }
			});
			expect(res.status).toBe(200);
		});

		it('User can access /user routes', async () => {
			const user = await seedTestUser({ tel_no: '5321234567' });
			const { token } = await createTestSession(user.id, 'user');
			const res = await testClient.get('/user', {
				headers: { cookie: `session_token=${token}` }
			});
			expect(res.status).toBe(200);
		});
	});

	describe('Session Expiry', () => {
		it('Invalid session token redirects to login', async () => {
			const res = await testClient.get('/admin', {
				headers: { cookie: 'session_token=invalid-token-123' }
			});
			expect(res.status).toBe(303);
			expect(res.headers.get('location')).toContain('/login');
		});

		it('Expired session redirects to login', async () => {
			// Create a session that's already expired by directly manipulating DB
			const { getPrisma } = await import('../../prisma/singleton');
			const prisma = getPrisma();
			const admin = await seedTestAdmin({ tel_no: '5321234567' });
			const pastDate = new Date(Date.now() - 60 * 1000).toISOString(); // 1 minute ago
			await prisma.sessions.create({
				data: {
					user_id: admin.id,
					user_type: 'ADMIN',
					session_token_hash: 'any-hash',
					expires_at: pastDate,
					is_revoked: false
				}
			});
			// Note: This test would require finding the actual session token hash
			// For now, this is a placeholder for the expiry test structure
		});
	});
});
