const mockUsers = [
  { id: BigInt(1), name: "Veysel Berber", tel_no: "05332211233" },
  { id: BigInt(2), name: "Kâmil Kuaför", tel_no: "05343344555" },
  { id: BigInt(3), name: "Hakan Güzellik Salonu", tel_no: "05354477688" }
];
const mockTickets = [
  { id: 1, user_id: BigInt(1), title: "SMS bildirimleri çalışmıyor", body: "Müşterilere gönderdiğim SMS bildirimleri hiçbirine ulaşmıyor.", request_type: "technical", status: "in_progress", priority: "high", created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() },
  { id: 2, user_id: BigInt(2), title: "Abonelik paketi yükseltme talebi", body: "Mevcut başlangıç paketimden profesyonel paketine geçiş yapmak istiyorum.", request_type: "subscription", status: "open", priority: "medium", created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() },
  { id: 3, user_id: BigInt(3), title: "Ödeme makbuzu alma", body: "Trial süresinin sonunda fatura kesilecek mi? Makbuz nasıl alabilirim?", request_type: "payment", status: "resolved", priority: "low", created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() },
  { id: 4, user_id: BigInt(1), title: "Yeni özellik talebi", body: "Müşterilerin randevularını online iptal edebilmesini istiyorum.", request_type: "other", status: "closed", priority: "low", created_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() }
];
const load = async () => {
  return {
    tickets: mockTickets.map((ticket) => ({
      ...ticket,
      users: mockUsers.find((u) => u.id === ticket.user_id)
    }))
  };
};
const actions = {
  updateStatus: async ({ request }) => {
    return { success: true };
  }
};
export {
  actions,
  load
};
