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
const mockPayments = [
  { id: 1, user_id: BigInt(1), amount: 2999.99, payment_type: "online", payment_status: "completed", payment_method: "iyzico", created_at: /* @__PURE__ */ new Date() },
  { id: 2, user_id: BigInt(2), amount: 149.99, payment_type: "cash", payment_status: "completed", payment_method: "cash", received_by: "Ahmet Yönetici", created_at: /* @__PURE__ */ new Date() }
];
const mockTickets = [
  { id: 1, user_id: BigInt(1), title: "SMS bildirimleri çalışmıyor", body: "Müşterilere gönderdiğim SMS bildirimleri hiçbirine ulaşmıyor.", request_type: "technical", status: "in_progress", priority: "high", created_at: /* @__PURE__ */ new Date() },
  { id: 2, user_id: BigInt(2), title: "Abonelik paketi yükseltme talebi", body: "Mevcut başlangıç paketimden profesyonel paketine geçiş yapmak istiyorum.", request_type: "subscription", status: "open", priority: "medium", created_at: /* @__PURE__ */ new Date() },
  { id: 3, user_id: BigInt(3), title: "Ödeme makbuzu alma", body: "Trial süresinin sonunda fatura kesilecek mi?", request_type: "payment", status: "resolved", priority: "low", created_at: /* @__PURE__ */ new Date() },
  { id: 4, user_id: BigInt(1), title: "Yeni özellik talebi", body: "Müşterilerin randevularını online iptal edebilmesini istiyorum.", request_type: "other", status: "closed", priority: "low", created_at: /* @__PURE__ */ new Date() }
];
const load = async () => {
  return {
    stats: {
      totalUsers: mockUsers.length,
      activeUsers: mockUsers.filter((u) => u.is_active).length,
      totalSubscriptions: mockSubscriptions.length,
      activeSubscriptions: mockSubscriptions.filter((s) => s.status === "active").length,
      totalPayments: mockPayments.reduce((sum, p) => sum + Number(p.amount), 0),
      onlinePayments: mockPayments.filter((p) => p.payment_type === "online").length,
      openTickets: mockTickets.filter((t) => t.status === "open").length,
      highPriorityTickets: mockTickets.filter((t) => t.priority === "high" && t.status === "open").length
    },
    recentSubscriptions: mockSubscriptions.slice(0, 5).map((sub) => ({
      ...sub,
      users: mockUsers.find((u) => u.id === sub.user_id),
      plans: mockPlans.find((p) => p.id === sub.plan_id)
    })),
    recentTickets: mockTickets.slice(0, 5).map((ticket) => ({
      ...ticket,
      users: mockUsers.find((u) => u.id === ticket.user_id)
    }))
  };
};
export {
  load
};
