const mockPayments = [
  {
    id: 1,
    user_id: BigInt(1),
    amount: 2999.99,
    currency: "TRY",
    payment_type: "online",
    payment_status: "completed",
    payment_method: "iyzico",
    card_last_four: "1234",
    billing_period: "yearly",
    period_start: /* @__PURE__ */ new Date(),
    period_end: new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3),
    created_at: /* @__PURE__ */ new Date()
  },
  {
    id: 2,
    user_id: BigInt(1),
    amount: 149.99,
    currency: "TRY",
    payment_type: "cash",
    payment_status: "completed",
    payment_method: "cash",
    received_by: "Ahmet Yönetici",
    billing_period: "monthly",
    notes: "Aylık ek ödeme",
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1e3)
  }
];
const load = async ({ parent }) => {
  const { user } = await parent();
  return {
    payments: mockPayments
  };
};
export {
  load
};
