// Global Test Setup
import { beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import { getPrisma, resetPrisma } from '../prisma/singleton';

// Set test environment
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL || 'mysql://root:123456@localhost:3306/bpanel_test';

beforeAll(async () => {
	console.log('🧪 Test environment initialized');
	console.log(`📦 Database: ${process.env.DATABASE_URL}`);
});

afterAll(async () => {
	// Cleanup after all tests
	await resetPrisma();
	console.log('🧹 Test cleanup complete');
});

// Optional: Clean DB tables between tests for isolation
beforeEach(async () => {
	// Uncomment if you want clean slate between each test
	// const prisma = getPrisma();
	// await prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 0`;
	// await prisma.$executeRaw`TRUNCATE TABLE sessions`;
	// await prisma.$executeRaw`TRUNCATE TABLE sms_otps`;
	// await prisma.$executeRaw`TRUNCATE TABLE support_requests`;
	// await prisma.$executeRaw`TRUNCATE TABLE payments`;
	// await prisma.$executeRaw`TRUNCATE TABLE plan_feature_map`;
	// await prisma.$executeRaw`TRUNCATE TABLE subscriptions`;
	// await prisma.$executeRaw`TRUNCATE TABLE feature_definitions`;
	// await prisma.$executeRaw`TRUNCATE TABLE plans`;
	// await prisma.$executeRaw`TRUNCATE TABLE users`;
	// await prisma.$executeRaw`TRUNCATE TABLE admins`;
	// await prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 1`;
});

afterEach(async () => {
	// Cleanup after each test if needed
});

// Test client for making HTTP requests during tests
// Usage: await testClient.get('/api/auth/me')
// Cookie jar is maintained automatically between requests

interface Response {
	status: number;
	headers: Headers;
	body: any;
	text: () => Promise<string>;
	json: () => Promise<any>;
}

class TestClient {
	private baseUrl: string;
	private cookies: Map<string, string> = new Map();

	constructor(baseUrl: string = 'http://localhost:5173') {
		this.baseUrl = baseUrl;
	}

	private async request(method: string, path: string, options: {
		body?: any;
		headers?: Record<string, string>;
	} = {}): Promise<Response> {
		const url = path.startsWith('http') ? path : `${this.baseUrl}${path}`;

		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			...options.headers
		};

		// Add cookies to request
		const cookieString = Array.from(this.cookies.entries())
			.map(([k, v]) => `${k}=${v}`)
			.join('; ');
		if (cookieString) {
			headers['Cookie'] = cookieString;
		}

		try {
			const res = await fetch(url, {
				method,
				headers,
				body: options.body ? JSON.stringify(options.body) : undefined
			});

			// Update cookie jar from Set-Cookie headers
			const setCookie = res.headers.get('set-cookie');
			if (setCookie) {
				const parts = setCookie.split(';')[0].split('=');
				if (parts.length === 2) {
					this.cookies.set(parts[0], parts[1]);
				}
			}

			const text = await res.text();
			let json: any;
			try {
				json = JSON.parse(text);
			} catch {
				json = text;
			}

			return {
				status: res.status,
				headers: res.headers,
				body: json,
				text: async () => text,
				json: async () => json
			};
		} catch (error) {
			// If server not running, return error response
			return {
				status: 0,
				headers: new Headers(),
				body: { error: 'Server not reachable', message: String(error) },
				text: async () => JSON.stringify({ error: 'Server not reachable' }),
				json: async () => ({ error: 'Server not reachable' })
			};
		}
	}

	async get(path: string, options?: { headers?: Record<string, string> }): Promise<Response> {
		return this.request('GET', path, options);
	}

	async post(path: string, options?: { body?: any; headers?: Record<string, string> }): Promise<Response> {
		return this.request('POST', path, options);
	}

	async put(path: string, options?: { body?: any; headers?: Record<string, string> }): Promise<Response> {
		return this.request('PUT', path, options);
	}

	async delete(path: string, options?: { body?: any; headers?: Record<string, string> }): Promise<Response> {
		return this.request('DELETE', path, options);
	}

	// Clear cookies (e.g., between tests)
	clearCookies(): void {
		this.cookies.clear();
	}

	// Set a specific cookie manually
	setCookie(name: string, value: string): void {
		this.cookies.set(name, value);
	}
}

// Singleton instance
export const testClient = new TestClient();

// Helper to create a new client with fresh cookies
export function createTestClient(baseUrl?: string): TestClient {
	return new TestClient(baseUrl);
}
