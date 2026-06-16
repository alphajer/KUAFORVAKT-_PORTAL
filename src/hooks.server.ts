// hooks.server.ts - Session validation on every request
import type { Handle } from '@sveltejs/kit';
import { validateSession } from '$lib/server/auth/services/auth.service';

console.log(`🔧 SvelteKit başladı — Mod: ${process.env.NODE_ENV ?? 'development'}`);

export const handle: Handle = async ({ event, resolve }) => {
	// Get session token from cookie
	const sessionToken = event.cookies.get('session_token');

	if (sessionToken) {
		const result = await validateSession(sessionToken);

		if (result.valid) {
			event.locals.user = result.user || null;
			event.locals.session = result.session
				? {
						id: String(result.session.id),
						user_id: String(result.session.userId),
						expires_at: result.session.expiresAt,
					}
				: null;
		} else {
			// Invalid session - delete cookie
			event.cookies.delete('session_token', { path: '/' });
			event.locals.user = null;
			event.locals.session = null;
		}
	} else {
		event.locals.user = null;
		event.locals.session = null;
	}

	return resolve(event);
};
