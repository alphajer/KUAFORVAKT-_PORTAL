// @ts-nocheck
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';

export const load = async ({ parent }: Parameters<PageServerLoad>[0]) => {
	const { user } = await parent();

	// Get active subscription for this user
	const subscription = await prisma.subscriptions.findFirst({
		where: {
			user_id: user.id,
			status: 'active'
		},
		include: {
			plans: {
				include: {
					plan_feature_map: {
						where: { is_enabled: true },
						include: {
							feature_definitions: true
						}
					}
				}
			}
		}
	});

	if (!subscription) {
		return {
			subscription: null,
			plan: null,
			planFeatures: []
		};
	}

	// Transform plan features from the new schema
	const planFeatures = subscription.plans.plan_feature_map.map((pfm) => ({
		feature_key: pfm.feature_definitions.feature_key,
		feature_label: pfm.feature_definitions.feature_label || pfm.feature_definitions.feature_key,
		feature_desc: pfm.feature_definitions.feature_desc || ''
	}));

	return {
		subscription: {
			id: subscription.id,
			user_id: subscription.user_id,
			plan_id: subscription.plan_id,
			status: subscription.status,
			billing_period: subscription.billing_period,
			price_paid: Number(subscription.price_paid),
			started_at: subscription.started_at,
			expires_at: subscription.expires_at
		},
		plan: {
			id: subscription.plans.id,
			name: subscription.plans.name,
			slug: subscription.plans.slug,
			price_monthly: Number(subscription.plans.price_monthly),
			price_yearly: Number(subscription.plans.price_yearly),
			description: subscription.plans.description
		},
		planFeatures
	};
};