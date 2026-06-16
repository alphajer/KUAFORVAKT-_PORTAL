import { json } from "@sveltejs/kit";
import { a as validatePhone, n as normalizePhone, s as sendOtp } from "../../../../../chunks/auth.service.js";
const POST = async ({ request }) => {
  try {
    const body = await request.json();
    const { phone } = body;
    if (!phone) {
      return json({ success: false, error: "Telefon numarası zorunlu" }, { status: 400 });
    }
    if (!validatePhone(phone)) {
      return json(
        { success: false, error: "Geçersiz telefon formatı. Örnek: 53xxxxxxxxx" },
        { status: 400 }
      );
    }
    const normalizedPhone = normalizePhone(phone);
    const result = await sendOtp(normalizedPhone);
    if (!result.success) {
      return json({ success: false, error: result.error }, { status: 429 });
    }
    return json({
      success: true,
      message: "SMS gönderildi",
      expiresIn: result.expiresIn
    });
  } catch (e) {
    console.error("[send-otp]", e);
    return json({ success: false, error: "Sunucu hatası" }, { status: 500 });
  }
};
export {
  POST
};
