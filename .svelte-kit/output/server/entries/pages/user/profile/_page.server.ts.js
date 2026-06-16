const mockUser = {
  id: "1",
  name: "Veysel Berber",
  tel_no: "05332211233",
  slug_code: "veyselb",
  url: "https://veyselb.berbervakti.com",
  is_active: true,
  created_at: /* @__PURE__ */ new Date(),
  updated_at: /* @__PURE__ */ new Date()
};
const load = async ({ parent }) => {
  const { user } = await parent();
  return {
    user: mockUser
  };
};
export {
  load
};
