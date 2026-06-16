import { redirect } from "@sveltejs/kit";
const load = async () => {
  return {};
};
const actions = {
  default: async ({ request, cookies }) => {
    const data = await request.formData();
    const role = data.get("role");
    if (role === "admin") {
      cookies.set("session", JSON.stringify({ id: "1", role: "admin", name: "Ahmet Yönetici" }), {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 60 * 60 * 24 * 7
      });
      throw redirect(302, "/admin");
    } else {
      cookies.set("session", JSON.stringify({ id: "1", role: "customer", name: "Veysel Berber" }), {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 60 * 60 * 24 * 7
      });
      throw redirect(302, "/user");
    }
  }
};
export {
  actions,
  load
};
