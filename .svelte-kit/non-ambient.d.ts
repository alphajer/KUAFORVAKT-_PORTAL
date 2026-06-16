
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/admin" | "/admin/customers" | "/admin/plans" | "/admin/tickets" | "/api" | "/api/auth" | "/api/auth/admin-send-otp" | "/api/auth/logout" | "/api/auth/me" | "/api/auth/send-otp" | "/api/auth/verify-otp" | "/demo" | "/login" | "/plans" | "/plans/[id]" | "/user" | "/user/payment" | "/user/profile" | "/user/tickets";
		RouteParams(): {
			"/plans/[id]": { id: string }
		};
		LayoutParams(): {
			"/": { id?: string | undefined };
			"/admin": Record<string, never>;
			"/admin/customers": Record<string, never>;
			"/admin/plans": Record<string, never>;
			"/admin/tickets": Record<string, never>;
			"/api": Record<string, never>;
			"/api/auth": Record<string, never>;
			"/api/auth/admin-send-otp": Record<string, never>;
			"/api/auth/logout": Record<string, never>;
			"/api/auth/me": Record<string, never>;
			"/api/auth/send-otp": Record<string, never>;
			"/api/auth/verify-otp": Record<string, never>;
			"/demo": Record<string, never>;
			"/login": Record<string, never>;
			"/plans": { id?: string | undefined };
			"/plans/[id]": { id: string };
			"/user": Record<string, never>;
			"/user/payment": Record<string, never>;
			"/user/profile": Record<string, never>;
			"/user/tickets": Record<string, never>
		};
		Pathname(): "/" | "/admin" | "/admin/customers" | "/admin/plans" | "/admin/tickets" | "/api/auth/admin-send-otp" | "/api/auth/logout" | "/api/auth/me" | "/api/auth/send-otp" | "/api/auth/verify-otp" | "/demo" | "/login" | `/plans/${string}` & {} | "/user" | "/user/payment" | "/user/profile" | "/user/tickets";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/berber-vakti-logo.jpeg" | string & {};
	}
}