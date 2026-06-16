import { PrismaClient } from '@prisma/client';

// Temporal API global - Node.js 26.0.0+ (no import needed, it's global)
const Temporal = globalThis.Temporal;

const prisma = new PrismaClient();

// Temporal API utility functions (UTC+3 / Europe/Istanbul)
const TIMEZONE = 'Europe/Istanbul';

function nowUTC3() {
	return Temporal.Now.zonedDateTimeISO(TIMEZONE);
}

function toDBString(zdt: Temporal.ZonedDateTime): string {
	const offset = zdt.offset;
	const year = zdt.year;
	const month = zdt.month;
	const day = zdt.day;
	const hour = zdt.hour;
	const minute = zdt.minute;
	const second = zdt.second;
	const pad = (n: number) => n < 10 ? `0${n}` : `${n}`;
	return `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:${pad(second)}${offset}`;
}

function createZonedDateTime(
	year: number,
	month: number,
	day: number,
	hour: number = 0,
	minute: number = 0,
	second: number = 0
): Temporal.ZonedDateTime {
	return Temporal.ZonedDateTime.from({ year, month, day, hour, minute, second, timeZone: TIMEZONE });
}

async function main() {
	console.log('🌱 Seed başlatılıyor...');

	// Temizlik - önce mevcut verileri sil
	console.log('🗑️ Mevcut veriler temizleniyor...');
	await prisma.support_requests.deleteMany();
	await prisma.payments.deleteMany();
	await prisma.subscriptions.deleteMany();
	await prisma.plan_feature_map.deleteMany();
	await prisma.feature_definitions.deleteMany();
	await prisma.users.deleteMany();
	await prisma.plans.deleteMany();
	await prisma.admins.deleteMany();
	console.log('✅ Temizlik tamamlandı');

	// Plans
	const plans = await prisma.plans.createMany({
		data: [
			{
				name: 'Mini',
				slug: 'mini-1',
				description: 'Küçük berberler için temel paket',
				price_monthly: 999.99,
				price_yearly: 9999.99
			},
			{
				name: 'Max',
				slug: 'max-2',
				description: 'Büyük ölçekli salonlar için gelişmiş paket',
				price_monthly: 2999.99,
				price_yearly: 24999.99
			}
		]
	});
	console.log(`✅ ${plans.count} plan oluşturuldu`);

	// Feature Definitions
	const featureDefs = await prisma.feature_definitions.createMany({
		data: [
			{ feature_key: 'musteri_sayisi', feature_label: 'Müşteri Limiti', feature_desc: 'Maximum müşteri kapasitesi', sort_order: 1 },
			{ feature_key: 'randevu_yonetimi', feature_label: 'Randevu Yönetimi', feature_desc: 'Online randevu sistemi', sort_order: 2 },
			{ feature_key: 'sms_bildirim', feature_label: 'SMS Bildirimleri', feature_desc: 'Müşteriye SMS ile bildirim', sort_order: 3 },
			{ feature_key: 'covid_takibi', feature_label: 'COVID-19 Takibi', feature_desc: 'Salon COVID takip sistemi', sort_order: 4 },
			{ feature_key: 'ozel_slug', feature_label: 'Özel Slug Kodu', feature_desc: 'Özel URL adresi', sort_order: 5 }
		]
	});
	console.log(`✅ ${featureDefs.count} özellik tanımı oluşturuldu`);

	// Plan-Feature Map
	const allPlans = await prisma.plans.findMany();
	const allFeatures = await prisma.feature_definitions.findMany();

	for (const plan of allPlans) {
		const planFeatures = allFeatures.filter(f => {
			if (plan.slug === 'mini-1') {
				return ['musteri_sayisi', 'randevu_yonetimi', 'covid_takibi'].includes(f.feature_key);
			}
			return true;
		});

		await prisma.plan_feature_map.createMany({
			data: planFeatures.map(f => ({
				plan_id: plan.id,
				feature_id: f.id,
				is_enabled: true
			}))
		});
	}
	console.log('✅ Plan-özellik eşleştirmeleri oluşturuldu');

	// Admins
	const admin = await prisma.admins.create({
		data: {
			name: 'Mustafa Yönetici',
			tel_no: '5467473915'
		}
	});
	console.log(`✅ Admin oluşturuldu: ${admin.name}`);

	// Users (Berberler)
	const users = await prisma.users.createMany({
		data: [
			{
				name: 'Mustafa Berber',
				tel_no: '5465431758',
				slug_code: 'mstfcbc',
				url: 'https://mstfcbc.berbervakti.com',
				is_active: true
			},
			{
				name: 'Kâmil Kuaför',
				tel_no: '5343344555',
				slug_code: 'kamilk',
				url: 'https://kamilk.berbervakti.com',
				is_active: true
			},
			{
				name: 'Hakan Güzellik Salonu',
				tel_no: '5354477688',
				slug_code: 'hakans',
				url: 'https://hakans.berbervakti.com',
				is_active: true
			},
			{
				name: 'Deneme Berber',
				tel_no: '5365500991',
				slug_code: 'deneme',
				url: 'https://deneme.berbervakti.com',
				is_active: false
			}
		]
	});
	console.log(`✅ ${users.count} kullanıcı oluşturuldu`);

	// Get created users for subscriptions
	const allUsers = await prisma.users.findMany();
	const basicPlan = allPlans.find((p) => p.slug === 'mini-1')!;
	const proPlan = allPlans.find((p) => p.slug === 'max-2')!;

	// Subscriptions
	const now = nowUTC3();
	const year = now.year;
	const subscriptions = await prisma.subscriptions.createMany({
		data: [
			{
				user_id: allUsers[0].id,
				plan_id: proPlan.id,
				status: 'active',
				billing_period: 'yearly',
				price_paid: 2999.99,
				started_at: toDBString(createZonedDateTime(year, 1, 1)),
				expires_at: toDBString(createZonedDateTime(year + 1, 1, 1))
			},
			{
				user_id: allUsers[1].id,
				plan_id: basicPlan.id,
				status: 'active',
				billing_period: 'monthly',
				price_paid: 149.99,
				started_at: toDBString(createZonedDateTime(year, now.month - 1, 1)),
				expires_at: toDBString(createZonedDateTime(year, now.month + 1, 1))
			},
			{
				user_id: allUsers[2].id,
				plan_id: proPlan.id,
				status: 'trial',
				billing_period: 'yearly',
				price_paid: 0,
				started_at: toDBString(now),
				expires_at: toDBString(now.add({ months: 1 }))
			},
			{
				user_id: allUsers[3].id,
				plan_id: basicPlan.id,
				status: 'expired',
				billing_period: 'monthly',
				price_paid: 149.99,
				started_at: toDBString(createZonedDateTime(year, now.month - 3, 1)),
				expires_at: toDBString(createZonedDateTime(year, now.month - 2, 1)),
				cancelled_at: toDBString(createZonedDateTime(year, now.month - 2, 1))
			}
		]
	});
	console.log(`✅ ${subscriptions.count} abonelik oluşturuldu`);

	// Get subscriptions for payments
	const allSubs = await prisma.subscriptions.findMany();

	// Payments
	await prisma.payments.createMany({
		data: [
			{
				user_id: allUsers[0].id,
				subscription_id: allSubs[0].id,
				amount: 2999.99,
				payment_type: 'online',
				payment_status: 'completed',
				payment_method: 'iyzico',
				card_last_four: '1234',
				billing_period: 'yearly',
				period_start: toDBString(createZonedDateTime(year, 1, 1)),
				period_end: toDBString(createZonedDateTime(year + 1, 1, 1)),
				iyzico_conversation_id: 'conv_001',
				iyzico_transaction_id: 'txn_001'
			},
			{
				user_id: allUsers[1].id,
				subscription_id: allSubs[1].id,
				amount: 149.99,
				payment_type: 'cash',
				payment_status: 'completed',
				payment_method: 'cash',
				received_by: 'Ahmet Yönetici',
				billing_period: 'monthly',
				period_start: toDBString(createZonedDateTime(year, now.month - 1, 1)),
				period_end: toDBString(createZonedDateTime(year, now.month + 1, 1)),
				notes: 'Nakit ödeme'
			},
			{
				user_id: allUsers[0].id,
				subscription_id: allSubs[0].id,
				amount: 149.99,
				payment_type: 'cash',
				payment_status: 'completed',
				payment_method: 'cash',
				received_by: 'Ahmet Yönetici',
				billing_period: 'monthly',
				period_start: toDBString(createZonedDateTime(year, now.month - 1, 1)),
				period_end: toDBString(createZonedDateTime(year, now.month + 1, 1)),
				notes: 'Aylık ek ödeme'
			},
			{
				user_id: allUsers[2].id,
				subscription_id: allSubs[2].id,
				amount: 0,
				payment_type: 'online',
				payment_status: 'pending',
				billing_period: 'yearly',
				notes: 'Trial - henüz ödeme yok'
			}
		]
	});
	console.log('✅ Ödemeler oluşturuldu');

	// Support Requests
	await prisma.support_requests.createMany({
		data: [
			{
				user_id: allUsers[0].id,
				title: 'SMS bildirimleri çalışmıyor',
				body: 'Müşterilere gönderdiğim SMS bildirimleri hiçbirine ulaşmıyor.',
				request_type: 'technical',
				status: 'in_progress',
				priority: 'high'
			},
			{
				user_id: allUsers[1].id,
				title: 'Abonelik paketi yükseltme talebi',
				body: 'Mevcut başlangıç paketimden profesyonel paketine geçiş yapmak istiyorum.',
				request_type: 'subscription',
				status: 'open',
				priority: 'medium'
			},
			{
				user_id: allUsers[2].id,
				title: 'Ödeme makbuzu alma',
				body: 'Trial süresinin sonunda fatura kesilecek mi? Makbuz nasıl alabilirim?',
				request_type: 'payment',
				status: 'resolved',
				priority: 'low'
			},
			{
				user_id: allUsers[0].id,
				title: 'Yeni özellik talebi',
				body: 'Müşterilerin randevularını online iptal edebilmesini istiyorum.',
				request_type: 'other',
				status: 'closed',
				priority: 'low'
			}
		]
	});
	console.log('✅ Destek talepleri oluşturuldu');

	console.log('🎉 Seed tamamlandı!');
}

main()
	.catch((e) => {
		console.error('❌ Seed hatası:', e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});