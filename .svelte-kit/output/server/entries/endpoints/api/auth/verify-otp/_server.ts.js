import { json } from "@sveltejs/kit";
import { a as validatePhone, n as normalizePhone, b as verifyOtpAndLogin } from "../../../../../chunks/auth.service.js";
const POST = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const { phone, otp } = body;
    if (!phone || !otp) {
      return json({ success: false, error: "Telefon ve kod zorunlu" }, { status: 400 });
    }
    if (!validatePhone(phone)) {
      return json(
        { success: false, error: "Geçersiz telefon formatı" },
        { status: 400 }
      );
    }
    const normalizedPhone = normalizePhone(phone);
    const result = await verifyOtpAndLogin(normalizedPhone, otp);
    if (!result.success) {
      return json({ success: false, error: result.error }, { status: 401 });
    }
    cookies.set("session_token", result.sessionToken, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      // TODO: true in production
      maxAge: result.expiresIn
    });
    return json({
      success: true,
      user: result.user
    });
  } catch (e) {
    console.error("[verify-otp]", e);
    return json({ success: false, error: "Sunucu hatası" }, { status: 500 });
  }
};
export {
  POST
};
