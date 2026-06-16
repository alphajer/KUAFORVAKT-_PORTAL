import { redirect } from "@sveltejs/kit";
const load = async ({ cookies }) => {
  const session = cookies.get("session");
  if (!session) {
    throw redirect(302, "/login");
  }
  const user = JSON.parse(session);
  if (user.role !== "customer") {
    throw redirect(302, "/login");
  }
  return { user };
};
export {
  load
};
