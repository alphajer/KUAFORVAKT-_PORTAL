import { json } from "@sveltejs/kit";
import { v as validateSession } from "../../../../../chunks/auth.service.js";
const GET = async ({ cookies }) => {
  try {
    const token = cookies.get("session_token");
    if (!token) {
      return json({ success: false, authenticated: false });
    }
    const result = await validateSession(token);
    if (!result.valid) {
      return json({ success: false, authenticated: false });
    }
    return json({
      success: true,
      authenticated: true,
      user: result.user
    });
  } catch (e) {
    console.error("[me]", e);
    return json({ success: false, error: "Sunucu hatası" }, { status: 500 });
  }
};
export {
  GET
};
