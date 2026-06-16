import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
const prisma = new PrismaClient();
function generateSessionToken() {
  return crypto.randomBytes(32).toString("hex");
}
function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
function hashOtp(otp) {
  return crypto.createHash("sha256").update(otp).digest("hex");
}
function generateOtp() {
  return String(Math.floor(1e5 + Math.random() * 9e5));
}
function validatePhone(phone) {
  const cleaned = phone.replace(/[\s-]/g, "");
  return /^5\d{9}$/.test(cleaned);
}
function normalizePhone(phone) {
  const cleaned = phone.replace(/[\s-]/g, "");
  if (cleaned.startsWith("0")) {
    return cleaned.slice(1);
  }
  return cleaned;
}
const TIMEZONE = "Europe/Istanbul";
function nowUTC3() {
  return Temporal.Now.zonedDateTimeISO(TIMEZONE);
}
function toDBString(zdt) {
  const offset = zdt.offset;
  const dateTimeStr = `${zdt.year}-${pad(zdt.month)}-${pad(zdt.day)}T${pad(zdt.hour)}:${pad(zdt.minute)}:${pad(zdt.second)}${offset}`;
  return dateTimeStr;
}
function fromDBString(dbString) {
  const normalized = dbString.replace(" ", "T");
  return Temporal.Instant.from(normalized);
}
function fromDBToZonedDateTime(dbString) {
  return fromDBString(dbString).toZonedDateTimeISO(TIMEZONE);
}
function addDurationToNow(duration) {
  return nowUTC3().add(duration);
}
function pad(n) {
  return n < 10 ? `0${n}` : `${n}`;
}
async function createOtp({ phone, otp, ttlMinutes = 5 }) {
  const otpHash = hashOtp(otp);
  const expiresAt = addDurationToNow({ minutes: ttlMinutes });
  await prisma.sms_otps.create({
    data: {
      phone,
      otp_code_hash: otpHash,
      expires_at: toDBString(expiresAt),
      is_used: false,
      attempt_count: 0,
      created_at: toDBString(/* @__PURE__ */ new Date())
    }
  });
}
async function findLatestOtpByPhone(phone) {
  const result = await prisma.sms_otps.findFirst({
    where: { phone },
    orderBy: { id: "desc" }
  });
  return result;
}
async function markOtpAsUsed(id) {
  await prisma.sms_otps.update({
    where: { id },
    data: { is_used: true }
  });
}
async function incrementAttemptCount(id) {
  await prisma.sms_otps.update({
    where: { id },
    data: { attempt_count: { increment: 1 } }
  });
}
async function invalidateActiveOtpsForPhone(phone) {
  await prisma.sms_otps.updateMany({
    where: {
      phone,
      is_used: false
    },
    data: {
      is_used: true
      // Mark as used so they can't be used again
    }
  });
}
class CredentialsUsernamePassword {
  username;
  password;
  constructor(username, password) {
    this.username = username;
    this.password = password;
  }
}
class TopluMesaj {
  metin;
  telefon;
  constructor(metin, telefon) {
    this.metin = metin;
    this.telefon = String(telefon);
  }
}
class MesajPaneliApi {
  credentials;
  endpoint;
  verifySSL;
  timeout;
  constructor(credentials, options = {}) {
    this.credentials = credentials;
    this.endpoint = options.endpoint ?? "https://api.mesajpaneli.com/json_api/api";
    this.verifySSL = options.verifySSL ?? true;
    this.timeout = options.timeout ?? 5e4;
  }
  async topluMesajGonder(msgBaslik, topluMesaj, tr = false, start = null) {
    if (!msgBaslik || String(msgBaslik).length < 3) {
      throw new Error("Başlık minimum 3 karakterden oluşmalıdır.");
    }
    if (!topluMesaj?.metin || !topluMesaj?.telefon) {
      throw new Error("Mesaj metni ve telefon zorunludur.");
    }
    const payload = {
      user: { name: this.credentials.username, pass: this.credentials.password },
      msgBaslik,
      msgData: [
        {
          msg: topluMesaj.metin,
          tel: [topluMesaj.telefon]
        }
      ]
    };
    if (tr) payload.tr = true;
    if (start != null) payload.start = start;
    const b64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
    const form = new URLSearchParams({ data: b64 });
    const res = await fetch(this.endpoint, {
      method: "POST",
      body: form,
      headers: { "User-Agent": "NODE_API" },
      signal: AbortSignal.timeout(this.timeout)
    });
    const text = await res.text();
    const decoded = Buffer.from(text, "base64").toString("utf8");
    let json;
    try {
      json = JSON.parse(decoded);
    } catch {
      throw new Error("API response JSON parse edilemedi: " + decoded);
    }
    if (json?.status === false) {
      throw new Error(json?.error || "Girilen bilgileri kontrol ediniz");
    }
    return json;
  }
}
function createSmsApi() {
  const user = process.env.SMS_USER || "";
  const pass = process.env.SMS_PASS || "";
  const endpoint = process.env.SMS_ENDPOINT || "https://api.mesajpaneli.com/json_api/api";
  const verifySSL = String(process.env.SMS_VERIFY_SSL || "true").toLowerCase() !== "false";
  const credentials = new CredentialsUsernamePassword(user, pass);
  return new MesajPaneliApi(credentials, {
    endpoint,
    verifySSL,
    timeout: 5e4
  });
}
async function sendSms(phone, message) {
  const api = createSmsApi();
  const baslik = process.env.SMS_BASLIK || "TBS AV.ORT.";
  const mesaj = new TopluMesaj(message, phone);
  try {
    const resp = await api.topluMesajGonder(baslik, mesaj);
    return resp;
  } catch (e) {
    throw new Error(e?.message || String(e));
  }
}
const OTP_VALID_MINUTES = 5;
const MAX_ATTEMPTS = 5;
const RATE_LIMIT_SECONDS = 60;
async function sendOtpToPhone(phone) {
  const latestOtp = await findLatestOtpByPhone(phone);
  if (latestOtp && !latestOtp.is_used) {
    const otpTime = fromDBToZonedDateTime(latestOtp.created_at || "");
    const now = nowUTC3();
    const diff = now.until(otpTime, { largestUnit: "seconds" }).seconds;
    if (diff < RATE_LIMIT_SECONDS) {
      return {
        success: false,
        message: `Çok fazla istek. ${RATE_LIMIT_SECONDS - diff} saniye bekleyin.`
      };
    }
  }
  await invalidateActiveOtpsForPhone(phone);
  const otp = generateOtp();
  await createOtp({ phone, otp, ttlMinutes: OTP_VALID_MINUTES });
  const message = `Giriş kodunuz: ${otp}. Bu kod ${OTP_VALID_MINUTES} dakika geçerlidir.`;
  await sendSms(phone, message);
  return {
    success: true,
    message: "SMS gönderildi",
    expiresIn: OTP_VALID_MINUTES * 60
  };
}
async function verifyOtpCode(phone, code) {
  if (!/^\d{6}$/.test(code)) {
    return { success: false, reason: "invalid_format" };
  }
  const otpRecord = await findLatestOtpByPhone(phone);
  if (!otpRecord) {
    return { success: false, reason: "no_otp_found" };
  }
  if (otpRecord.is_used) {
    return { success: false, reason: "otp_already_used" };
  }
  const expiresAt = fromDBToZonedDateTime(otpRecord.expires_at);
  const now = nowUTC3();
  if (Temporal.Instant.compare(expiresAt.toInstant(), now.toInstant()) < 0) {
    return { success: false, reason: "otp_expired" };
  }
  if (otpRecord.attempt_count >= MAX_ATTEMPTS) {
    return { success: false, reason: "too_many_attempts" };
  }
  await incrementAttemptCount(otpRecord.id);
  const codeHash = hashOtp(code);
  if (codeHash !== otpRecord.otp_code_hash) {
    return { success: false, reason: "invalid_code" };
  }
  await markOtpAsUsed(otpRecord.id);
  return { success: true };
}
async function createSession({
  userId,
  userType,
  token,
  ttlDays = 30
}) {
  const tokenHash = hashToken(token);
  const expiresAt = addDurationToNow({ days: ttlDays });
  await prisma.sessions.create({
    data: {
      user_id: userId,
      user_type: userType,
      session_token_hash: tokenHash,
      expires_at: toDBString(expiresAt),
      is_revoked: false,
      created_at: toDBString(/* @__PURE__ */ new Date())
    }
  });
}
async function findSessionByTokenHash(tokenHash) {
  const result = await prisma.sessions.findFirst({
    where: { session_token_hash: tokenHash }
  });
  return result;
}
async function findValidSession(token) {
  const tokenHash = hashToken(token);
  const session = await findSessionByTokenHash(tokenHash);
  if (!session) return null;
  if (session.is_revoked) return null;
  const expiresAt = new Date(session.expires_at);
  const now = /* @__PURE__ */ new Date();
  if (expiresAt < now) return null;
  return session;
}
async function revokeSession(id) {
  await prisma.sessions.update({
    where: { id },
    data: { is_revoked: true }
  });
}
async function createUserSession(userId, userType, ttlDays = 30) {
  const token = generateSessionToken();
  await createSession({ userId, userType, token, ttlDays });
  return {
    token,
    expiresIn: ttlDays * 24 * 60 * 60
    // seconds
  };
}
async function validateSessionToken(token) {
  const session = await findValidSession(token);
  if (!session) {
    return { valid: false };
  }
  return {
    valid: true,
    session: {
      id: session.id,
      userId: session.user_id,
      userType: session.user_type,
      expiresAt: session.expires_at
    }
  };
}
async function logoutSession(token) {
  const session = await findValidSession(token);
  if (!session) return false;
  await revokeSession(session.id);
  return true;
}
async function sendOtp(phone) {
  try {
    const result = await sendOtpToPhone(phone);
    return {
      success: result.success,
      error: result.success ? void 0 : result.message
    };
  } catch (e) {
    return {
      success: false,
      error: e?.message || "SMS gönderilemedi"
    };
  }
}
async function verifyOtpAndLogin(phone, otp) {
  const verifyResult = await verifyOtpCode(phone, otp);
  if (!verifyResult.success) {
    const errorMessages = {
      no_otp_found: "Geçerli bir kod bulunamadı. Lütfen yeni kod talep edin.",
      otp_expired: "Kod süresi dolmuş. Lütfen yeni kod talep edin.",
      otp_already_used: "Bu kod daha önce kullanılmış.",
      invalid_code: "Geçersiz kod",
      invalid_format: "Kod 6 rakamdan oluşmalıdır",
      too_many_attempts: "Çok fazla deneme. Lütfen yeni kod talep edin."
    };
    return {
      success: false,
      error: errorMessages[verifyResult.reason || ""] || "Doğrulama başarısız"
    };
  }
  const user = await prisma.users.findFirst({
    where: { tel_no: phone }
  });
  if (!user) {
    return {
      success: false,
      error: "Bu telefon numarası ile kayıtlı kullanıcı bulunamadı"
    };
  }
  const session = await createUserSession(user.id, "user");
  return {
    success: true,
    user: {
      id: String(user.id),
      name: user.name,
      role: "user",
      tel_no: user.tel_no
    },
    sessionToken: session.token,
    expiresIn: session.expiresIn
  };
}
async function validateSession(token) {
  const result = await validateSessionToken(token);
  if (!result.valid || !result.session) {
    return { valid: false };
  }
  let user = null;
  if (result.session.userType === "user") {
    user = await prisma.users.findUnique({
      where: { id: result.session.userId },
      select: { id: true, name: true, tel_no: true }
    });
  } else if (result.session.userType === "admin") {
    user = await prisma.admins.findUnique({
      where: { id: result.session.userId },
      select: { id: true, name: true }
    });
  }
  if (!user) {
    return { valid: false };
  }
  return {
    valid: true,
    user: {
      id: String(user.id),
      name: user.name,
      role: result.session.userType,
      tel_no: user.tel_no || void 0
    },
    session: result.session
  };
}
async function logout(token) {
  return logoutSession(token);
}
export {
  validatePhone as a,
  verifyOtpAndLogin as b,
  logout as l,
  normalizePhone as n,
  sendOtp as s,
  validateSession as v
};
