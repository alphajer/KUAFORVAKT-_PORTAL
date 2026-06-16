// Session Service - Session management
import {
	createSession,
	findValidSession,
	revokeSession,
	revokeAllUserSessions,
} from '$lib/server/auth/repositories/session.repository';
import { generateSessionToken } from '$lib/server/auth/utils/token';

interface CreateSessionResult {
	token: string;
	expiresIn: number; // seconds
}

interface SessionInfo {
	id: bigint;
	userId: bigint;
	userType: 'admin' | 'user';
	expiresAt: string;
}

/**
 * Create a new session for user
 */
export async function createUserSession(
	userId: bigint,
	userType: 'admin' | 'user',
	ttlDays: number = 30
): Promise<CreateSessionResult> {
	const token = generateSessionToken();
	await createSession({ userId, userType, token, ttlDays });

	return {
		token,
		expiresIn: ttlDays * 24 * 60 * 60, // seconds
	};
}

/**
 * Validate a session token and return session info
 */
export async function validateSessionToken(
	token: string
): Promise<{ valid: boolean; session?: SessionInfo }> {
	const session = await findValidSession(token);

	if (!session) {
		return { valid: false };
	}

	return {
		valid: true,
		session: {
			id: session.id,
			userId: session.user_id,
			userType: session.user_type as 'admin' | 'user',
			expiresAt: session.expires_at,
		},
	};
}

/**
 * Logout - revoke session
 */
export async function logoutSession(token: string): Promise<boolean> {
	const session = await findValidSession(token);
	if (!session) return false;

	await revokeSession(session.id);
	return true;
}

/**
 * Logout from all sessions (user logged out everywhere)
 */
export async function logoutAllUserSessions(userId: bigint): Promise<void> {
	await revokeAllUserSessions(userId);
}