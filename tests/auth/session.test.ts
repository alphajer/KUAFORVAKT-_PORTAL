// PHASE 1.2: Session Service Tests
import { describe, it, expect, beforeEach } from 'vitest';
import { createUserSession, validateSessionToken, logoutSession } from '../../src/lib/server/auth/services/session.service';
import { seedTestUser, seedTestAdmin, cleanupAllTestData } from '../helpers/db';
import { cleanupSessions } from '../helpers/auth';

describe('1.2 Session Service Tests', () => {
	beforeEach(async () => {
		await cleanupSessions();
	});

	afterEach(async () => {
		// Cleanup after each test
	});

	it('createUserSession() creates session and returns token', async () => {
		const user = await seedTestUser();
		const result = await createUserSession(user.id, 'user');
		expect(result.token).toHaveLength(64); // 64 char hex string
		expect(result.expiresIn).toBeGreaterThan(0);
		expect(typeof result.token).toBe('string');
	});

	it('createUserSession() works for admin userType', async () => {
		const admin = await seedTestAdmin();
		const result = await createUserSession(admin.id, 'admin');
		expect(result.token).toHaveLength(64);
		expect(result.expiresIn).toBeGreaterThan(0);
	});

	it('validateSessionToken() returns valid for active session', async () => {
		const user = await seedTestUser();
		const { token } = await createUserSession(user.id, 'user');
		const result = await validateSessionToken(token);
		expect(result.valid).toBe(true);
		expect(result.session?.userId).toBe(user.id);
		expect(result.session?.userType).toBe('user');
	});

	it('validateSessionToken() returns invalid for fake token', async () => {
		const result = await validateSessionToken('fake-token-that-does-not-exist');
		expect(result.valid).toBe(false);
		expect(result.session).toBeUndefined();
	});

	it('validateSessionToken() returns invalid for empty token', async () => {
		const result = await validateSessionToken('');
		expect(result.valid).toBe(false);
	});

	it('logoutSession() revokes session', async () => {
		const user = await seedTestUser();
		const { token } = await createUserSession(user.id, 'user');
		const result = await logoutSession(token);
		expect(result).toBe(true);
		// Token should now be invalid
		const validation = await validateSessionToken(token);
		expect(validation.valid).toBe(false);
	});

	it('logoutSession() returns false for non-existent token', async () => {
		const result = await logoutSession('non-existent-token');
		expect(result).toBe(false);
	});

	it('multiple sessions can be created for same user', async () => {
		const user = await seedTestUser();
		const session1 = await createUserSession(user.id, 'user');
		const session2 = await createUserSession(user.id, 'user');
		expect(session1.token).not.toBe(session2.token);
		// Both should be valid
		const v1 = await validateSessionToken(session1.token);
		const v2 = await validateSessionToken(session2.token);
		expect(v1.valid).toBe(true);
		expect(v2.valid).toBe(true);
	});
});
