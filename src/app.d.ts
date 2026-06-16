/// <reference types="@sveltejs/kit" />

declare global {
	namespace App {
		interface Locals {
			user: {
				id: string;
				name: string;
				role: 'admin' | 'user';
				tel_no?: string | null;
			} | null;
			session: {
				id: string;
				user_id: string;
				expires_at: string;
			} | null;
		}
	}
}

export {};