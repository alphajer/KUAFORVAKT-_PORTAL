import { v as validateSession } from "../chunks/auth.service.js";
const handle = async ({ event, resolve }) => {
  const sessionToken = event.cookies.get("session_token");
  if (sessionToken) {
    const result = await validateSession(sessionToken);
    if (result.valid) {
      event.locals.user = result.user || null;
      event.locals.session = result.session ? {
        id: String(result.session.id),
        user_id: String(result.session.userId),
        expires_at: result.session.expiresAt
      } : null;
    } else {
      event.locals.user = null;
      event.locals.session = null;
    }
  } else {
    event.locals.user = null;
    event.locals.session = null;
  }
  return resolve(event);
};
export {
  handle
};
