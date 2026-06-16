// PHASE 2.1: Dashboard Server Tests
import { describe, it, expect, beforeEach } from 'vitest';
import { seedTestUser, seedTestAdmin, seedTestPlan, seedTestSubscription, seedTestTicket, seedTestPayment, cleanupAllTestData } from '../helpers/db';

describe('2.1 Dashboard Server Tests', () => {
	beforeEach(async () => {
		await cleanupAllTestData();
	});

	it('load() returns correct totalUsers count', async () => {
		await seedTestUser({ name: 'User 1' });
		await seedTestUser({ name: 'User 2' });
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.stats.totalUsers).toBe(2);
	});

	it('load() returns correct activeUsers count', async () => {
		await seedTestUser({ name: 'User 1', tel_no: '5321111111' });
		await seedTestUser({ name: 'User 2', tel_no: '5322222222', is_active: false });
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.stats.activeUsers).toBe(1);
	});

	it('load() returns correct activeSubscriptions count', async () => {
		const user1 = await seedTestUser({ name: 'User 1', tel_no: '5321111111' });
		const user2 = await seedTestUser({ name: 'User 2', tel_no: '5322222222' });
		const plan = await seedTestPlan();
		await seedTestSubscription(user1.id, plan.id, { status: 'active' });
		await seedTestSubscription(user2.id, plan.id, { status: 'expired' });
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.stats.activeSubscriptions).toBe(1);
	});

	it('load() returns correct openTickets count', async () => {
		const user = await seedTestUser();
		await seedTestTicket(user.id, { status: 'open' });
		await seedTestTicket(user.id, { status: 'resolved' });
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.stats.openTickets).toBe(1);
	});

	it('load() returns correct highPriorityTickets count', async () => {
		const user = await seedTestUser();
		await seedTestTicket(user.id, { status: 'open', priority: 'high' });
		await seedTestTicket(user.id, { status: 'open', priority: 'low' });
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.stats.highPriorityTickets).toBe(1);
	});

	it('load() returns recentSubscriptions with user and plan info', async () => {
		const user = await seedTestUser({ name: 'Test User', tel_no: '5321111111' });
		const plan = await seedTestPlan({ name: 'Pro Plan' });
		await seedTestSubscription(user.id, plan.id, { status: 'active' });
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.recentSubscriptions.length).toBeGreaterThan(0);
		expect(data.recentSubscriptions[0].user_name).toBe('Test User');
		expect(data.recentSubscriptions[0].plan_name).toBe('Pro Plan');
	});

	it('load() returns recentTickets with user info', async () => {
		const user = await seedTestUser({ name: 'Ticket User', tel_no: '5321111111' });
		await seedTestTicket(user.id, { title: 'Test Ticket', status: 'open' });
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.recentTickets.length).toBeGreaterThan(0);
		expect(data.recentTickets[0].user_name).toBe('Ticket User');
	});

	it('load() returns thisMonthPayments as number', async () => {
		// Note: this test requires a valid subscription_id for the payment
		// For now, we just verify the stats object has the property
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(typeof data.stats.thisMonthPayments).toBe('number');
	});

	it('load() returns zero stats when no data', async () => {
		const { load } = await import('../../src/routes/admin/+page.server');
		const data = await load();
		expect(data.stats.totalUsers).toBe(0);
		expect(data.stats.activeUsers).toBe(0);
		expect(data.stats.activeSubscriptions).toBe(0);
		expect(data.stats.openTickets).toBe(0);
	});
});
