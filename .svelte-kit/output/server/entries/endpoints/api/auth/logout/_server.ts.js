import { json } from "@sveltejs/kit";
import { l as logout } from "../../../../../chunks/auth.service.js";
const POST = async ({ cookies }) => {
  try {
    const token = cookies.get("session_token");
    if (token) {
      await logout(token);
    }
    cookies.delete("session_token", { path: "/" });
    return json({ success: true });
  } catch (e) {
    console.error("[logout]", e);
    return json({ success: false, error: "Sunucu hatası" }, { status: 500 });
  }
};
export {
  POST
};
