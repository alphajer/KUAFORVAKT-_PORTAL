import "@sveltejs/kit";
const mockTickets = [
  {
    id: 1,
    user_id: BigInt(1),
    title: "SMS bildirimleri çalışmıyor",
    body: "Müşterilere gönderdiğim SMS bildirimleri hiçbirine ulaşmıyor.",
    request_type: "technical",
    status: "in_progress",
    priority: "high",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1e3),
    updated_at: /* @__PURE__ */ new Date()
  },
  {
    id: 2,
    user_id: BigInt(1),
    title: "Abonelik paketi yükseltme talebi",
    body: "Mevcut başlangıç paketimden profesyonel paketine geçiş yapmak istiyorum.",
    request_type: "subscription",
    status: "open",
    priority: "medium",
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1e3),
    updated_at: /* @__PURE__ */ new Date()
  }
];
const load = async ({ parent }) => {
  const { user } = await parent();
  return {
    tickets: mockTickets
  };
};
const actions = {
  createTicket: async ({ request }) => {
    return { success: true };
  }
};
export {
  actions,
  load
};
