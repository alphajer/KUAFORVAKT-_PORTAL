import type { PageServerLoad } from './$types';

// NOTE: This mock form login is deprecated.
// Use the OTP login flow in +page.svelte instead.
// The OTP flow sets session_token cookie which is validated via hooks.server.ts

export const load: PageServerLoad = async () => {
	return {};
};