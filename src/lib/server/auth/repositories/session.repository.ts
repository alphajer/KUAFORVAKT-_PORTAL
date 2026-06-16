// Session Repository - DB operations for session records
import { prisma } from '$lib/server/prisma';
import { hashToken } from '$lib/server/auth/utils/token';
import { toDBString, addDurationToNow, nowUTC3 } from '$lib/server/temporal';

export interface CreateSessionParams {
	userId: bigint;
	userType: 'admin' | 'user';
	token: string;
	ttlDays?: number;
}

export interface SessionRecord {
	id: bigint;
	user_id: bigint;
	user_type: string;
	session_token_hash: string;
	expires_at: string;
	is_revoked: boolean;
	created_at: string | null;
}

/**
 * Create a new session
 */
export async function createSession({
	userId,
	userType,
	token,
	ttlDays = 30,
}: CreateSessionParams): Promise<void> {
	const tokenHash = hashToken(token);
	const expiresAt = addDurationToNow({ days: ttlDays });

	await prisma.sessions.create({
		data: {
			user_id: userId,
			user_type: userType,
			session_token_hash: tokenHash,
			expires_at: toDBString(expiresAt),
			is_revoked: false,
			created_at: toDBString(nowUTC3()),
		},
	});
}

/**
 * Find a session by token hash
 */
export async function findSessionByTokenHash(tokenHash: string): Promise<SessionRecord | null> {
	const result = await prisma.sessions.findFirst({
		where: { session_token_hash: tokenHash },
	});

	return result as SessionRecord | null;
}

/**
 * Find a valid (non-revoked, non-expired) session by token
 */
export async function findValidSession(token: string): Promise<SessionRecord | null> {
	const tokenHash = hashToken(token);
	const session = await findSessionByTokenHash(tokenHash);

	if (!session) return null;
	if (session.is_revoked) return null;

	// Check expiration
	const expiresAt = new Date(session.expires_at);
	const now = new Date();
	if (expiresAt < now) return null;

	return session;
}

/**
 * Revoke a session by ID
 */
export async function revokeSession(id: bigint): Promise<void> {
	await prisma.sessions.update({
		where: { id },
		data: { is_revoked: true },
	});
}

/**
 * Revoke all sessions for a user
 */
export async function revokeAllUserSessions(userId: bigint): Promise<void> {
	await prisma.sessions.updateMany({
		where: { user_id: userId },
		data: { is_revoked: true },
	});
}

/**
 * Delete expired sessions (cleanup)
 */
export async function deleteExpiredSessions(): Promise<number> {
	const now = toDBString(nowUTC3());
	const result = await prisma.sessions.deleteMany({
		where: {
			expires_at: { lt: now },
			is_revoked: true,
		},
	});
	return result.count;
}