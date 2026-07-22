// localStorage helper — DevTools -> Application -> Local Storage -la பாக்கலாம்

const STORAGE_KEYS = {
  LOGGED_IN_USER: "sra_logged_in_user",
  LOGIN_ATTEMPTS: "sra_login_attempts",
  CONTACT_MESSAGES: "sra_contact_messages",
  AUTH_TOKEN: "sra_auth_token",
  SIGNUPS: "sra_signups",
};

export function saveLoginAttempt(data) {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGIN_ATTEMPTS)) || [];
  const entry = { ...data, timestamp: new Date().toISOString() };
  existing.push(entry);
  localStorage.setItem(STORAGE_KEYS.LOGIN_ATTEMPTS, JSON.stringify(existing));
  return entry;
}

export function saveLoggedInUser(user) {
  localStorage.setItem(STORAGE_KEYS.LOGGED_IN_USER, JSON.stringify(user));
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, "true");
}

export function getLoggedInUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGGED_IN_USER));
}

export function isAuthenticated() {
  return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) === "true";
}

export function logout() {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.LOGGED_IN_USER);
}

export function saveContactMessage(data) {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES)) || [];
  const entry = { ...data, timestamp: new Date().toISOString() };
  existing.push(entry);
  localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(existing));
  return entry;
}

export function saveSignup(data) {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.SIGNUPS)) || [];
  const entry = { ...data, timestamp: new Date().toISOString() };
  existing.push(entry);
  localStorage.setItem(STORAGE_KEYS.SIGNUPS, JSON.stringify(existing));
  return entry;
}

export default STORAGE_KEYS;