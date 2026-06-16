import "@sveltejs/kit";
const mockUsers = [
  { id: BigInt(1), name: "Veysel Berber", tel_no: "05332211233", slug_code: "veyselb", url: "https://veyselb.berbervakti.com", is_active: true, created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() },
  { id: BigInt(2), name: "Kâmil Kuaför", tel_no: "05343344555", slug_code: "kamilk", url: "https://kamilk.berbervakti.com", is_active: true, created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() },
  { id: BigInt(3), name: "Hakan Güzellik Salonu", tel_no: "05354477688", slug_code: "hakans", url: "https://hakans.berbervakti.com", is_active: true, created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() },
  { id: BigInt(4), name: "Deneme Berber", tel_no: "05365500991", slug_code: "deneme", url: "https://deneme.berbervakti.com", is_active: false, created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() }
];
const mockPlans = [
  { id: 1, name: "Başlangıç", slug: "baslangic", price_monthly: 149.99, price_yearly: 1499.99, is_active: true },
  { id: 2, name: "Profesyonel", slug: "profesyonel", price_monthly: 299.99, price_yearly: 2999.99, is_active: true },
  { id: 3, name: "Kurumsal", slug: "kurumsal", price_monthly: 599.99, price_yearly: 5999.99, is_active: true }
];
const mockSubscriptions = [
  { id: BigInt(1), user_id: BigInt(1), plan_id: 2, status: "active", billing_period: "yearly", price_paid: 2999.99, started_at: /* @__PURE__ */ new Date(), expires_at: new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3), created_at: /* @__PURE__ */ new Date() },
  { id: BigInt(2), user_id: BigInt(2), plan_id: 1, status: "active", billing_period: "monthly", price_paid: 149.99, started_at: /* @__PURE__ */ new Date(), expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3), created_at: /* @__PURE__ */ new Date() },
  { id: BigInt(3), user_id: BigInt(3), plan_id: 3, status: "trial", billing_period: "yearly", price_paid: 0, started_at: /* @__PURE__ */ new Date(), expires_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1e3), created_at: /* @__PURE__ */ new Date() },
  { id: BigInt(4), user_id: BigInt(4), plan_id: 1, status: "expired", billing_period: "monthly", price_paid: 149.99, started_at: /* @__PURE__ */ new Date(), expires_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3), created_at: /* @__PURE__ */ new Date() }
];
const load = async () => {
  return {
    users: mockUsers,
    subscriptions: mockSubscriptions,
    plans: mockPlans
  };
};
const actions = {
  createUser: async ({ request }) => {
    return { success: true };
  },
  updateUser: async ({ request }) => {
    return { success: true };
  },
  deleteUser: async ({ request }) => {
    return { success: true };
  },
  createSubscription: async ({ request }) => {
    return { success: true };
  },
  createPayment: async ({ request }) => {
    return { success: true };
  }
};
export {
  actions,
  load
};
