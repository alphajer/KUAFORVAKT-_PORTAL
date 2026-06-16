import { redirect } from "@sveltejs/kit";
const load = async ({ cookies }) => {
  const session = cookies.get("session");
  if (session) {
    const user = JSON.parse(session);
    if (user.role === "admin") {
      throw redirect(302, "/admin");
    } else {
      throw redirect(302, "/user");
    }
  }
  throw redirect(302, "/login");
};
export {
  load
};
