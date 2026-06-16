// Database Test Helpers - Seed & Cleanup
import { getPrisma } from '../../prisma/singleton';

/**
 * Seed minimal test data for auth flow tests
 */
export async function seedTestUser(overrides: Partial<{
	name: string;
	tel_no: string;
	slug_code: string | null;
	url: string | null;
	is_active: boolean;
}> = {}) {
	const prisma = getPrisma();
	return prisma.users.create({
		data: {
			name: overrides.name || 'Test User',
			tel_no: overrides.tel_no || '5321234567',
			slug_code: overrides.slug_code || null,
			url: overrides.url || null,
			is_active: overrides.is_active !== undefined ? overrides.is_active : true
		}
	});
}

/**
 * Seed minimal test admin
 */
export async function seedTestAdmin(overrides: Partial<{
	name: string;
	tel_no: string;
}> = {}) {
	const prisma = getPrisma();
	return prisma.admins.create({
		data: {
			name: overrides.name || 'Test Admin',
			tel_no: overrides.tel_no || '5321234567'
		}
	});
}

/**
 * Seed a test plan with features
 */
export async function seedTestPlan(overrides: Partial<{
	name: string;
	slug: string;
	description: string | null;
	price_monthly: number;
	price_yearly: number;
	features: string[];
}> = {}) {
	const prisma = getPrisma();

	const features = overrides.features || ['feature_1', 'feature_2'];

	// Create feature definitions first
	const featureDefs = await Promise.all(
		features.map((key, index) =>
			prisma.feature_definitions.create({
				data: {
					feature_key: key,
					feature_label: `Feature ${index + 1}`,
					feature_desc: `Description for ${key}`,
					sort_order: index
				}
			})
		)
	);

	// Create plan
	const plan = await prisma.plans.create({
		data: {
			name: overrides.name || 'Test Plan',
			slug: overrides.slug || 'test-plan',
			description: overrides.description || null,
			price_monthly: overrides.price_monthly || 99,
			price_yearly: overrides.price_yearly || 990,
			is_active: true
		}
	});

	// Create plan_feature_map entries
	await Promise.all(
		featureDefs.map((fd) =>
			prisma.plan_feature_map.create({
				data: {
					plan_id: plan.id,
					feature_id: fd.id,
					is_enabled: true
				}
			})
		)
	);

	return plan;
}

/**
 * Seed a test subscription
 */
export async function seedTestSubscription(userId: bigint, planId: number, overrides: Partial<{
	status: 'active' | 'expired' | 'cancelled' | 'pending' | 'trial' | 'paused';
	billing_period: 'monthly' | 'yearly';
	price_paid: number;
	started_at: string;
	expires_at: string;
}> = {}) {
	const prisma = getPrisma();
	const now = new Date();
	const expires = new Date(now);
	expires.setMonth(expires.getMonth() + 1);

	return prisma.subscriptions.create({
		data: {
			user_id: userId,
			plan_id: planId,
			status: overrides.status || 'active',
			billing_period: overrides.billing_period || 'monthly',
			price_paid: overrides.price_paid || 99,
			started_at: overrides.started_at || now.toISOString(),
			expires_at: overrides.expires_at || expires.toISOString()
		}
	});
}

/**
 * Seed a test payment
 */
export async function seedTestPayment(userId: bigint, overrides: Partial<{
	subscription_id: bigint;
	amount: number;
	payment_type: 'online' | 'cash';
	payment_status: string;
	received_by: string | null;
}> = {}) {
	const prisma = getPrisma();
	const now = new Date();

	return prisma.payments.create({
		data: {
			user_id: userId,
			subscription_id: overrides.subscription_id || BigInt(0),
			amount: overrides.amount || 99,
			currency: 'TRY',
			payment_type: overrides.payment_type || 'online',
			payment_status: overrides.payment_status || 'completed',
			payment_method: overrides.payment_type === 'cash' ? 'cash' : 'iyzico',
			received_by: overrides.received_by || null,
			billing_period: null,
			period_start: now.toISOString(),
			period_end: now.toISOString()
		}
	});
}

/**
 * Seed a test support request (ticket)
 */
export async function seedTestTicket(userId: bigint, overrides: Partial<{
	title: string;
	body: string;
	request_type: 'subscription' | 'payment' | 'technical' | 'other';
	priority: 'low' | 'medium' | 'high';
	status: 'open' | 'in_progress' | 'resolved' | 'closed';
}> = {}) {
	const prisma = getPrisma();
	return prisma.support_requests.create({
		data: {
			user_id: userId,
			title: overrides.title || 'Test Ticket',
			body: overrides.body || 'This is a test ticket body',
			request_type: overrides.request_type || 'other',
			priority: overrides.priority || 'medium',
			status: overrides.status || 'open'
		}
	});
}

/**
 * Clean all test data (call in afterEach)
 * Uses DELETE instead of TRUNCATE for safety
 */
export async function cleanupAllTestData() {
	const prisma = getPrisma();

	// Order matters for foreign key constraints
	await prisma.support_requests.deleteMany({});
	await prisma.payments.deleteMany({});
	await prisma.plan_feature_map.deleteMany({});
	await prisma.subscriptions.deleteMany({});
	await prisma.feature_definitions.deleteMany({});
	await prisma.plans.deleteMany({});
	await prisma.sessions.deleteMany({});
	await prisma.sms_otps.deleteMany({});
	await prisma.users.deleteMany({});
	await prisma.admins.deleteMany({});
}

/**
 * Get clean database state
 */
export async function getDbStats() {
	const prisma = getPrisma();
	const [users, admins, plans, subscriptions, payments, tickets] = await Promise.all([
		prisma.users.count(),
		prisma.admins.count(),
		prisma.plans.count(),
		prisma.subscriptions.count(),
		prisma.payments.count(),
		prisma.support_requests.count()
	]);
	return { users, admins, plans, subscriptions, payments, tickets };
}
